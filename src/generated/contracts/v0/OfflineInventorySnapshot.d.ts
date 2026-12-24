// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in items. The item records of the answer in its order.
 */
export type OfflineInventorySnapshotItemsItem = {
    /**
     * The item reference, such as game_item/zr_neon_skin.
     */
    ref: string;
    /**
     * The item kind. Absent in a snapshot: only a web bearer's answer carries it.
     */
    kind?: string;
    /**
     * haiven for what Haiven gave the player, game for an item this game defined or lists for access.
     */
    source: string;
    /**
     * Whether quantity is a balance the game spends. A durable item has quantity 1.
     */
    consumable: boolean;
    /**
     * How many units the player holds.
     */
    quantity: number;
    /**
     * Who may spend the consumable: client or server. The SDK spends offline only when it is client.
     */
    consumeAccess?: string;
};
/**
 * The payload of the signed inventory snapshot a game credential reads from GET /users/me/inventory. The SDK may spend consumables from it only until consumableUseUntil.
 */
export type OfflineInventorySnapshot = {
    /**
     * The deployment's game credential issuer.
     */
    iss: string;
    /**
     * Always haiven-offline. A game credential carries the API's audience instead.
     */
    aud: string;
    /**
     * The player's account id.
     */
    sub: string;
    /**
     * The public App ID of the game the snapshot is for. Absent on a snapshot signed before this name was added.
     */
    appId?: number;
    /**
     * The integration of the game credential the snapshot was signed for.
     */
    integrationId: string;
    /**
     * The id (jti) of that game credential.
     */
    credentialId: string;
    /**
     * When the snapshot was signed in seconds since the Unix epoch.
     */
    iat: number;
    /**
     * How old the snapshot gets before the SDK reads a fresh one.
     */
    refreshAfterSeconds: number;
    /**
     * Which records the snapshot holds. The SDK does not use a snapshot whose domain it does not know.
     */
    domain: string;
    /**
     * The payload version. The SDK does not use a snapshot whose version is higher than it knows.
     */
    schemaVersion: number;
    /**
     * The revision of the records: the ETag of the answer the snapshot came in.
     */
    revision: string;
    /**
     * The rule for durable records offline: none and display unlock nothing and provisional_use unlocks content until the next read. The SDK reads an unknown rule as none.
     */
    offlineUse: string;
    /**
     * Until when in seconds since the Unix epoch the game may spend consumables from this snapshot.
     */
    consumableUseUntil: number;
    /**
     * The item records of the answer in its order.
     */
    items: OfflineInventorySnapshotItemsItem[];
};
