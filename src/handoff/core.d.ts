import { type EnvironmentIdInput } from "../guidance.js";
import type { RestClient, TokenStore } from "../rest/client.js";
export { HandoffError } from "./credential.js";
export type Awaitable<T> = T | Promise<T>;
export type HandoffTransaction = {
    state: string;
    codeVerifier: string;
    createdAt: number;
};
export type HandoffTransactionStore = {
    put(transaction: HandoffTransaction): Awaitable<void>;
    take(state: string): Awaitable<HandoffTransaction | null>;
    remove(state: string): Awaitable<void>;
};
export type HandoffCrypto = {
    randomBytes(size: number): Awaitable<Uint8Array>;
    sha256(value: Uint8Array): Awaitable<Uint8Array>;
};
export type HandoffHost = HandoffCrypto & {
    readonly profile: "browser" | "node" | "react-native";
    readonly transactions: HandoffTransactionStore;
    /** Optional for hosts that return the URL to another launcher. */
    launchUrl?(url: string): Awaitable<void>;
};
export type HandoffCoordinatorOptions = {
    /** First-party page that completes login, normally `/connect/game`. */
    entryUrl: string;
    /** The public environment id. `integrationId` is the same value. */
    environmentId?: string;
    /** Alias of `environmentId`. The same value. Not removed. */
    integrationId: string;
    redirectUrl: string;
    host: HandoffHost;
    instructionsId?: string;
    screenHint?: string;
    transactionLifetimeMs?: number;
    /** Injected for deterministic tests and hosts with a platform clock. */
    now?: () => number;
    /**
     * The configured environment, whose docs origin prefixes the guidance URL
     * of every {@link HandoffError} this coordinator throws. `createHandoff`
     * fills it from the client's configuration.
     */
    environment?: string;
};
/** Handoff input may name the id with either property. */
export type HandoffCoordinatorInput = Omit<HandoffCoordinatorOptions, "environmentId" | "integrationId"> & EnvironmentIdInput;
export type HandoffStart = {
    authorizationUrl: string;
    state: string;
};
export type GameHandoffCredential = {
    accessToken: string;
    tokenType: string;
    /**
     * Absolute Unix time in milliseconds, or `null` for a durable credential
     * that lasts until it is revoked.
     */
    expiresAt: number | null;
};
/**
 * Events that end an opaque handoff bearer and require a new handoff:
 * metadata expiry, an authenticated REST `401`, realtime `auth.expired`, a
 * `1008 credential_revoked` close, and a handshake refused with
 * `1008 unauthorized` (including the fresh-socket retry after a refused
 * same-socket re-auth).
 */
export type HandoffCredentialEndReason = "expired" | "rest-401" | "ws-expired" | "credential-revoked" | "credential-refused";
/**
 * Target-independent PKCE handoff state machine.
 *
 * Host differences stay behind HandoffHost: entropy, SHA-256, URL launching,
 * and transient transaction persistence. The generated REST surface owns the
 * form exchange, while the assembled client owns the TokenStore.
 */
export declare class HandoffCoordinator {
    private readonly rest;
    private readonly tokens;
    private readonly linkedListeners;
    private readonly options;
    constructor(rest: RestClient, tokens: TokenStore, options: HandoffCoordinatorInput);
    beginLogin(): Promise<HandoffStart>;
    /**
     * Reuses the credential the token store saved, so a restart does not send
     * the player back to the browser. Call it before {@link beginLogin}; it
     * returns `null` when nothing valid is saved, and the caller then begins a
     * handoff. A saved credential past its expiry is cleared. A reused
     * credential notifies {@link onLinked} like a completed handoff.
     */
    resume(): Promise<GameHandoffCredential | null>;
    /**
     * Session start. Reuses a saved credential when one is still valid, and
     * otherwise opens the sign-in page through the host's launcher. Returns
     * the reused credential, or null once a handoff is open; the host still
     * delivers the callback to {@link complete}. A host with no launcher
     * must call {@link beginLogin} and open the URL that returns; this
     * method rejects that host before it stores a transaction.
     */
    start(): Promise<GameHandoffCredential | null>;
    /**
     * Clears the ended bearer and starts a fresh handoff. Game credentials
     * never enter the ordinary web refresh-token path. An unknown reason
     * throws {@link HandoffError} without clearing anything.
     */
    restartLogin(reason: HandoffCredentialEndReason): Promise<HandoffStart>;
    complete(callbackUrl: string): Promise<GameHandoffCredential>;
    /**
     * Runs after a credential is stored or resumed. The access token is already
     * visible to REST.
     */
    onLinked(listener: (credential: GameHandoffCredential) => Awaitable<void>): () => void;
    /** A {@link HandoffError} whose guidance links the configured environment's docs. */
    private error;
    /**
     * Takes the transaction for `state`. A store that refuses a stored value
     * throws its own {@link HandoffError}, which knows no environment; it is
     * thrown again with this coordinator's, keeping its code and cause.
     */
    private take;
    private buildAuthorizationUrl;
    private isExpectedCallback;
}
export declare class MemoryHandoffTransactionStore implements HandoffTransactionStore {
    private readonly values;
    put(transaction: HandoffTransaction): void;
    take(state: string): HandoffTransaction | null;
    remove(state: string): void;
}
export type HandoffKeyValueStore = {
    getItem(key: string): Awaitable<string | null>;
    setItem(key: string, value: string): Awaitable<void>;
    removeItem(key: string): Awaitable<void>;
};
/** SessionStorage/AsyncStorage adapter with serialized one-use reads. */
export declare class KeyValueHandoffTransactionStore implements HandoffTransactionStore {
    private readonly storage;
    private readonly prefix;
    private tail;
    constructor(storage: HandoffKeyValueStore, prefix?: string);
    put(transaction: HandoffTransaction): Promise<void>;
    take(state: string): Promise<HandoffTransaction | null>;
    remove(state: string): Promise<void>;
    private key;
    private exclusive;
}
export type WebCryptoLike = {
    getRandomValues(value: Uint8Array<ArrayBuffer>): Uint8Array<ArrayBuffer>;
    subtle: {
        digest(algorithm: string, value: Uint8Array<ArrayBuffer>): Promise<ArrayBuffer>;
    };
};
export declare function webCryptoHandoffCrypto(crypto: WebCryptoLike): HandoffCrypto;
