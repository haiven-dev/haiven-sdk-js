// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * A chat channel visible to a gaming client.
 */
export type ChatChannel = {
    /**
     * The chat community identifier.
     */
    communityId: string;
    /**
     * The chat channel identifier.
     */
    channelId: string;
    /**
     * The identifier of the user who created the channel.
     */
    createdByUserId: string;
    /**
     * The human-readable name of this channel.
     */
    name: string;
    /**
     * The category used to group the channel.
     */
    category: string;
    /**
     * The display order of the channel within its category.
     */
    position: number;
    /**
     * Whether the recipient may post in this channel. Set only on an event sent to one user: chat.channel when the channel becomes theirs to see and chat.channel.updated when their right to post in it changes.
     */
    canSend?: boolean;
};
