// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * Identifies the SDK transport layer sending the frame; observability metadata and never an authentication input.
 */
export type WsAuthRequestSdk = {
    /**
     * The SDK distribution name identifying the transport layer sending the frame. Integration health records a name or version over 64 characters as undeclared.
     */
    name: string;
    /**
     * The version of the SDK distribution named by name. Integration health records a name or version over 64 characters as undeclared.
     */
    version: string;
    /**
     * The engine or runtime the SDK runs in; optional. The same values as an analytics batch's context.platform.
     */
    platform?: string;
};
/**
 * The payload a client sends on an auth frame, on the first handshake or re-authenticating an open socket. A bare token string is accepted in its place.
 */
export type WsAuthRequest = {
    /**
     * The bearer token. On a re-auth it must resolve to the same identity the socket already authenticated with.
     */
    token: string;
    /**
     * Identifies the SDK transport layer sending the frame; observability metadata and never an authentication input.
     */
    sdk: WsAuthRequestSdk;
};
