import { environmentIdAlias } from "../guidance.js";
import { HandoffError, parseCredential } from "./credential.js";
export { HandoffError } from "./credential.js";
const DEFAULT_TRANSACTION_LIFETIME_MS = 15 * 60 * 1_000;
const PKCE_BYTES = 32;
const HANDOFF_CREDENTIAL_END_REASONS = new Set([
    "expired",
    "rest-401",
    "ws-expired",
    "credential-revoked",
    "credential-refused",
]);
/**
 * Target-independent PKCE handoff state machine.
 *
 * Host differences stay behind HandoffHost: entropy, SHA-256, URL launching,
 * and transient transaction persistence. The generated REST surface owns the
 * form exchange, while the assembled client owns the TokenStore.
 */
export class HandoffCoordinator {
    rest;
    tokens;
    linkedListeners = [];
    options;
    constructor(rest, tokens, options) {
        this.rest = rest;
        this.tokens = tokens;
        const id = environmentIdAlias(options.environmentId, options.integrationId);
        if (id.conflict) {
            throw new HandoffError("environmentId and integrationId must match.", {
                code: "config_missing_integration_id",
                environment: options.environment,
            });
        }
        this.options = {
            ...options,
            environmentId: id.id,
            integrationId: id.id ?? "",
            transactionLifetimeMs: options.transactionLifetimeMs ?? DEFAULT_TRANSACTION_LIFETIME_MS,
            now: options.now ?? Date.now,
        };
        validateOptions(this.options);
        this.rest.setHandoffUnauthorizedHandler(async () => {
            await this.restartLogin("rest-401");
        });
    }
    async beginLogin() {
        const verifier = base64Url(await this.options.host.randomBytes(PKCE_BYTES));
        const state = base64Url(await this.options.host.randomBytes(PKCE_BYTES));
        if (verifier.length < 43 || state.length < 43) {
            throw this.error("The handoff host returned insufficient entropy.");
        }
        const challenge = base64Url(await this.options.host.sha256(Uint8Array.from(verifier, (character) => character.charCodeAt(0))));
        const transaction = {
            state,
            codeVerifier: verifier,
            createdAt: this.options.now(),
        };
        await this.options.host.transactions.put(transaction);
        const authorizationUrl = this.buildAuthorizationUrl(state, challenge);
        try {
            await this.options.host.launchUrl?.(authorizationUrl);
        }
        catch (error) {
            await this.options.host.transactions.remove(state);
            throw error;
        }
        return { authorizationUrl, state };
    }
    /**
     * Reuses the credential the token store saved, so a restart does not send
     * the player back to the browser. Call it before {@link beginLogin}; it
     * returns `null` when nothing valid is saved, and the caller then begins a
     * handoff. A saved credential past its expiry is cleared. A reused
     * credential notifies {@link onLinked} like a completed handoff.
     */
    async resume() {
        const saved = this.tokens.load ? await this.tokens.load() : null;
        if (saved === null || saved === undefined)
            return null;
        const now = this.options.now();
        if (typeof saved.token !== "string" ||
            saved.token.length === 0 ||
            (saved.expiresAt !== null && !(typeof saved.expiresAt === "number" && now < saved.expiresAt))) {
            this.tokens.write(null, null);
            return null;
        }
        this.tokens.write(saved.token, saved.expiresAt);
        const credential = {
            accessToken: saved.token,
            tokenType: "Bearer",
            expiresAt: saved.expiresAt,
        };
        for (const listener of [...this.linkedListeners])
            await listener(credential);
        return credential;
    }
    /**
     * Session start. Reuses a saved credential when one is still valid, and
     * otherwise opens the sign-in page through the host's launcher. Returns
     * the reused credential, or null once a handoff is open; the host still
     * delivers the callback to {@link complete}. A host with no launcher
     * must call {@link beginLogin} and open the URL that returns; this
     * method rejects that host before it stores a transaction.
     */
    async start() {
        const resumed = await this.resume();
        if (resumed)
            return resumed;
        if (typeof this.options.host.launchUrl !== "function") {
            throw this.error("HandoffCoordinator.start() needs a host launcher. Call beginLogin() and open the authorization URL.");
        }
        await this.beginLogin();
        return null;
    }
    /**
     * Clears the ended bearer and starts a fresh handoff. Game credentials
     * never enter the ordinary web refresh-token path. An unknown reason
     * throws {@link HandoffError} without clearing anything.
     */
    async restartLogin(reason) {
        if (!HANDOFF_CREDENTIAL_END_REASONS.has(reason)) {
            throw this.error("The handoff credential end reason is invalid.");
        }
        this.tokens.write(null, null);
        return this.beginLogin();
    }
    async complete(callbackUrl) {
        const callback = absoluteUrl(callbackUrl, "The handoff callback URL must be absolute.", this.options.environment);
        if (!this.isExpectedCallback(callback)) {
            // Not the sign-in this game started: the same answer as an unknown
            // state, so the caller starts a new one.
            throw this.error("The handoff callback does not match the configured redirect URL.", { code: "state_mismatch" });
        }
        const state = callback.searchParams.get("state");
        if (!state)
            throw this.error("The handoff callback has no state.", { code: "state_mismatch" });
        const callbackError = callback.searchParams.get("error");
        if (callbackError) {
            await this.options.host.transactions.remove(state);
            throw this.error(`The handoff callback failed: ${callbackError}`, {
                code: callbackError === "access_denied" ? "login_cancelled" : undefined,
            });
        }
        const code = callback.searchParams.get("code");
        if (!code) {
            await this.options.host.transactions.remove(state);
            throw this.error("The handoff callback has no code.");
        }
        // `take` is the client-side one-use boundary. State is checked and consumed
        // before an attacker-controlled code can reach the exchange endpoint.
        const transaction = await this.take(state);
        if (!transaction) {
            throw this.error("The handoff state is unknown, expired, or already consumed.", { code: "state_mismatch" });
        }
        if (this.options.now() - transaction.createdAt > this.options.transactionLifetimeMs) {
            throw this.error("The handoff transaction has expired.", { code: "login_timeout" });
        }
        const response = await this.rest.endpoints.postAuthHandoffExchange({
            body: {
                code,
                code_verifier: transaction.codeVerifier,
                integration_id: this.options.integrationId ?? "",
                redirect_uri: this.options.redirectUrl,
            },
        });
        const credential = parseCredential(response, this.options.now(), this.options.environment);
        this.tokens.write(credential.accessToken, credential.expiresAt);
        for (const listener of [...this.linkedListeners])
            await listener(credential);
        return credential;
    }
    /**
     * Runs after a credential is stored or resumed. The access token is already
     * visible to REST.
     */
    onLinked(listener) {
        this.linkedListeners.push(listener);
        return () => {
            const index = this.linkedListeners.indexOf(listener);
            if (index >= 0)
                this.linkedListeners.splice(index, 1);
        };
    }
    /** A {@link HandoffError} whose guidance links the configured environment's docs. */
    error(message, options = {}) {
        return new HandoffError(message, { ...options, environment: this.options.environment });
    }
    /**
     * Takes the transaction for `state`. A store that refuses a stored value
     * throws its own {@link HandoffError}, which knows no environment; it is
     * thrown again with this coordinator's, keeping its code and cause.
     */
    async take(state) {
        try {
            return await this.options.host.transactions.take(state);
        }
        catch (error) {
            if (!(error instanceof HandoffError) || this.options.environment === undefined)
                throw error;
            throw this.error(error.message, { cause: error.cause, code: error.code ?? undefined });
        }
    }
    buildAuthorizationUrl(state, challenge) {
        const url = new URL(this.options.entryUrl);
        url.searchParams.set("integration_id", this.options.integrationId ?? "");
        url.searchParams.set("completion", "redirect");
        url.searchParams.set("redirect_uri", this.options.redirectUrl);
        url.searchParams.set("state", state);
        url.searchParams.set("code_challenge", challenge);
        url.searchParams.set("code_challenge_method", "S256");
        setOptional(url.searchParams, "instructions_id", this.options.instructionsId);
        setOptional(url.searchParams, "screen_hint", this.options.screenHint);
        return url.toString();
    }
    isExpectedCallback(callback) {
        const expected = new URL(this.options.redirectUrl);
        if (callback.protocol.toLowerCase() !== expected.protocol.toLowerCase() ||
            callback.hostname.toLowerCase() !== expected.hostname.toLowerCase() ||
            callback.port !== expected.port ||
            callback.pathname !== expected.pathname) {
            return false;
        }
        for (const [name, value] of expected.searchParams) {
            if (callback.searchParams.get(name) !== value)
                return false;
        }
        return true;
    }
}
export class MemoryHandoffTransactionStore {
    values = new Map();
    put(transaction) {
        this.values.set(transaction.state, transaction);
    }
    take(state) {
        const transaction = this.values.get(state) ?? null;
        this.values.delete(state);
        return transaction;
    }
    remove(state) {
        this.values.delete(state);
    }
}
/** SessionStorage/AsyncStorage adapter with serialized one-use reads. */
export class KeyValueHandoffTransactionStore {
    storage;
    prefix;
    tail = Promise.resolve();
    constructor(storage, prefix = "haiven.handoff.") {
        this.storage = storage;
        this.prefix = prefix;
    }
    put(transaction) {
        return this.exclusive(async () => {
            await this.storage.setItem(this.key(transaction.state), JSON.stringify(transaction));
        });
    }
    take(state) {
        return this.exclusive(async () => {
            const key = this.key(state);
            const raw = await this.storage.getItem(key);
            await this.storage.removeItem(key);
            if (raw === null)
                return null;
            return parseTransaction(raw, state);
        });
    }
    remove(state) {
        return this.exclusive(async () => {
            await this.storage.removeItem(this.key(state));
        });
    }
    key(state) {
        return `${this.prefix}${state}`;
    }
    exclusive(operation) {
        const result = this.tail.then(operation, operation);
        this.tail = result.then(() => undefined, () => undefined);
        return result;
    }
}
export function webCryptoHandoffCrypto(crypto) {
    return {
        randomBytes: (size) => crypto.getRandomValues(new Uint8Array(size)),
        sha256: async (value) => new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(value))),
    };
}
function parseTransaction(raw, expectedState) {
    try {
        const value = JSON.parse(raw);
        if (value.state !== expectedState ||
            typeof value.codeVerifier !== "string" ||
            typeof value.createdAt !== "number") {
            throw new Error("invalid transaction");
        }
        return {
            state: expectedState,
            codeVerifier: value.codeVerifier,
            createdAt: value.createdAt,
        };
    }
    catch (error) {
        throw new HandoffError("The stored handoff transaction is invalid.", { cause: error, code: "state_mismatch" });
    }
}
function validateOptions(options) {
    const { environment } = options;
    const entry = absoluteUrl(options.entryUrl, "The handoff entry URL must be absolute.", environment);
    requireSecureWebUrl(entry, environment);
    const redirect = absoluteUrl(options.redirectUrl, "The handoff redirect URL must be absolute.", environment);
    if (redirect.hash)
        throw new HandoffError("The handoff redirect URL must not contain a fragment.", { environment });
    if (!options.integrationId?.trim()) {
        throw new HandoffError("A handoff environment id is required.", { code: "config_missing_integration_id", environment });
    }
    if (!(options.transactionLifetimeMs > 0)) {
        throw new HandoffError("The handoff transaction lifetime must be positive.", { environment });
    }
}
function absoluteUrl(value, message, environment) {
    try {
        return new URL(value);
    }
    catch (error) {
        throw new HandoffError(message, { cause: error, environment });
    }
}
function requireSecureWebUrl(url, environment) {
    if (url.protocol === "https:")
        return;
    if (url.protocol === "http:" && isLoopback(url.hostname))
        return;
    throw new HandoffError("The handoff entry URL must use HTTPS (HTTP is allowed only for loopback development).", {
        code: "config_invalid_base_url",
        environment,
    });
}
function isLoopback(hostname) {
    const host = hostname.toLowerCase();
    return host === "localhost" || host === "[::1]" || host === "::1" || /^127(?:\.|$)/.test(host);
}
function setOptional(parameters, name, value) {
    if (value)
        parameters.set(name, value);
}
function base64Url(bytes) {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    let encoded = "";
    for (let index = 0; index < bytes.length; index += 3) {
        const first = bytes[index] ?? 0;
        const second = bytes[index + 1];
        const third = bytes[index + 2];
        encoded += alphabet[first >> 2];
        encoded += alphabet[((first & 0x03) << 4) | ((second ?? 0) >> 4)];
        if (second !== undefined) {
            encoded += alphabet[((second & 0x0f) << 2) | ((third ?? 0) >> 6)];
        }
        if (third !== undefined)
            encoded += alphabet[third & 0x3f];
    }
    return encoded;
}
