// The handoff exchange credential parser and its error, kept apart from the
// coordinator so a conformance runner can run the parser without an HTTP
// request. The package entry points re-export only HandoffError.
import { guidanceFor } from "../guidance.js";
/**
 * A game-login handoff failure. Branch on `code`, never on `message`. `code`
 * is null only for an internal fault no configuration or player action
 * explains; `guidance` is then the `unknown-code` record.
 */
export class HandoffError extends Error {
    code;
    guidance;
    constructor(message, options) {
        super(message, options);
        this.name = "HandoffError";
        this.code = options?.code ?? null;
        this.guidance = guidanceFor("sdk", this.code ?? "", { environment: options?.environment });
    }
}
/**
 * Parses an exchange response into a credential whose expiry is absolute, as
 * `HandoffCoordinator.complete` does. Conformance runners call it directly;
 * the package entry points do not export it. `environment` picks the docs
 * origin of a refusal's guidance.
 */
export function parseCredential(value, now, environment) {
    const invalid = { code: "invalid_credential", environment };
    if (value === null || typeof value !== "object") {
        throw new HandoffError("The handoff exchange returned no credential.", invalid);
    }
    const response = value;
    if ("refresh_token" in response) {
        throw new HandoffError("The handoff exchange returned a forbidden refresh credential.", invalid);
    }
    if (typeof response.access_token !== "string" ||
        response.access_token.length === 0 ||
        typeof response.token_type !== "string" ||
        response.token_type.length === 0 ||
        // `expires_in` is null for a durable credential, and a whole
        // number of seconds for a finite one.
        (response.expires_in !== null &&
            (typeof response.expires_in !== "number" ||
                !Number.isInteger(response.expires_in) ||
                response.expires_in < 0))) {
        throw new HandoffError("The handoff exchange returned an invalid credential.", invalid);
    }
    return {
        accessToken: response.access_token,
        tokenType: response.token_type,
        expiresAt: response.expires_in === null ? null : now + response.expires_in * 1_000,
    };
}
