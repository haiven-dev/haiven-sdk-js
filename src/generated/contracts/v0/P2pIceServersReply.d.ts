// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in iceServers. Servers to pass to RTCPeerConnection.
 */
export type P2pIceServersReplyIceServersItem = {
    /**
     * STUN and TURN URLs of one server.
     */
    urls: string[];
    /**
     * The TURN username: absent for STUN.
     */
    username?: string;
    /**
     * The TURN password: absent for STUN.
     */
    credential?: string;
};
/**
 * STUN and TURN servers for the caller's session participation, with when to fetch them again.
 */
export type P2pIceServersReply = {
    /**
     * Whether direct candidates are allowed: auto allows them and relay-only does not.
     */
    relayPolicy: string;
    /**
     * The time at which this value expires.
     */
    expiresAt: string | null;
    /**
     * When to fetch new credentials: null with STUN only.
     */
    refreshAfter: string | null;
    /**
     * Servers to pass to RTCPeerConnection.
     */
    iceServers: P2pIceServersReplyIceServersItem[];
};
