// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * The emoji associated with the user's status.
 */
export type PresenceStatusEmoji = {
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
export type PresenceStatus = {
    /**
     * The emoji associated with the user's status.
     */
    emoji: PresenceStatusEmoji;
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
export type PresenceAvailability = {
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
 * A user's current availability and status.
 */
export type Presence = {
    /**
     * The user identifier.
     */
    userId: string;
    /**
     * The user's current availability state.
     */
    availability: PresenceAvailability;
    /**
     * The user's current custom status.
     */
    status: PresenceStatus;
};
