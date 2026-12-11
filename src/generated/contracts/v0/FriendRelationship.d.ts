// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * The emoji associated with the user's status.
 */
export type FriendRelationshipPresenceStatusEmoji = {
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
 * The user's current custom status.
 */
export type FriendRelationshipPresenceStatus = {
    /**
     * The emoji associated with the user's status.
     */
    emoji: FriendRelationshipPresenceStatusEmoji;
    /**
     * The text associated with the user's status.
     */
    text: string;
    /**
     * The time at which this value expires.
     */
    expiresAt: string;
};
/**
 * The user's current availability state.
 */
export type FriendRelationshipPresenceAvailability = {
    /**
     * The current state represented by this value.
     */
    state: string;
    /**
     * The time at which this value expires.
     */
    expiresAt: string;
};
/**
 * The friend's current availability and status.
 */
export type FriendRelationshipPresence = {
    /**
     * The user identifier.
     */
    userId: string;
    /**
     * The user's current availability state.
     */
    availability: FriendRelationshipPresenceAvailability;
    /**
     * The user's current custom status.
     */
    status: FriendRelationshipPresenceStatus;
};
/**
 * An accepted friendship as seen by one of its two users.
 */
export type FriendRelationship = {
    /**
     * The stable identifier of this value.
     */
    id: string;
    /**
     * The identifier of the other user in the friendship or friend request.
     */
    friendId: string;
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
    profileImageUrl: string;
    /**
     * The item reference of the avatar frame the user has equipped; resolve it against the avatar frame catalog.
     */
    avatarFrame: string;
    /**
     * The time the value was created.
     */
    createdAt: string;
    /**
     * The viewing user's display order for this friend.
     */
    sortOrder: number;
    /**
     * Whether the viewing user has marked this friend as a favorite.
     */
    favorite: boolean;
    /**
     * The friend's current availability and status.
     */
    presence: FriendRelationshipPresence;
};
