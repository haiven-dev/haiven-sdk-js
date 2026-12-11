// Headless chat over the session: send, receive and typing, with no UI.
// The TypeScript counterpart of the .NET core's HaivenChat and the
// C++ FChatCore, with the same rules, so a game behaves the same on every target.
//
// A session is one socket, so this outlives sessions: `attach` each session the
// game opens, including after a reconnect, and forward that session's events to
// `handle`. Every send carries a client message id. A send still unanswered when
// its socket closes becomes `unconfirmed`, and the next `attach` resends it under
// the same id, which the game service deduplicates, so a lost reply
// never becomes a lost or doubled message. A held message stays in the outbox
// until `chat.message.moderated`, which the server sends only to the author with
// the send's client message id, moves it to the new state. Nothing here throws
// on a network failure: a send without a usable session is kept and resent on
// attach.
/** A moderation state minted after this build reads as held, never as visible. */
export function outgoingStateFor(moderationState) {
    switch (moderationState) {
        case "allowed":
        case "warned":
            return "accepted";
        case "hidden":
        case "blocked":
            return "removed";
        default:
            return "held";
    }
}
export class HaivenChat {
    newClientMessageId;
    options;
    messages = [];
    listeners = [];
    // The request each in-flight send went out under, on the attached session.
    byRequestId = new Map();
    session;
    // The channel marked open with chat.channel.active, and whether that mark was written.
    activeChannel;
    activeChannelWritten = false;
    constructor(options = {}) {
        this.options = options;
        this.newClientMessageId = options.clientMessageId ?? (() => crypto.randomUUID());
    }
    /** Messages this player sent, oldest first, until `forget`. */
    get outbox() {
        return this.messages;
    }
    /** The channel marked open with `setActiveChannel`, if any. */
    get activeChannelId() {
        return this.activeChannel;
    }
    /**
     * Uses this session from now on, and resends every unconfirmed message
     * through it. It also writes a `setActiveChannel` mark that no session has
     * written yet.
     */
    attach(session) {
        this.session = session;
        this.byRequestId.clear();
        for (const message of this.messages) {
            if (message.state === "unconfirmed")
                this.write(message);
        }
        if (!this.activeChannelWritten)
            this.writeActiveChannel();
    }
    /** Forward each event of the attached session here (the session's `onEvent`). */
    handle(event) {
        if (event.kind === "state" && event.to === "closed") {
            this.closed();
            return;
        }
        if (event.kind !== "frame")
            return;
        const frame = event.frame;
        // Only a chat.send reply settles a send. A correlated auth.expired
        // carries success false and this request id, and Session emits that
        // frame before it queues the send for resend. Settling it would drop
        // the correlation, so the reply after reauthentication is ignored.
        if (frame.type === "chat.send" && frame.success !== undefined) {
            this.reply(frame.requestId, frame.success, frame.error?.value, frame.payload);
            return;
        }
        switch (frame.type) {
            case "chat.message":
                this.emitMessage("onMessage", frame.payload);
                return;
            case "chat.message.updated":
                this.emitMessage("onMessageUpdated", frame.payload);
                return;
            case "chat.message.deleted":
                this.emitMessage("onMessageDeleted", frame.payload);
                return;
            case "chat.typing":
                this.emitTyping(frame.payload);
                return;
            case "chat.message.moderated":
                this.moderated(frame.payload);
                return;
        }
    }
    /**
     * Adds a listener for chat events, after the callbacks in the options.
     * Returns the function that removes it.
     */
    subscribe(listener) {
        this.listeners = [...this.listeners, listener];
        return () => {
            this.listeners = this.listeners.filter((existing) => existing !== listener);
        };
    }
    /** Sends a message, or keeps it to send on the next attach. */
    send(channelId, content, parentMessageId) {
        if (channelId === "")
            throw new Error("haiven: channelId is required");
        const message = {
            clientMessageId: this.newClientMessageId(),
            channelId,
            content,
            state: "sending",
            ...(parentMessageId === undefined ? {} : { parentMessageId }),
        };
        this.messages.push(message);
        if (this.usable())
            this.write(message);
        else
            this.change(message, "unconfirmed");
        return message;
    }
    /** Sends `chat.typing` with `isTyping` true. Typing is best effort and is never resent. */
    sendTyping(channelId) {
        if (this.usable())
            this.session.send("chat.typing", { channelId, isTyping: true });
    }
    /**
     * Marks `channelId` as the channel this player has open, with
     * `chat.channel.active`: now, or on the next `attach` when no session is
     * attached. The server delivers `chat.typing` only to the users who have a
     * channel open. It keeps the mark per socket, and on a session channel it
     * refuses the mark from a socket the participation has not resumed on, so
     * after a reconnect mark the channel again once `session.resume` succeeds,
     * never before. One channel is open at a time; marking another replaces it.
     */
    setActiveChannel(channelId) {
        if (channelId === "")
            throw new Error("haiven: channelId is required");
        this.activeChannel = channelId;
        this.activeChannelWritten = false;
        this.writeActiveChannel();
    }
    /**
     * Forgets the mark for `channelId`, so a later `attach` does not write it.
     * It does nothing when another channel is open. The server drops a socket's
     * mark when that socket closes.
     */
    clearActiveChannel(channelId) {
        if (this.activeChannel === channelId)
            this.activeChannel = undefined;
    }
    /**
     * Stops tracking a message, normally one in a final state. `held` is not
     * final: a forgotten held message never learns its moderation decision.
     */
    forget(message) {
        const index = this.messages.indexOf(message);
        if (index >= 0)
            this.messages.splice(index, 1);
        for (const [requestId, tracked] of this.byRequestId) {
            if (tracked === message)
                this.byRequestId.delete(requestId);
        }
    }
    usable() {
        return this.session !== undefined && this.session.state !== "closed";
    }
    writeActiveChannel() {
        if (this.activeChannel !== undefined && this.usable()) {
            this.session.send("chat.channel.active", this.activeChannel);
            this.activeChannelWritten = true;
        }
    }
    write(message) {
        const payload = {
            channelId: message.channelId,
            clientMessageId: message.clientMessageId,
            content: message.content,
            ...(message.parentMessageId === undefined ? {} : { parentMessageId: message.parentMessageId }),
        };
        const frame = this.session.send("chat.send", payload);
        this.byRequestId.set(frame.requestId, message);
        this.change(message, "sending");
    }
    reply(requestId, success, error, payload) {
        if (requestId === undefined)
            return;
        const message = this.byRequestId.get(requestId);
        if (message === undefined)
            return;
        this.byRequestId.delete(requestId);
        if (!success) {
            if (error !== undefined)
                message.error = error;
            this.change(message, "refused");
            return;
        }
        const submission = payload;
        if (submission?.message?.id !== undefined)
            message.messageId = submission.message.id;
        if (submission?.moderationState !== undefined)
            message.moderationState = submission.moderationState;
        this.change(message, outgoingStateFor(submission?.moderationState));
    }
    // A later moderation decision on a message this player sent, such as a held
    // message the moderation service allowed or blocked.
    moderated(event) {
        if (event === undefined)
            return;
        const message = this.find(event.clientMessageId, event.messageId);
        // A refused send never became a message, so no decision applies to it.
        if (message === undefined || message.state === "refused")
            return;
        if (message.messageId === undefined)
            message.messageId = event.messageId;
        message.moderationState = event.moderationState;
        this.change(message, outgoingStateFor(event.moderationState));
    }
    find(clientMessageId, messageId) {
        if (clientMessageId)
            return this.messages.find((message) => message.clientMessageId === clientMessageId);
        if (messageId)
            return this.messages.find((message) => message.messageId === messageId);
        return undefined;
    }
    closed() {
        // Unanswered sends may or may not have landed; the next attach resends them
        // under the same client message id, which the server deduplicates.
        const unanswered = [...this.byRequestId.values()];
        this.byRequestId.clear();
        this.session = undefined;
        for (const message of unanswered)
            this.change(message, "unconfirmed");
    }
    emitMessage(event, message) {
        this.options[event]?.(message);
        // subscribe and its remover replace the array, so this loop keeps the
        // listeners it started with when one of them unsubscribes.
        for (const listener of this.listeners)
            listener[event]?.(message);
    }
    emitTyping(typing) {
        this.options.onTyping?.(typing);
        for (const listener of this.listeners)
            listener.onTyping?.(typing);
    }
    change(message, state) {
        message.state = state;
        this.options.onOutgoingChanged?.(message);
    }
}
