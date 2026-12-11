// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * The user's self-set status.
 */
export type WsPresenceEventStatus = {
    /**
     * The status emoji, or the empty string when there is none.
     */
    emoji: string;
    /**
     * The status text, or the empty string when there is none.
     */
    text: string;
    /**
     * When this status lapses, or null when it does not.
     */
    expiresAt: string | null;
};
/**
 * Whether the user is reachable, and until when.
 */
export type WsPresenceEventAvailability = {
    /**
     * The availability state.
     */
    state: string;
    /**
     * When this availability lapses, or null when it does not.
     */
    expiresAt: string | null;
};
/**
 * The payload of a presence update.
 */
export type WsPresenceEvent = {
    /**
     * The user whose presence changed.
     */
    userId: string;
    /**
     * Whether the user is reachable, and until when.
     */
    availability: WsPresenceEventAvailability;
    /**
     * The user's self-set status.
     */
    status: WsPresenceEventStatus;
};
