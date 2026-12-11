// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * The SDK identity reported by the connecting client when available.
 */
export type WsHandshakeSdk = {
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
 * The gaming surface contract selected for this connection.
 */
export type WsHandshakeContract = {
    /**
     * The stable API surface selected for this connection.
     */
    surface: string;
    /**
     * The selected compatibility major for the API surface.
     */
    surfaceMajor: number;
    /**
     * The exact selected revision within the surface major.
     */
    surfaceRevision: string;
    /**
     * The SHA-256 digest of the selected surface description.
     */
    descriptionDigest: string;
    /**
     * The optional protocol capabilities selected for this connection.
     */
    capabilities: string[];
    /**
     * The WebSocket subprotocol selected for this connection.
     */
    subprotocol: string;
};
/**
 * The negotiated contract and optional SDK identity for a WebSocket connection.
 */
export type WsHandshake = {
    /**
     * The server-generated WebSocket connection identifier.
     */
    connectionId: string;
    /**
     * The gaming surface contract selected for this connection.
     */
    contract: WsHandshakeContract;
    /**
     * The SDK identity reported by the connecting client when available.
     */
    sdk?: WsHandshakeSdk;
};
