// One entry point over both cores.
//
// The two transports were bound separately and each is complete on its own:
// `rest/client.js` speaks the REST surface, `ws/session.js` speaks the socket.
// Assembling them is not packaging convenience — it is the point where the fork
// this SDK exists to remove actually gets removed.
//
// Haiven's web and mobile apps each wire a REST client and a socket
// separately, and each keeps the access token in its own place. That is the
// shape of the token-refresh bug: not one bug, but two token lifecycles that have
// to be kept in step by hand, in two codebases, with nothing failing when they
// drift. The socket authenticates with whatever token it was handed at
// construction; the REST client refreshes on a 401 and writes a new one. Nothing
// tells the socket. It keeps sending the token it was born with until the server
// expires the session out from under it, and the reconnect is what makes it look
// like a network problem.
//
// So the entry point owns ONE `TokenStore` and both cores read through it. The
// socket reads it per-frame rather than holding a copy (`token: () => ...`),
// which is why a REST refresh is visible to the socket without any wiring
// between them. That is the whole reason this file is not two constructors in a
// trench coat.
//
// The three injections F17 forced stay injections. They are host differences,
// not preferences: `fetch` (Electron main has no `window`, React Native's global
// is not the DOM one), token storage (`localStorage` vs `AsyncStorage` vs
// neither), and `baseUrl` (the web app hardcodes a RELATIVE `/v0`, which
// works only same-origin). Defaulting any of them here would make this entry
// point browser-only and re-fork the thing it de-forks.
import { RestClient } from "./rest/client.js";
import { HandoffCoordinator } from "./handoff/core.js";
import { Session } from "./ws/session.js";
import { OpenCodec } from "./wire/code.js";
import { HaivenConfigError, environmentIdAlias, resolveConfig } from "./guidance.js";
import { HandoffError } from "./handoff/credential.js";
export { HaivenTransportError, RestClient, RestError } from "./rest/client.js";
export * from "./handoff/index.js";
export { FOUNDER_STATUS, findPlayerStatus, founderStatus, getGameAccess } from "./player-access.js";
export * from "./rest/generated.js";
export { HaivenChat, outgoingStateFor } from "./chat.js";
export { SessionChatChannelFilter } from "./session-chat.js";
export { RewardClaims, RewardClaimSessionChangedError, browserRewardClaimStore, classifyRewardError, confirmReward, formatUuidV7, grantReward, memoryRewardClaimStore, newUuidV7, rewardConfirmation, } from "./rewards.js";
export { Session, WsRequestClosedError, WsRequestError, classifyClose, closeMayReconnect, closeRequiresSignIn, } from "./ws/session.js";
export { credentialActionForAuthenticationFailure, credentialActionForHttpStatus, credentialActionForSocketClose, } from "./ws/credential-lifecycle.js";
export * from "./ws/generated.js";
export { HaivenConfigError, describeError, guidanceFor, parseHaivenConfig, resolveConfig } from "./guidance.js";
export { OpenCodec } from "./wire/code.js";
export { DecodeError, INTEGER_PRECISION_EXCEEDED } from "./wire/json.js";
export { TelemetryReporter, } from "./telemetry.js";
/**
 * A client over both transports, sharing one token and one vocabulary.
 *
 * The socket is opened lazily by {@link connect} rather than in the constructor.
 * Constructing a client is not the same act as opening a connection: the REST
 * surface is usable before any socket exists, sign-in happens over REST, and a
 * socket opened before there is a token to authenticate with is refused by the
 * server on its first frame.
 */
export class HaivenClient {
    rest;
    /**
     * The validated configuration and the URLs derived from it, or null when
     * the client was built from explicit `baseUrl` and `socketUrl` alone.
     */
    config;
    options;
    codec;
    baseUrl;
    socketUrl;
    sessionValue = null;
    constructor(options) {
        this.options = options;
        // Validated before anything else, so a bad configuration fails here
        // with its SDK code rather than at the first request. Only both explicit
        // URLs, with no environment or integration, skip the preset.
        const explicit = options.baseUrl !== undefined && options.socketUrl !== undefined;
        const id = environmentIdAlias(options.environmentId, options.integrationId);
        if (id.conflict) {
            throw new HaivenConfigError("config_missing_integration_id", "environmentId and integrationId must match.", { environment: options.environment });
        }
        const configured = options.environment !== undefined || id.id !== undefined || !explicit;
        if (configured && options.environment === undefined && id.id === undefined) {
            if (options.baseUrl !== undefined || options.socketUrl !== undefined) {
                // Half an explicit pair: there is no preset to derive the other URL
                // from, so this is a configuration with no id, not one
                // that opens its socket on an empty URL later.
                throw new HaivenConfigError("config_missing_integration_id", "Pass both baseUrl and socketUrl, or set environmentId (and environment) to derive them.");
            }
        }
        this.config = configured
            ? resolveConfig({
                environment: options.environment,
                integrationId: id.id ?? "",
                redirectUri: options.redirectUri,
                appId: options.appId,
                apiBaseUrl: options.apiBaseUrl ?? options.baseUrl,
            })
            : null;
        // Without a configuration both explicit URLs are present (checked above).
        this.baseUrl = this.config?.rest ?? options.baseUrl;
        if (options.socketUrl != null) {
            this.socketUrl = options.socketUrl;
        }
        else {
            const { realtime, integrationId } = this.config;
            // The upgrade needs the integration's allowed web origins before the socket authenticates.
            this.socketUrl = `${realtime}?integration_id=${encodeURIComponent(integrationId)}`;
        }
        // One codec for both transports. Two would be two answers to "do we
        // recognise this code", and the interesting failure is when they differ.
        this.codec = new OpenCodec(options.vocabulary);
        this.rest = new RestClient({
            baseUrl: this.baseUrl,
            fetch: options.fetch,
            tokens: options.tokens,
            refresh: options.refresh,
            codes: this.codec,
            environment: this.config?.environment,
            environmentId: this.config?.environmentId,
        });
    }
    /** The live session, or null before {@link connect} or after {@link close}. */
    get session() {
        return this.sessionValue;
    }
    /**
     * Opens the socket and returns the session.
     *
     * Idempotent: calling it twice returns the same session rather than opening a
     * second socket. The server reads exactly one frame from a new connection and
     * requires it to be `auth`, so a stray second socket is not a duplicate — it
     * is a second handshake against the same account.
     */
    connect() {
        if (this.sessionValue)
            return this.sessionValue;
        this.sessionValue = new Session({
            socket: this.options.connect(this.socketUrl),
            // Read through, never captured. This is the line that keeps a REST
            // refresh visible to the socket.
            token: () => this.options.tokens.read() ?? "",
            vocabulary: this.options.vocabulary,
            requestId: this.options.requestId,
            onEvent: this.options.onEvent,
            retainEvents: this.options.retainEvents,
            environment: this.config?.environment,
        });
        return this.sessionValue;
    }
    /**
     * Creates a game-login handoff that writes into this client's token store.
     * REST requests and an already-open socket therefore observe the exchanged
     * credential without a second synchronization path.
     */
    createHandoff(options) {
        const entryUrl = options.entryUrl ?? this.config?.signIn;
        const id = environmentIdAlias(options.environmentId, options.integrationId);
        const environment = options.environment ?? this.config?.environment;
        if (id.conflict) {
            throw new HaivenConfigError("config_missing_integration_id", "environmentId and integrationId must match.", {
                environment,
            });
        }
        const integrationId = id.id ?? this.config?.integrationId;
        const redirectUrl = options.redirectUrl ?? this.config?.redirectUri;
        if (entryUrl === undefined) {
            throw new HaivenConfigError("config_invalid_base_url", "createHandoff needs an entryUrl or a configured environment.");
        }
        if (integrationId === undefined) {
            throw new HaivenConfigError("config_missing_integration_id", "createHandoff needs an environmentId.");
        }
        if (redirectUrl === undefined) {
            throw new HandoffError("createHandoff needs a redirectUrl or a configured redirectUri.", { environment });
        }
        return new HandoffCoordinator(this.rest, this.options.tokens, {
            ...options,
            entryUrl,
            environmentId: integrationId,
            integrationId,
            redirectUrl,
            ...(environment === undefined ? {} : { environment }),
        });
    }
    /**
     * Closes the socket if one is open, and forgets it.
     *
     * Leaves the token alone. Closing a connection is not signing out, and a
     * client that cleared the token here would make an ordinary teardown look
     * like a session ending.
     */
    close(code, reason) {
        this.sessionValue?.close(code, reason);
        this.sessionValue = null;
    }
}
