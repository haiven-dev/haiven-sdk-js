import { type ErrorGuidance, type SdkErrorCode } from "../guidance.js";
import type { GameHandoffCredential } from "./core.js";
/** How a handoff failure is classified, beside the standard `cause`. */
export type HandoffErrorOptions = ErrorOptions & {
    /** The SDK code for the failure, when it has one. */
    code?: SdkErrorCode;
    /** The configured environment, whose docs origin prefixes the guidance URL. */
    environment?: string;
};
/**
 * A game-login handoff failure. Branch on `code`, never on `message`. `code`
 * is null only for an internal fault no configuration or player action
 * explains; `guidance` is then the `unknown-code` record.
 */
export declare class HandoffError extends Error {
    readonly code: SdkErrorCode | null;
    readonly guidance: ErrorGuidance;
    constructor(message: string, options?: HandoffErrorOptions);
}
/**
 * Parses an exchange response into a credential whose expiry is absolute, as
 * `HandoffCoordinator.complete` does. Conformance runners call it directly;
 * the package entry points do not export it. `environment` picks the docs
 * origin of a refusal's guidance.
 */
export declare function parseCredential(value: unknown, now: number, environment?: string): GameHandoffCredential;
