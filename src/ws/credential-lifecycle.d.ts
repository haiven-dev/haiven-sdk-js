import type { SessionState } from "./session.js";
/**
 * The action a credential owner takes after an authenticated transport result.
 *
 * - `retain`: keep the credential. Ordinary disconnects, `403`, and
 *   `1013 auth_unavailable` all land here.
 * - `clear`: discard the credential and run the game login handoff before
 *   opening another socket.
 * - `retry_fresh_socket`: keep the credential, close the socket that refused
 *   it, and offer it once more as the first frame of a new socket. That
 *   handshake decides: `1008 unauthorized` clears it, and a success or
 *   `1013 auth_unavailable` keeps it.
 */
export type CredentialAction = "retain" | "clear" | "retry_fresh_socket";
/** A REST `401` clears the credential; any other status, including `403`, keeps it. */
export declare function credentialActionForHttpStatus(status: number): CredentialAction;
/**
 * What a socket close means for the credential that opened it.
 *
 * `1008 credential_revoked` clears it at any point. `1008 unauthorized` clears
 * it only when it closes the first handshake (`stateBeforeClose` is
 * `pending`): that is the server's authoritative refusal of the credential.
 * Every other close keeps it, including `1013 auth_unavailable`, which says
 * the server could not check the credential, not that it was bad.
 */
export declare function credentialActionForSocketClose(stateBeforeClose: SessionState, code: number, reason: string): CredentialAction;
/**
 * What a live `auth.failure` means for the credential.
 *
 * A same-socket refusal does not prove the credential invalid, so
 * `invalid_token` and `unauthorized` share one retry-then-clear rule: close
 * that socket and retry the credential as first-frame authentication on a
 * fresh socket, clearing it only if that handshake closes with
 * `1008 unauthorized`. Any other code, or none, keeps it and asks for no retry.
 */
export declare function credentialActionForAuthenticationFailure(code: string | undefined): CredentialAction;
