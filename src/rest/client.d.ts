import { type ErrorGuidance, type SdkErrorCode } from "../guidance.js";
import { OpenCodec, type ParsedCode } from "../wire/code.js";
import { RestApi, type RestRequestContentType } from "./generated.js";
export * from "./generated.js";
/**
 * The minimum this client needs from a fetch implementation.
 *
 * Deliberately narrower than the DOM `fetch`. The three hosts the TS core has to
 * serve — browser, Electron main and renderer, React Native — do not agree on
 * the concrete global, and Electron's main process has no `window` at all. The
 * same reason `SocketLike` exists for the socket half.
 */
export type FetchLike = (url: string, init: {
    method: string;
    headers: Record<string, string>;
    body?: string;
}) => Promise<ResponseLike>;
/** The subset of a fetch `Response` this client reads. */
export type ResponseLike = {
    status: number;
    headers: {
        get(name: string): string | null;
    };
    text(): Promise<string>;
};
/**
 * Where the access token lives.
 *
 * Injected rather than assumed, because the three hosts disagree about what
 * durable storage is: a browser has `localStorage`, React Native has
 * `AsyncStorage`, and Electron's main process has neither. Haiven's web app keeps
 * it in a module-level variable, which works only because it is one process with
 * one user.
 */
export type TokenStore = {
    read(): string | null;
    /**
     * Writes the current access token. Handoff callers also provide its absolute
     * expiry as Unix milliseconds, or `null` for a credential with no fixed
     * expiry; older stores may ignore that optional value.
     * `write(null, null)` clears the credential.
     */
    write(token: string | null, expiresAt?: number | null): void;
    /**
     * Returns the credential this store saved before the process started, or
     * `null` when it saved none. Optional: a store without it keeps the
     * credential in memory only, which suits development and tests, not a
     * shipped game. `HandoffCoordinator.resume` calls it before any browser
     * handoff.
     */
    load?(): StoredCredential | null | Promise<StoredCredential | null>;
};
/** A credential as a {@link TokenStore} saves it across restarts. */
export type StoredCredential = {
    token: string;
    /** Absolute Unix time in milliseconds, or `null` when it has no fixed expiry. */
    expiresAt: number | null;
};
export type RestClientOptions = {
    /**
     * The API root, including the version prefix — for example
     * `https://api.haiven.ai/v0`.
     *
     * Explicit rather than derived. Haiven's web app hardcodes a relative `/v0`,
     * which works only because it is served from the same origin; Electron and
     * React Native have no origin to be relative to.
     */
    baseUrl: string;
    fetch: FetchLike;
    tokens: TokenStore;
    /**
     * Exchanges the refresh cookie for a fresh access token, returning it.
     *
     * Supplied by the caller because the refresh endpoint answers with a cookie,
     * and cookie handling is the single largest behavioural difference between
     * the three hosts.
     */
    refresh?: () => Promise<string | null>;
    /**
     * The error vocabulary this client was compiled against.
     *
     * Required rather than defaulted, because the alternative to naming it is a
     * client that silently recognises nothing. Recognition is relative to what
     * shipped: a code minted after this build is carried and reported with
     * `recognised: false`, never dropped and never a parse failure.
     */
    codes: OpenCodec;
    /** The configured environment, whose docs origin prefixes each error's guidance URL. */
    environment?: string;
    /**
     * The environment id from Studio. The operations on a game's own routes,
     * such as `postGamesSessions`, read the game from it.
     */
    environmentId?: string;
};
/**
 * A request that did not succeed.
 *
 * `code` is what a caller branches on and it is deliberately a {@link ParsedCode}
 * rather than a string union: a client compiled against an older contract has to
 * be able to receive a code minted after it shipped, carry it, and log it. The
 * server's prose lands in `message`, which is for a human and never for a
 * condition.
 */
export declare class RestError extends Error {
    readonly status: number;
    readonly code: ParsedCode | null;
    /** The additive reason a refusal carried, such as `redirect_not_allowed`. */
    readonly reason: string | null;
    /**
     * What to do about it: the guidance for `code` (and `reason`), or for the
     * bare HTTP status when the response carried no error envelope. An
     * unrecognised code gets the `unknown-code` guidance and keeps its value.
     */
    readonly guidance: ErrorGuidance;
    constructor(status: number, code: ParsedCode | null, message: string, options?: {
        reason?: string | null;
        environment?: string;
    });
}
/**
 * A request that never reached Haiven: the injected `fetch` rejected, as it
 * does for a DNS failure, a refused connection or no network. There is no
 * status and no server code, so it carries the SDK code
 * `transport_unreachable` and its guidance; the rejection is its `cause`.
 *
 * Not a {@link RestError}: Haiven did not answer, and a caller that reads a
 * `RestError`'s status as the server's answer must not see one here.
 */
export declare class HaivenTransportError extends Error {
    readonly code: SdkErrorCode;
    readonly guidance: ErrorGuidance;
    constructor(message: string, options?: {
        cause?: unknown;
        environment?: string;
    });
}
export declare class RestClient {
    private readonly options;
    private handoffUnauthorized;
    /** One generated, typed method for every operation in the pinned REST description. */
    readonly endpoints: RestApi;
    constructor(options: RestClientOptions);
    /** Installs the game-credential 401 boundary; handoff never uses web refresh. */
    setHandoffUnauthorizedHandler(handler: (() => Promise<void>) | null): void;
    /**
     * The absolute URL for an API path.
     *
     * For redirect-only operations such as SSO initiation: a browser must
     * navigate there, because a fetch would follow the redirect into the
     * provider's sign-in page and lose the federation cookie it sets.
     */
    url(path: string): string;
    /**
     * Sends one request and returns its parsed body, or `null` when there is
     * none.
     *
     * `null` rather than `undefined` or a thrown parse error: since the success
     * bodies were reduced to a status, most mutations answer 204, and a binding
     * that assumed a body would now throw on every one of them.
     */
    request<T>(path: string, init?: {
        method?: string;
        body?: unknown;
        contentType?: RestRequestContentType;
        retried?: boolean;
    }): Promise<T | null>;
}
