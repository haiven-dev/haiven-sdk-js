// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in customEmoji. The platform emoji the content writes as <:name:id>, so a client can draw them without another request.
 */
export type ChatMessageSubmissionMessageCustomEmojiItem = {
    /**
     * The id of the platform emoji. It is the id its <:name:id> token writes.
     */
    id: string;
    /**
     * The human-readable name of this value.
     */
    name: string;
    /**
     * The URL of the emoji's image.
     */
    imageUrl: string;
};
/**
 * The message author's user summary at the time the message is sent.
 */
export type ChatMessageSubmissionMessageAuthor = {
    /**
     * The stable identifier of this value.
     */
    id: string;
    /**
     * The user's username.
     */
    username: string;
    /**
     * The member name shown to other users.
     */
    displayName: string;
    /**
     * The URL of the user's profile image.
     */
    profileImageUrl: string | null;
    /**
     * The item reference of the avatar frame the user has equipped; resolve it against the avatar frame catalog.
     */
    avatarFrame?: string;
};
/**
 * The accepted chat message projection.
 */
export type ChatMessageSubmissionMessage = {
    /**
     * The identifier of the user who authored the message.
     */
    authorId?: string;
    /**
     * The message author's user summary at the time the message is sent.
     */
    author?: ChatMessageSubmissionMessageAuthor;
    /**
     * The chat channel identifier.
     */
    channelId: string;
    /**
     * The stable identifier of this value.
     */
    id: string;
    /**
     * The client-generated identifier used for submission correlation.
     */
    clientMessageId?: string;
    /**
     * The parent message identifier when this message is a reply.
     */
    parentMessageId?: string;
    /**
     * The user-authored message content.
     */
    content?: string;
    /**
     * The platform emoji the content writes as <:name:id>, so a client can draw them without another request.
     */
    customEmoji?: ChatMessageSubmissionMessageCustomEmojiItem[];
    /**
     * The time the value was created.
     */
    createdAt?: string;
    /**
     * The time the value was last updated.
     */
    updatedAt?: string;
};
/**
 * The accepted message projection and its current moderation state.
 */
export type ChatMessageSubmission = {
    /**
     * The accepted chat message projection.
     */
    message: ChatMessageSubmissionMessage;
    /**
     * The server-side safety state governing message visibility.
     */
    moderationState: string;
};
