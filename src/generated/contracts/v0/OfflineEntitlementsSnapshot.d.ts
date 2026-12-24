// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in entitlements. The entitlement records of the answer in its order.
 */
export type OfflineEntitlementsSnapshotEntitlementsItem = {
    /**
     * The entitlement's code, such as avatar_frame/founder_champion.
     */
    code: string;
    /**
     * The entitlement kind: item, subscription or founder.
     */
    kind: string;
    /**
     * haiven for what Haiven gave the player, game for an item this game defined or lists for access.
     */
    source: string;
    /**
     * The entitlement state. active is the only state today.
     */
    state: string;
    /**
     * When the entitlement started.
     */
    validFrom: string;
    /**
     * When the entitlement ends; null when it does not. A subscription ends offline at this time.
     */
    validTo: string | null;
    /**
     * The account's Founder No.; only the founder entitlement carries it.
     */
    founderNumber?: number;
};
/**
 * The payload of the signed entitlements snapshot a game credential reads from GET /users/me/entitlements. The SDK verifies the ES256 signature against the key set and treats the records as provisional until the next read.
 */
export type OfflineEntitlementsSnapshot = {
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
     * When the records were read.
     */
    asOf: string;
    /**
     * The entitlement records of the answer in its order.
     */
    entitlements: OfflineEntitlementsSnapshotEntitlementsItem[];
};
