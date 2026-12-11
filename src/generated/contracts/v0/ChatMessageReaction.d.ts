// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * The player who added or removed the reaction.
 */
export type ChatMessageReactionUser = {
    /**
     * The stable identifier of this value.
     */
    id: string;
    /**
     * The member name shown to other users.
     */
    displayName: string;
};
/**
 * The emoji of the reaction.
 */
export type ChatMessageReactionEmoji = {
    /**
     * The stable identifier of this value.
     */
    id: string | null;
    /**
     * The human-readable name of this value.
     */
    name: string;
    /**
     * The URL of the emoji's image, or null for a standard emoji, which is drawn from its character.
     */
    imageUrl: string | null;
};
/**
 * A reaction a player added to or removed from a chat message, sent to the channel's members.
 */
export type ChatMessageReaction = {
    /**
     * The chat channel identifier.
     */
    channelId: string;
    /**
     * The chat message identifier.
     */
    messageId: string;
    /**
     * The emoji of the reaction.
     */
    emoji: ChatMessageReactionEmoji;
    /**
     * The player who added or removed the reaction.
     */
    user: ChatMessageReactionUser;
    /**
     * Whether the player added the reaction; false when they removed it.
     */
    added: boolean;
};
