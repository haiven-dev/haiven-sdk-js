// A session-scoped view of headless chat: the TypeScript counterpart of the
// .NET core's SessionChatChannelFilter, with the same rules.
//
// A P2P session has an automatic global chat by default. The game service returns its id
// as `chatChannelId` in the create and join replies, and host and guests get the
// same id. The host
// defines further global chats with `{"kind":"global","key":"..."}` on
// `POST .../sessions/{session_id}/chats`; the 201 body and `roster.globalChats`
// carry the key, and `session.chat.declared` carries kind and, for a global
// chat, the key. Players can also declare member chats, which only the listed
// members read: the same route with `memberUserIds` returns a
// `DeclareChatResponse`, members hear `session.chat.declared`,
// and the roster lists them as `memberChats`. Each has its own `chatChannelId`,
// and a filter takes any of them. The filter sends
// on its channel and drops events for every other channel before the game sees
// them. It marks that channel open with
// `chat.channel.active`, because the server delivers `chat.typing` only to the
// users who have the channel open.
export class SessionChatChannelFilter {
    /** The channel returned by the session admission. */
    channelId;
    chat;
    unsubscribe;
    /**
     * Filters `chat` to the channel of a session admission: the create or join
     * reply, or its `chatChannelId`. Attach `chat` to the session the create or
     * join went through, and again to the one after every reconnect: the server
     * refuses session-channel requests from any other socket with
     * `not_channel_member`.
     *
     * @throws Error when the admission has no chat channel id.
     */
    constructor(chat, admission, options = {}) {
        const channelId = typeof admission === "string" ? admission : admission.chatChannelId;
        if (channelId === undefined || channelId === null || channelId === "") {
            throw new Error("haiven: the session chatChannelId is required");
        }
        this.chat = chat;
        this.channelId = channelId;
        this.unsubscribe = chat.subscribe({
            onMessage: (message) => {
                if (message.channelId === channelId)
                    options.onMessage?.(message);
            },
            onMessageUpdated: (message) => {
                if (message.channelId === channelId)
                    options.onMessageUpdated?.(message);
            },
            onMessageDeleted: (message) => {
                if (message.channelId === channelId)
                    options.onMessageDeleted?.(message);
            },
            onTyping: (typing) => {
                if (typing.channelId === channelId)
                    options.onTyping?.(typing);
            },
        });
        chat.setActiveChannel(channelId);
    }
    /** Sends a message to this session's channel. */
    send(content, parentMessageId) {
        this.throwIfDisposed();
        return this.chat.send(this.channelId, content, parentMessageId);
    }
    /** Sends typing state to this session's channel. */
    sendTyping() {
        this.throwIfDisposed();
        this.chat.sendTyping(this.channelId);
    }
    /**
     * Stops listening to the chat and stops marking the channel open on later
     * sessions. Sends throw after this.
     */
    dispose() {
        if (this.unsubscribe === undefined)
            return;
        this.unsubscribe();
        this.unsubscribe = undefined;
        this.chat.clearActiveChannel(this.channelId);
    }
    throwIfDisposed() {
        if (this.unsubscribe === undefined)
            throw new Error("haiven: the session chat filter is disposed");
    }
}
