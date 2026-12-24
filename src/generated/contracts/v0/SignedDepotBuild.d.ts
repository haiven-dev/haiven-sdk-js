// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in signatures. Signatures over the payload. A reader accepts the envelope when one of them is valid for a key it trusts.
 */
export type SignedDepotBuildSignaturesItem = {
    /**
     * Identifier of the signing key, as the truncated SHA-256 digest of its DER-encoded SPKI public key.
     */
    keyid: string;
    /**
     * Ed25519 signature over the DSSE pre-authentication encoding of payloadType and payload, as standard base64.
     */
    sig: string;
};
/**
 * Haiven's signature that a depot of a game build passed its checks, as a DSSE envelope around a depot-build/v0 document.
 */
export type SignedDepotBuild = {
    /**
     * Media type of the payload: a depot-build/v0 document as UTF-8 JSON.
     */
    payloadType: unknown;
    /**
     * The depot-build/v0 document's bytes, as standard base64.
     */
    payload: string;
    /**
     * Signatures over the payload. A reader accepts the envelope when one of them is valid for a key it trusts.
     */
    signatures: SignedDepotBuildSignaturesItem[];
};
