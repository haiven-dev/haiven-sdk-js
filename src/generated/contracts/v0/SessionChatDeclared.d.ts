// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * A member or game-defined global chat was declared in a peer-to-peer session. The payload carries kind, and key when the chat is global.
 */
export type SessionChatDeclared = {
    /**
     * The session.
     */
    sessionId: string;
    /**
     * The new session chat channel.
     */
    chatChannelId: string;
    /**
     * The kind of chat declared.
     */
    kind: string;
    /**
     * The key of a game-defined global chat.
     */
    key?: string;
    /**
     * Every member of the chat in user ID order. The declaring player is one of them.
     */
    memberUserIds: string[];
};
