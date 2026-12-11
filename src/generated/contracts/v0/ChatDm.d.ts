// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * The user summary for this chat participant.
 */
export type ChatDmFriendUser = {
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
 * The other participant in the direct-message channel.
 */
export type ChatDmFriend = {
    /**
     * The stable identifier of this value.
     */
    id: string;
    /**
     * The user summary for this chat participant.
     */
    user?: ChatDmFriendUser;
    /**
     * The time the user left the direct-message channel, or null while active.
     */
    leftAt: string;
};
/**
 * A direct-message channel and its other participant.
 */
export type ChatDm = {
    /**
     * The chat channel identifier.
     */
    channelId: string;
    /**
     * The other participant in the direct-message channel.
     */
    friend: ChatDmFriend;
    /**
     * Whether the direct-message channel is read-only because its members are no longer friends; its history stays readable but sends are refused.
     */
    readOnly: boolean;
};
