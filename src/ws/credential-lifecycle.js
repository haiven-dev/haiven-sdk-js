// What an authenticated transport result means for the credential behind it.
//
// Transport-neutral on purpose: the session, the REST client, and a game's own
// reconnect logic all reach the same retention decision from the same inputs,
// identically in every SDK.
/** `websocket.StatusPolicyViolation`: every close the server makes on purpose. */
const POLICY_VIOLATION = 1008;
/** A REST `401` clears the credential; any other status, including `403`, keeps it. */
export function credentialActionForHttpStatus(status) {
    return status === 401 ? "clear" : "retain";
}
/**
 * What a socket close means for the credential that opened it.
 *
 * `1008 credential_revoked` clears it at any point. `1008 unauthorized` clears
 * it only when it closes the first handshake (`stateBeforeClose` is
 * `pending`): that is the server's authoritative refusal of the credential.
 * Every other close keeps it, including `1013 auth_unavailable`, which says
 * the server could not check the credential, not that it was bad.
 */
export function credentialActionForSocketClose(stateBeforeClose, code, reason) {
    if (code !== POLICY_VIOLATION)
        return "retain";
    if (reason === "credential_revoked")
        return "clear";
    if (stateBeforeClose === "pending" && reason === "unauthorized")
        return "clear";
    return "retain";
}
/**
 * What a live `auth.failure` means for the credential.
 *
 * A same-socket refusal does not prove the credential invalid, so
 * `invalid_token` and `unauthorized` share one retry-then-clear rule: close
 * that socket and retry the credential as first-frame authentication on a
 * fresh socket, clearing it only if that handshake closes with
 * `1008 unauthorized`. Any other code, or none, keeps it and asks for no retry.
 */
export function credentialActionForAuthenticationFailure(code) {
    return code === "invalid_token" || code === "unauthorized" ? "retry_fresh_socket" : "retain";
}
