import { RestClient, type FetchLike, type TokenStore } from "./rest/client.js";
import { HandoffCoordinator, type HandoffCoordinatorOptions } from "./handoff/core.js";
import { Session, type SessionOptions } from "./ws/session.js";
import type { SocketLike } from "./ws/protocol.js";
import { type ResolvedHaivenConfig } from "./guidance.js";
export type { FetchLike, ResponseLike, RestClientOptions, StoredCredential, TokenStore } from "./rest/client.js";
export { HaivenTransportError, RestClient, RestError } from "./rest/client.js";
export * from "./handoff/index.js";
export { FOUNDER_STATUS, findPlayerStatus, founderStatus, getGameAccess } from "./player-access.js";
export * from "./rest/generated.js";
export { HaivenChat, outgoingStateFor } from "./chat.js";
export type { HaivenChatListener, HaivenChatOptions, OutgoingChatMessage, OutgoingChatState } from "./chat.js";
export { SessionChatChannelFilter } from "./session-chat.js";
export type { SessionChatAdmission, SessionChatChannelFilterOptions } from "./session-chat.js";
export { RewardClaims, RewardClaimSessionChangedError, browserRewardClaimStore, classifyRewardError, confirmReward, formatUuidV7, grantReward, memoryRewardClaimStore, newUuidV7, rewardConfirmation, } from "./rewards.js";
export type { RewardClaimIntentStore, RewardClaimOutcome, RewardClaimResult, RewardClaimsOptions, RewardConfirmation, SavedRewardClaim, } from "./rewards.js";
export { Session, WsRequestClosedError, WsRequestError, classifyClose, closeMayReconnect, closeRequiresSignIn, } from "./ws/session.js";
export { credentialActionForAuthenticationFailure, credentialActionForHttpStatus, credentialActionForSocketClose, } from "./ws/credential-lifecycle.js";
export type { CredentialAction } from "./ws/credential-lifecycle.js";
export * from "./ws/generated.js";
export type { SessionClose, SessionCloseKind, SessionEvent, SessionOptions, SessionState, WsAwaitableRequestType, WsReply, WsRequestOptions, } from "./ws/session.js";
export type { ClientFrame, DroppedFrames, RawServerFrame, ServerFrame, SocketLike, } from "./ws/protocol.js";
export { HaivenConfigError, describeError, guidanceFor, parseHaivenConfig, resolveConfig } from "./guidance.js";
export type { ErrorGuidance, GuidanceAction, GuidanceOptions, GuidanceSurface, HaivenConfig, HaivenConfigInput, ResolvedHaivenConfig, SdkErrorCode, } from "./guidance.js";
export type { HandoffErrorOptions } from "./handoff/credential.js";
export { OpenCodec } from "./wire/code.js";
export type { ParsedCode } from "./wire/code.js";
export { DecodeError, INTEGER_PRECISION_EXCEEDED } from "./wire/json.js";
export type { DecodeErrorCode } from "./wire/json.js";
export { TelemetryReporter, type TelemetryConsent, type TelemetryDiagnostic, type TelemetryEnvironment, type TelemetryErrorDetails, type TelemetryPlatform, type TelemetryReporterOptions, type TelemetryRuntime, type TelemetryTransport, } from "./telemetry.js";
/**
 * The two explicit URLs, given together. A client names both or neither:
 * without `environment`, `environmentId`, or `integrationId` there is nothing
 * to derive the missing one from, so construction refuses half a pair.
 */
export type HaivenClientUrls = {
    /**
     * The REST root, including the version prefix — `https://haiven.gg/v0`.
     *
     * Explicit for the reason F17 recorded: the relative `/v0` two shipped
     * clients use is not portable off the serving origin. Leave it out and
     * name `environment` and `environmentId` (or its alias `integrationId`) instead to have the preset
     * derive it; `apiBaseUrl` overrides that.
     */
    baseUrl: string;
    /**
     * The socket URL. Separate from `baseUrl` rather than derived from it,
     * because a deployment that terminates the socket somewhere else has to
     * be able to say so. Opened as given. A page on another origin needs
     * `integration_id`, the public integration id, or Haiven refuses the
     * upgrade.
     */
    socketUrl: string;
} | {
    baseUrl?: undefined;
    /**
     * Overrides the realtime URL the environment preset derives. Opened as
     * given, so a page on another origin needs `integration_id` on it.
     * Leave this unset and the client adds that query to the preset URL.
     */
    socketUrl?: string;
};
export type HaivenClientOptions = HaivenClientUrls & {
    /**
     * Copied from the config you download in Studio at https://haiven.gg. With `environmentId`, the client derives its
     * REST, realtime, sign-in and exchange URLs from that config, and validates
     * the configuration at construction with no network call: a bad value
     * throws `HaivenConfigError` with an SDK code.
     */
    environment?: string;
    /** The public environment id from Studio. `integrationId` is the same value. */
    environmentId?: string;
    /** Alias of `environmentId`. The same value. Not removed. */
    integrationId?: string;
    /** The sign-in redirect registered on the integration. */
    redirectUri?: string;
    /** The app id from Studio, for calls that name the app: the app UUID in a Studio address. */
    appId?: string;
    /** An absolute https REST root ending in `/v0`, overriding the preset's. */
    apiBaseUrl?: string;
    fetch: FetchLike;
    /**
     * Where the access token lives. Read by both transports, written by the
     * refresh — this single store is the reason the entry point exists.
     */
    tokens: TokenStore;
    /**
     * Exchanges the refresh cookie for a fresh access token.
     *
     * Injected because the refresh endpoint answers with a cookie, and cookie
     * handling is the largest behavioural difference between the three hosts.
     */
    refresh?: () => Promise<string | null>;
    /**
     * Opens a socket to `socketUrl`.
     *
     * A factory rather than a socket, because the session is not the only thing
     * that ever needs a new one — a reconnect needs a second socket, and handing
     * this client a live one would make reconnection the caller's problem again.
     */
    connect: (url: string) => SocketLike;
    /**
     * The wire vocabulary this build was compiled against.
     *
     * Required, never defaulted. Recognition is relative to what shipped, and the
     * alternative to naming it is a client that silently recognises nothing. A
     * code minted after this build is carried with `recognised: false` — never
     * dropped, never a parse failure.
     */
    vocabulary: Iterable<string>;
    /** Injected so tests are deterministic; hosts pass `crypto.randomUUID`. */
    requestId?: SessionOptions["requestId"];
    /** The host's subscription to session events; see `SessionOptions.onEvent`. */
    onEvent?: SessionOptions["onEvent"];
    /** See `SessionOptions.retainEvents`. */
    retainEvents?: SessionOptions["retainEvents"];
};
/**
 * What `createHandoff` takes. The entry URL, environment id and redirect come
 * from the client's configuration when it has one. `integrationId` remains the
 * alias of `environmentId`.
 */
export type HandoffOptions = Omit<HandoffCoordinatorOptions, "entryUrl" | "integrationId" | "redirectUrl"> & Partial<Pick<HandoffCoordinatorOptions, "entryUrl" | "integrationId" | "redirectUrl">>;
/**
 * A client over both transports, sharing one token and one vocabulary.
 *
 * The socket is opened lazily by {@link connect} rather than in the constructor.
 * Constructing a client is not the same act as opening a connection: the REST
 * surface is usable before any socket exists, sign-in happens over REST, and a
 * socket opened before there is a token to authenticate with is refused by the
 * server on its first frame.
 */
export declare class HaivenClient {
    readonly rest: RestClient;
    /**
     * The validated configuration and the URLs derived from it, or null when
     * the client was built from explicit `baseUrl` and `socketUrl` alone.
     */
    readonly config: ResolvedHaivenConfig | null;
    private readonly options;
    private readonly codec;
    private readonly baseUrl;
    private readonly socketUrl;
    private sessionValue;
    constructor(options: HaivenClientOptions);
    /** The live session, or null before {@link connect} or after {@link close}. */
    get session(): Session | null;
    /**
     * Opens the socket and returns the session.
     *
     * Idempotent: calling it twice returns the same session rather than opening a
     * second socket. The server reads exactly one frame from a new connection and
     * requires it to be `auth`, so a stray second socket is not a duplicate — it
     * is a second handshake against the same account.
     */
    connect(): Session;
    /**
     * Creates a game-login handoff that writes into this client's token store.
     * REST requests and an already-open socket therefore observe the exchanged
     * credential without a second synchronization path.
     */
    createHandoff(options: HandoffOptions): HandoffCoordinator;
    /**
     * Closes the socket if one is open, and forgets it.
     *
     * Leaves the token alone. Closing a connection is not signing out, and a
     * client that cleared the token here would make an ordinary teardown look
     * like a session ending.
     */
    close(code?: number, reason?: string): void;
}
