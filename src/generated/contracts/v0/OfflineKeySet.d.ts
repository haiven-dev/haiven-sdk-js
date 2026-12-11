// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in keys. The public half of every key that signs snapshots.
 */
export type OfflineKeySetKeysItem = {
    /**
     * The key type, always EC.
     */
    kty: string;
    /**
     * The curve, always P-256.
     */
    crv: string;
    /**
     * The signing algorithm, always ES256.
     */
    alg: string;
    /**
     * The key use, always sig.
     */
    use: string;
    /**
     * The kid in the header of the snapshots this key signs.
     */
    kid: string;
    /**
     * The x coordinate in base64url.
     */
    x: string;
    /**
     * The y coordinate in base64url.
     */
    y: string;
};
/**
 * The payload of the key set GET /public/offline/keys serves, signed by a root key the SDK ships with. It holds the public half of every key that signs snapshots.
 */
export type OfflineKeySet = {
    /**
     * The deployment's game credential issuer. The SDK checks it against its environment.
     */
    iss: string;
    /**
     * Of two key sets signed by one root key the SDK keeps the higher version.
     */
    version: number;
    /**
     * The public half of every key that signs snapshots.
     */
    keys: OfflineKeySetKeysItem[];
};
