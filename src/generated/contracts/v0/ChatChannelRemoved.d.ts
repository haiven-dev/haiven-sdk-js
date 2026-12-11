// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * A community channel the recipient can no longer see, because its view setting or their roles or groups changed. The server has stopped sending its messages.
 */
export type ChatChannelRemoved = {
    /**
     * The chat community identifier.
     */
    communityId: string;
    /**
     * The chat channel identifier.
     */
    channelId: string;
};
