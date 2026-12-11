// The client half: a session over a socket that is connected before it is
// usable, and that can be un-authenticated again without disconnecting.
//
// This is the part the plan says has to be hand-written four times. It is also
// the part with no schema, so everything here is a decision the binding author
// makes rather than one a generator makes for them. Each decision that was
// forced by the protocol rather than chosen is marked FORCED, and those are the
// findings.
import { AUTH, AUTH_EXPIRED, AUTH_EXPIRED_DROPPED, AUTH_FAILURE, AUTH_SUCCESS, isReply, } from "./protocol.js";
import { credentialActionForAuthenticationFailure, credentialActionForSocketClose, } from "./credential-lifecycle.js";
import { guidanceFor } from "../guidance.js";
import { OpenCodec } from "../wire/code.js";
import { DecodeError, decodeJson } from "../wire/json.js";
/** `websocket.StatusPolicyViolation`: every close the server makes on purpose. */
const POLICY_VIOLATION = 1008;
const SDK_IDENTITY = {
    name: "@haiven/sdk-ts",
    version: "0.1.0-preview.2", // x-release-please-version
};
/**
 * Classifies a close by its code and reason alone, so every binding reaches the
 * same answer for the same close.
 */
export function classifyClose(code, reason) {
    if (code !== POLICY_VIOLATION)
        return "transport";
    switch (reason) {
        case "unauthorized":
            return "credential_refused";
        case "credential_revoked":
            return "credential_revoked";
        default:
            return "policy";
    }
}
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
export function closeRequiresSignIn(kind) {
    return kind === "credential_refused" || kind === "credential_revoked";
}
/**
 * True when a new socket may authenticate with the same credential. Only a
 * transport close qualifies; reconnecting after any `1008` repeats the refusal.
 */
export function closeMayReconnect(kind) {
    return kind === "transport";
}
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
export class WsRequestError extends Error {
    /** The wire type of the refused request. */
    type;
    requestId;
    /** The server's error code, or null when the refusal carried none. */
    code;
    /** What to do about it: the guidance for `code`, or the `unknown-code` guidance. */
    guidance;
    /** The refusal as it arrived. */
    frame;
    constructor(type, frame, environment) {
        const code = frame.error ?? null;
        super(`haiven: ${type} was refused${code === null ? "" : ` (${code.value})`}`);
        this.name = "WsRequestError";
        this.type = type;
        this.requestId = frame.requestId ?? "";
        this.code = code;
        this.guidance = frame.guidance ?? guidanceFor("ws", code?.value ?? "", { environment });
        this.frame = frame;
    }
}
/**
 * The session closed before a request made with {@link Session.request} was
 * answered. Whether the server acted on it is unknown. `close` says how the
 * session closed; reconnecting is the caller's decision
 * ({@link closeMayReconnect}).
 */
export class WsRequestClosedError extends Error {
    /** The wire type of the unanswered request. */
    type;
    requestId;
    close;
    constructor(type, requestId, close) {
        super(`haiven: the session closed before ${type} was answered`);
        this.name = "WsRequestClosedError";
        this.type = type;
        this.requestId = requestId;
        this.close = close;
    }
}
/** Session control frames: never the reply to a request made with {@link Session.request}. */
const CONTROL_TYPES = new Set([AUTH_SUCCESS, AUTH_EXPIRED, AUTH_FAILURE, AUTH_EXPIRED_DROPPED]);
let counter = 0;
const defaultRequestId = () => `req-${++counter}`;
export class Session {
    socket;
    token;
    nextRequestId;
    codec;
    environment;
    stateValue = "pending";
    closeValue;
    /**
     * FORCED. The socket is writable before it is usable — the server accepts
     * the TCP/WS upgrade, then reads exactly one frame and requires it to be
     * `auth` (conn.go:92, 286-310). Anything a caller sends in that window would
     * be consumed as the handshake, so the binding cannot pass writes straight
     * through and must own a queue. Every target language pays for this.
     */
    pending = [];
    /**
     * Requests held for resend after re-auth, because the server refused them and
     * the caller was told they were accepted.
     *
     * It used to hold *everything* in flight, because the server named none of
     * them. It now holds exactly what the server named — see `handleExpired`.
     */
    awaitingResend = [];
    events = [];
    onEvent;
    retainEvents;
    constructor(options) {
        this.socket = options.socket;
        this.token = options.token;
        this.nextRequestId = options.requestId ?? defaultRequestId;
        this.codec = new OpenCodec(options.vocabulary ?? []);
        this.environment = options.environment;
        this.onEvent = options.onEvent;
        this.retainEvents = options.retainEvents ?? true;
        this.socket.onopen = () => this.authenticate();
        this.socket.onmessage = (event) => this.receive(event.data);
        this.socket.onclose = (event) => this.handleClose(event);
    }
    get state() {
        return this.stateValue;
    }
    /**
     * How the socket closed, once the session is `closed`. Set before the state
     * change is announced, so a `closed` state handler can read it. A close the
     * caller made through {@link close} is a `transport` close.
     */
    get lastClose() {
        return this.closeValue;
    }
    /** Requests the caller made that the server accepted and then discarded. */
    get droppedRequests() {
        return this.awaitingResend;
    }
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
    close(code, reason) {
        if (this.stateValue === "closed")
            return;
        this.closeValue = { code: code ?? 1000, reason: reason ?? "", kind: "transport" };
        // Waiters settle even when a `closed` state handler throws: the session is
        // closed either way, and no later close would reach them.
        try {
            this.transition("closed");
        }
        finally {
            this.abandonWaiters();
        }
        this.socket.close(code, reason);
    }
    send(type, payload) {
        if (this.stateValue === "closed")
            throw new Error("session is closed");
        const frame = { type, requestId: this.nextRequestId(), payload };
        this.enqueue(frame);
        return frame;
    }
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
    request(type, ...args) {
        const [payload, options] = args;
        const signal = options?.signal;
        if (signal?.aborted)
            return Promise.reject(signal.reason);
        if (this.stateValue === "closed") {
            return Promise.reject(new WsRequestClosedError(type, "", this.closeValue));
        }
        const frame = { type, requestId: this.nextRequestId(), payload };
        return new Promise((resolve, reject) => {
            const onAbort = () => {
                this.waiters.delete(frame.requestId);
                this.abandon(frame);
                reject(signal?.reason);
            };
            signal?.addEventListener("abort", onAbort, { once: true });
            // Registered before the write: a transport may deliver the reply
            // synchronously from inside `socket.send`.
            this.waiters.set(frame.requestId, {
                type,
                resolve: resolve,
                reject,
                release: () => signal?.removeEventListener("abort", onAbort),
            });
            this.enqueue(frame);
        });
    }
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
    abandon(frame) {
        this.abandoned.add(frame);
        for (const queue of [this.pending, this.awaitingResend]) {
            const at = queue.indexOf(frame);
            if (at >= 0)
                queue.splice(at, 1);
        }
        this.inFlight.delete(frame.requestId);
    }
    enqueue(frame) {
        if (this.stateValue === "authenticated") {
            this.write(frame);
        }
        else {
            // pending or expired: the server would either eat this as the
            // handshake or reject and discard it.
            this.pending.push(frame);
        }
    }
    authenticate() {
        this.write({
            type: AUTH,
            requestId: this.nextRequestId(),
            payload: { token: this.token(), sdk: SDK_IDENTITY },
        });
    }
    receive(data) {
        let raw;
        try {
            raw = decodeJson(data);
        }
        catch (error) {
            if (!(error instanceof DecodeError))
                throw error;
            this.emit({ kind: "decode-error", code: error.code, message: error.message });
            return;
        }
        // Spread-then-overwrite would add an explicit `error: undefined` to every
        // success frame, which is not what arrived. Frames are compared field by
        // field in tests and forwarded to callers, so the absent field has to
        // stay absent.
        const frame = { ...raw, error: undefined };
        if (raw.error === undefined)
            delete frame.error;
        else {
            frame.error = this.codec.parse(raw.error);
            frame.guidance = guidanceFor("ws", raw.error, { environment: this.environment });
        }
        // An application reply settles its awaited request before any sink sees
        // the frame, so a sink that closes the session on this reply cannot turn
        // an answered request into a closed one. The promise settles
        // asynchronously, so the sink still runs before the caller resumes.
        if (!CONTROL_TYPES.has(frame.type))
            this.settleWaiter(raw, frame);
        this.emit({ kind: "frame", frame });
        switch (frame.type) {
            case AUTH_SUCCESS:
                // FORCED. This cannot be correlated by requestId. The handshake
                // reply hard-codes `requestId: ""` while the re-auth reply echoes
                // it, so the same frame type is correlatable in one case and not
                // the other. A binding that routes every response through a
                // pending-request map has to special-case this one, or it leaks
                // the auth request forever.
                //
                // It also need not be the first one. A backend that parks
                // outbound frames replays the handshake `auth.success` after the
                // re-auth `auth.success` that released it, so an already-
                // authenticated session sees a second one. Transitioning to the
                // state it is already in has to be a no-op.
                this.transition("authenticated");
                this.flush();
                return;
            case AUTH_FAILURE:
                // Only reachable on a live socket. The identical failure during
                // the handshake arrives as a close frame instead.
                //
                // This was unreachable on an expired session until F11: the pump
                // replaced it with another auth.expired, so a client whose refresh
                // token had been revoked saw only more lapse notices and retried
                // against a token that would never work again. Now it arrives, and
                // the binding stops retrying and hands it up — the one failure a
                // client has to act on differently is finally distinguishable from
                // the one it can recover from on its own.
                //
                // Same-socket refusal is not proof the credential is invalid: a
                // fresh first-frame handshake is the authoritative check, so the
                // owner is asked to retry there before clearing anything.
                this.emit({ kind: "refresh-failed", code: frame.error });
                this.transition("expired");
                this.requireCredentialAction(credentialActionForAuthenticationFailure(frame.error?.value));
                return;
            case AUTH_EXPIRED:
                this.handleExpired(frame);
                return;
            case AUTH_EXPIRED_DROPPED:
                this.handleDropped(frame);
                return;
            default:
                this.settle(raw);
                return;
        }
    }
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
    settle(raw) {
        if (!isReply(raw) || raw.requestId === "")
            return;
        this.inFlight.delete(raw.requestId);
    }
    /** Settles the request made with {@link request} that this application reply answers, if one is waiting. */
    settleWaiter(raw, frame) {
        if (!isReply(raw) || raw.requestId === "")
            return;
        const waiter = this.waiters.get(raw.requestId);
        if (waiter === undefined)
            return;
        this.waiters.delete(raw.requestId);
        waiter.release();
        if (raw.success)
            waiter.resolve(raw.payload);
        else
            waiter.reject(new WsRequestError(waiter.type, frame, this.environment));
    }
    /** Rejects every request still awaiting a reply; the session has closed. */
    abandonWaiters() {
        const waiting = [...this.waiters];
        this.waiters.clear();
        for (const [requestId, waiter] of waiting) {
            waiter.release();
            waiter.reject(new WsRequestClosedError(waiter.type, requestId, this.closeValue));
        }
    }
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
    handleExpired(frame) {
        const correlated = frame.requestId !== undefined && frame.requestId !== "";
        if (correlated) {
            const requestId = frame.requestId;
            const refused = this.inFlight.get(requestId);
            this.inFlight.delete(requestId);
            if (refused !== undefined)
                this.awaitingResend.push(refused);
            this.emit({ kind: "dropped-request", requestId, frame: refused });
        }
        // One re-auth per episode. The server announces once, but a client sending
        // several frames into a lapsed session is answered once per frame.
        if (this.stateValue === "expired")
            return;
        this.emit({ kind: "expired", resending: [] });
        this.transition("expired");
        // Re-auth on the *same* socket; the server never asked for a
        // reconnect and a binding that reconnects here pays for a new
        // handshake, loses the receive window, and re-subscribes for nothing.
        this.authenticate();
    }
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
    handleDropped(frame) {
        const report = frame.payload;
        this.emit({ kind: "dropped-report", report });
        const named = [];
        for (const requestId of report.requestIds ?? []) {
            const refused = this.inFlight.get(requestId);
            this.inFlight.delete(requestId);
            if (refused !== undefined)
                named.push(refused);
            this.emit({ kind: "dropped-request", requestId, frame: refused });
        }
        // Read the remainder before resending anything: a resend goes back into
        // `inFlight` — it is genuinely in flight again — so a named request would
        // otherwise be swept up by the fallback below and sent a second time.
        const suspect = report.truncated === true ? [...this.inFlight.values()] : [];
        if (suspect.length > 0)
            this.inFlight.clear();
        this.requeue(named);
        if (report.truncated !== true)
            return;
        this.emit({ kind: "resending-blind", resending: suspect });
        this.requeue(suspect);
    }
    /**
     * Sends recovered requests now if the session is usable again, and holds them
     * for the next `auth.success` if it is not.
     */
    requeue(frames) {
        if (this.stateValue !== "authenticated") {
            this.awaitingResend.push(...frames);
            return;
        }
        for (const frame of frames)
            this.write(frame);
    }
    handleClose(event) {
        // A failed handshake surfaces only here, as code 1008 with the reason
        // string `unauthorized` — there is no `auth.failure` frame on that path.
        // A revoked game credential closes an open socket with 1008
        // `credential_revoked`. The kind tells the two apart from a dropped
        // connection, which is the only close a reconnect can recover from.
        if (this.stateValue === "closed")
            return;
        // `1008 unauthorized` clears the credential only when it closes the
        // first handshake, so the state the close interrupted is read first.
        const stateBeforeClose = this.stateValue;
        this.closeValue = { code: event.code, reason: event.reason, kind: classifyClose(event.code, event.reason) };
        if (event.reason) {
            this.closeValue.guidance = guidanceFor("ws-close", `${event.code}:${event.reason}`, {
                environment: this.environment,
            });
        }
        try {
            this.transition("closed");
        }
        finally {
            this.abandonWaiters();
        }
        this.requireCredentialAction(credentialActionForSocketClose(stateBeforeClose, event.code, event.reason));
    }
    /** Hands a credential action to the owner. Keeping the credential needs no action. */
    requireCredentialAction(action) {
        if (action === "retain")
            return;
        this.emit({ kind: "credential-action", action });
    }
    flush() {
        const queued = [...this.awaitingResend, ...this.pending];
        this.awaitingResend.length = 0;
        this.pending.length = 0;
        for (const frame of queued)
            this.write(frame);
    }
    inFlight = new Map();
    /** Requests made with {@link request}, by request id, until a reply or a close settles them. */
    waiters = new Map();
    /** Frames whose wait was aborted; never written again (see {@link abandon}). */
    abandoned = new WeakSet();
    write(frame) {
        if (this.abandoned.has(frame))
            return;
        if (frame.type !== AUTH)
            this.inFlight.set(frame.requestId, frame);
        this.socket.send(JSON.stringify(frame));
    }
    transition(to) {
        if (this.stateValue === to)
            return;
        const from = this.stateValue;
        // State first, then the event: a sink that sends on `authenticated` must
        // find the session already there, or its write lands in the pending queue
        // it is about to flush.
        this.stateValue = to;
        this.emit({ kind: "state", from, to });
    }
    emit(event) {
        if (this.retainEvents)
            this.events.push(event);
        this.onEvent?.(event);
    }
}
