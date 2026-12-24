import type { HaivenChat, OutgoingChatMessage } from "./chat.js";
import type { V0 } from "./contracts.js";
/**
 * The part of a session create or join reply (`CreateResponse`, `JoinResponse`),
 * or of a declared chat (`DeclareChatResponse`, `MemberChat`, `session.chat.declared`), the filter reads.
 */
export type SessionChatAdmission = {
    readonly chatChannelId?: string | null;
};
/** The session channel's events, after the filter dropped every other channel's. */
export type SessionChatChannelFilterOptions = {
    onMessage?: (message: V0.ChatMessage) => void;
    onMessageUpdated?: (message: V0.ChatMessage) => void;
    onMessageDeleted?: (message: V0.ChatMessage) => void;
    onTyping?: (typing: V0.ChatTyping) => void;
};
export declare class SessionChatChannelFilter {
    /** The channel returned by the session admission. */
    readonly channelId: string;
    private readonly chat;
    private unsubscribe;
    /**
     * Filters `chat` to the channel of a session admission: the create or join
     * reply, or its `chatChannelId`. Attach `chat` to the session the create or
     * join went through, and again to the one after every reconnect: the server
     * refuses session-channel requests from any other socket with
     * `not_channel_member`.
     *
     * @throws Error when the admission has no chat channel id.
     */
    constructor(chat: HaivenChat, admission: SessionChatAdmission | string, options?: SessionChatChannelFilterOptions);
    /** Sends a message to this session's channel. */
    send(content: string, parentMessageId?: string): OutgoingChatMessage;
    /** Sends typing state to this session's channel. */
    sendTyping(): void;
    /**
     * Stops listening to the chat and stops marking the channel open on later
     * sessions. Sends throw after this.
     */
    dispose(): void;
    private throwIfDisposed;
}
