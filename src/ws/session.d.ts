import type { ClientFrame, DroppedFrames, ServerFrame, SocketLike } from "./protocol.js";
import type { CredentialAction } from "./credential-lifecycle.js";
import type { WsRequests, WsRequestType } from "./generated.js";
import { type ErrorGuidance } from "../guidance.js";
import { type ParsedCode } from "../wire/code.js";
import type { DecodeErrorCode } from "../wire/json.js";
export type SessionState = "pending" | "authenticated" | "expired" | "closed";
export type SessionEvent = {
    kind: "state";
    from: SessionState;
    to: SessionState;
} | {
    kind: "frame";
    frame: ServerFrame;
}
/**
 * The session expired. `resending` is what the client resends *blind*, which
 * on a server that passes auth-control frames through is empty: every request
 * the server actually refused is named individually (F11).
 */
 | {
    kind: "expired";
    resending: readonly ClientFrame[];
}
/**
 * One request the server refused because the session had lapsed, named by the
 * `auth.expired` that answered it. This is the correlated notice, and it now
 * arrives at the moment it happens rather than after the recovery.
 */
 | {
    kind: "dropped-request";
    requestId: string;
    frame?: ClientFrame;
}
/**
 * The refresh itself failed — the server refused the replacement credential,
 * not an ordinary lapse. Retrying on this socket will not fix it, so the
 * binding stops re-authenticating here and hands it up. For `invalid_token`
 * and `unauthorized` a `credential-action` of `retry_fresh_socket` follows.
 */
 | {
    kind: "refresh-failed";
    code: ServerFrame["error"];
}
/**
 * The credential owner has to act on the credential behind this socket.
 * `retry_fresh_socket` follows a live `auth.failure` of `invalid_token` or
 * `unauthorized`: close this session and offer the same credential once as
 * the first frame of a new one, whose handshake decides. `clear` follows a
 * `1008 credential_revoked`, or a `1008 unauthorized` that closed the first
 * handshake. Ordinary disconnects, `1013 auth_unavailable`, and other
 * `auth.failure` codes keep the credential and emit nothing. See
 * `credential-lifecycle.js`.
 */
 | {
    kind: "credential-action";
    action: Exclude<CredentialAction, "retain">;
}
/** The server's report of frames it could not hold. Only from a parking backend. */
 | {
    kind: "dropped-report";
    report: DroppedFrames;
}
/**
 * The loss report named fewer requests than it dropped, so the ids it did
 * name are a sample and the rest are unrecoverable. `resending` is what goes
 * back blind — the one case where that is still the correct policy, and the
 * reason the report says so rather than leaving a binding to guess (F12).
 */
 | {
    kind: "resending-blind";
    resending: readonly ClientFrame[];
}
/**
 * A frame this SDK refused to decode, for example one carrying an integer
 * beyond 2^53 - 1 that `JSON.parse` would round (`integer_precision_exceeded`).
 * The frame is not delivered and the session stays open; `code` is finite and
 * SDK-local, never a server code.
 */
 | {
    kind: "decode-error";
    code: DecodeErrorCode;
    message: string;
};
/**
 * What a socket close means for the credential that opened it. Finite and
 * SDK-local: the server sends a close code and a reason string, and this is the
 * part of them a game acts on.
 *
 * - `transport`: the connection ended for a reason unrelated to the credential
 *   (network loss, a server restart, the caller's own close). The credential is
 *   still good, and a new socket may authenticate with it, with no new sign-in.
 * - `credential_refused`: `1008 unauthorized`, the server refused the credential
 *   in the handshake (SDK-SESSION-5).
 * - `credential_revoked`: `1008 credential_revoked`, the player or an operator
 *   revoked the game credential while the socket was open (the game
 *   service's WebSocket feature notes, Game sockets).
 * - `policy`: any other `1008`, for example `parental_consent_denied` or a
 *   contract the server does not serve. The server refused this socket for a
 *   reason a new socket with the same credential does not change.
 */
export type SessionCloseKind = "transport" | "credential_refused" | "credential_revoked" | "policy";
/** How a session's socket closed: the server's code and reason, and what they mean. */
export type SessionClose = {
    code: number;
    reason: string;
    kind: SessionCloseKind;
    /**
     * What to do about a close the server gave a reason for, looked up as
     * `<code>:<reason>` on the `ws-close` surface. Absent when the close carried
     * no reason, such as a dropped connection.
     */
    guidance?: ErrorGuidance;
};
/**
 * Classifies a close by its code and reason alone, so every binding reaches the
 * same answer for the same close.
 */
export declare function classifyClose(code: number, reason: string): SessionCloseKind;
/**
 * True when the credential will not authenticate again: discard it and run the
 * game login handoff before opening another socket. A reconnect with it would
 * only be refused again.
 *
 * This reads the close alone. The session's `credential-action` event also
 * knows whether the close interrupted the first handshake, which is the only
 * time `1008 unauthorized` clears the credential, so a credential owner acts on
 * that event.
 */
export declare function closeRequiresSignIn(kind: SessionCloseKind): boolean;
/**
 * True when a new socket may authenticate with the same credential. Only a
 * transport close qualifies; reconnecting after any `1008` repeats the refusal.
 */
export declare function closeMayReconnect(kind: SessionCloseKind): boolean;
export type SessionOptions = {
    socket: SocketLike;
    token: () => string;
    /** Codes this build has logic for. Recognition only — see wire/code.js. */
    vocabulary?: Iterable<string>;
    /** Injected so tests are deterministic; browsers get `crypto.randomUUID`. */
    requestId?: () => string;
    /**
     * Receives every event as it happens.
     *
     * A host needs a subscription, not a transcript. `events` is what a test
     * reads afterwards; an application dispatching frames into its own state has
     * nothing to poll and no moment at which to poll it. This was the first thing
     * Haiven's web app needed that the binding did not have.
     */
    onEvent?: (event: SessionEvent) => void;
    /**
     * Whether `events` keeps the transcript. On by default for the tests that
     * read it; a long-lived session with an `onEvent` sink turns it off, because
     * otherwise the array grows for the life of the connection.
     */
    retainEvents?: boolean;
    /** The configured environment, whose docs origin prefixes each error's guidance URL. */
    environment?: string;
};
/**
 * The request types the server answers when it accepts them, so a caller can
 * await the reply. `chat.typing` and `chat.channel.active` are answered only
 * when refused; there is no success reply to wait for, so they are sent with
 * {@link Session.send} instead.
 */
export type WsAwaitableRequestType = {
    [K in WsRequestType]: [WsRequests[K]["replyType"]] extends [never] ? never : K;
}[WsRequestType];
/** What {@link Session.request} resolves with: the reply's payload, `undefined` for a reply that carries none. */
export type WsReply<T extends WsAwaitableRequestType> = WsRequests[T]["reply"];
/** Options for {@link Session.request}. */
export type WsRequestOptions = {
    /**
     * Stops waiting. The promise rejects with the signal's reason. A frame not
     * yet written (the session was still `pending` or `expired`) is dropped and
     * never sent. One already written is not recalled, and the server may still
     * act on it, but the session never resends it after an expiry or a loss
     * report.
     */
    signal?: AbortSignal;
};
/** The payload argument of {@link Session.request}: required exactly when the request type carries one. */
type WsRequestArgs<T extends WsAwaitableRequestType> = [WsRequests[T]["payload"]] extends [undefined] ? [payload?: undefined, options?: WsRequestOptions] : [payload: WsRequests[T]["payload"], options?: WsRequestOptions];
/**
 * The server refused a request made with {@link Session.request}: its reply
 * carried `success: false`. The realtime counterpart of a REST call's
 * `RestError`.
 *
 * Branch on `code`, which is parsed open: a code minted after this build is
 * carried with `recognised: false` rather than dropped. `message` is for a
 * human. A refusal because the session had lapsed is never one of these; the
 * session re-authenticates and resends that request, and the promise settles
 * with the resent request's reply.
 */
export declare class WsRequestError extends Error {
    /** The wire type of the refused request. */
    readonly type: string;
    readonly requestId: string;
    /** The server's error code, or null when the refusal carried none. */
    readonly code: ParsedCode | null;
    /** What to do about it: the guidance for `code`, or the `unknown-code` guidance. */
    readonly guidance: ErrorGuidance;
    /** The refusal as it arrived. */
    readonly frame: ServerFrame;
    constructor(type: string, frame: ServerFrame, environment: string | undefined);
}
/**
 * The session closed before a request made with {@link Session.request} was
 * answered. Whether the server acted on it is unknown. `close` says how the
 * session closed; reconnecting is the caller's decision
 * ({@link closeMayReconnect}).
 */
export declare class WsRequestClosedError extends Error {
    /** The wire type of the unanswered request. */
    readonly type: string;
    readonly requestId: string;
    readonly close: SessionClose | undefined;
    constructor(type: string, requestId: string, close: SessionClose | undefined);
}
export declare class Session {
    private readonly socket;
    private readonly token;
    private readonly nextRequestId;
    private readonly codec;
    private readonly environment;
    private stateValue;
    private closeValue;
    /**
     * FORCED. The socket is writable before it is usable — the server accepts
     * the TCP/WS upgrade, then reads exactly one frame and requires it to be
     * `auth` (conn.go:92, 286-310). Anything a caller sends in that window would
     * be consumed as the handshake, so the binding cannot pass writes straight
     * through and must own a queue. Every target language pays for this.
     */
    private readonly pending;
    /**
     * Requests held for resend after re-auth, because the server refused them and
     * the caller was told they were accepted.
     *
     * It used to hold *everything* in flight, because the server named none of
     * them. It now holds exactly what the server named — see `handleExpired`.
     */
    private readonly awaitingResend;
    readonly events: SessionEvent[];
    private readonly onEvent;
    private readonly retainEvents;
    constructor(options: SessionOptions);
    get state(): SessionState;
    /**
     * How the socket closed, once the session is `closed`. Set before the state
     * change is announced, so a `closed` state handler can read it. A close the
     * caller made through {@link close} is a `transport` close.
     */
    get lastClose(): SessionClose | undefined;
    /** Requests the caller made that the server accepted and then discarded. */
    get droppedRequests(): readonly ClientFrame[];
    /**
     * Closes the socket deliberately.
     *
     * The session reaches `closed` on its own when the peer goes away, which is
     * how every test here had driven it — but a caller tearing down needs to be
     * able to say so, and until this existed the only way out was to reach past
     * the session for a socket it owns.
     *
     * Idempotent, because teardown paths run twice: a component unmounting after
     * the server has already hung up would otherwise send a close frame into a
     * dead socket. The state transition happens here rather than waiting for the
     * `onclose` echo, so a `send` immediately after this throws instead of
     * queueing into a socket nobody will flush.
     */
    close(code?: number, reason?: string): void;
    send(type: string, payload?: unknown): ClientFrame;
    /**
     * Sends a request and resolves with its reply's payload, as a REST call
     * resolves with its response body.
     *
     * The frame goes out exactly as {@link send} would send it: queued while the
     * session is `pending` or `expired`, and resent by the session when the
     * server names it as lost to an expiry. The promise follows the request, not
     * one write of it, so it settles with whichever reply answers it first.
     *
     * Rejects with a {@link WsRequestError} when the server refuses the request,
     * with a {@link WsRequestClosedError} when the session closes first (or is
     * already closed), and with the signal's reason when `options.signal` aborts.
     * There is no built-in timeout: pass `AbortSignal.timeout(ms)` for one.
     * Aborting drops a frame that has not been written yet, and no recovery
     * resends a written one, even when the abort runs from a recovery event.
     */
    request<T extends WsAwaitableRequestType>(type: T, ...args: WsRequestArgs<T>): Promise<WsReply<T>>;
    /**
     * Forgets a request whose wait was aborted. A frame still waiting to be
     * written is dropped. A written one is not recalled, but it leaves the
     * unanswered set, so no expiry notice or loss report can make the session
     * resend it: recovery never resends a request the caller gave up on.
     *
     * The frame is also marked, because recovery moves frames into local lists
     * before it emits `dropped-request` and `resending-blind`, and before each
     * write of a flush: an abort from one of those callbacks cannot reach those
     * lists, so `write` skips a marked frame instead.
     */
    private abandon;
    private enqueue;
    private authenticate;
    private receive;
    /**
     * A reply closes out the request it names.
     *
     * This used to be missing and cost nothing visible, because `inFlight` was
     * read only by `handleExpired`, which looks up one id at a time. `truncated`
     * reads the whole map — it asks for everything still unanswered — so a map
     * that never forgot an answered request would resend requests the server had
     * already handled. That is a worse duplication than the blind resend F11
     * removed, and it would be silent.
     */
    private settle;
    /** Settles the request made with {@link request} that this application reply answers, if one is waiting. */
    private settleWaiter;
    /** Rejects every request still awaiting a reply; the session has closed. */
    private abandonWaiters;
    /**
     * FORCED, and the shape of this changed twice.
     *
     * `auth.expired` arrives in two shapes and `requestId` tells them apart: the
     * read loop's answer echoes the client's id, the write pump's announcement
     * leaves it empty. Read as source that looked like a discriminator; F9 found
     * it was not observable, because the read loop wrote through the same pump
     * that replaced it. F11 fixed that server-side, so both shapes now reach the
     * client and the discriminator is real.
     *
     * Two consequences for a binding, and they run opposite ways:
     *
     * - **Either shape has to drive the state machine.** A client that is
     *   actively sending sees only correlated frames — nothing is being pushed to
     *   it, so the pump never announces. Treating only the empty shape as the
     *   expiry signal leaves that client waiting on a socket that will refuse
     *   everything it sends.
     * - **Only what the server named is resent.** A request refused after the
     *   lapse is answered by name. A request the server accepted *before* it has
     *   its reply parked and replayed after the re-auth, so resending it would
     *   duplicate it. The blind resend is gone, and with it the choice between
     *   losing a request and duplicating one.
     *
     * Overflow used to escape both of those: `auth.expired.dropped` reported
     * counts and types and no ids, so past the pump's bound a client was back to
     * the blind resend. `handleDropped` is the other half now (F12).
     */
    private handleExpired;
    /**
     * The overflow half of the expiry.
     *
     * A frame the pump parks is replayed, so it costs the client nothing. A frame
     * the *bound* discards is gone, and if it was a reply the request behind it
     * will never be answered. `requestIds` names those, so they can be resent by
     * name for the same reason a correlated `auth.expired` can — and an id the
     * report does not name must NOT be resent, because it is either still parked
     * or was never dropped, and resending it would duplicate it.
     *
     * FORCED, and it is the timing rather than the payload that forces it: this
     * frame arrives *after* the `auth.success` that ended the episode, because
     * the server writes it at the head of the replay. So `flush` has already run
     * and the queue it drains is empty — anything recovered here has to go back
     * out immediately rather than wait for a re-auth that has already happened.
     * A binding that only re-queues loses exactly the requests this frame exists
     * to save.
     *
     * `truncated` is the one branch that keeps the blind resend, and having the
     * server say so is the difference between a bounded policy and an invented
     * one: without the flag a client cannot tell a complete list from a sample,
     * so it would have to distrust every list it ever received.
     */
    private handleDropped;
    /**
     * Sends recovered requests now if the session is usable again, and holds them
     * for the next `auth.success` if it is not.
     */
    private requeue;
    private handleClose;
    /** Hands a credential action to the owner. Keeping the credential needs no action. */
    private requireCredentialAction;
    private flush;
    private readonly inFlight;
    /** Requests made with {@link request}, by request id, until a reply or a close settles them. */
    private readonly waiters;
    /** Frames whose wait was aborted; never written again (see {@link abandon}). */
    private readonly abandoned;
    private write;
    private transition;
    private emit;
}
export {};
