import type { SdkErrorCode } from "./generated/vocabulary/SdkErrorCode.js";
import { type GuidanceAction, type GuidanceSurface } from "./generated/guidance.js";
export type { GuidanceAction, GuidanceSurface };
export type { SdkErrorCode };
/**
 * What to do about one error. `id` is stable and safe to branch on; `nextStep`
 * is prose for a developer and free to change.
 */
export type ErrorGuidance = {
    readonly id: string;
    readonly nextStep: string;
    /** An absolute https URL in the docs of the configured environment. */
    readonly docsUrl: string;
    readonly action: GuidanceAction;
};
/** Where guidance comes from: the reason a refusal carried, and the environment for docs. */
export type GuidanceOptions = {
    /** The additive `reason` a refusal carried, when it carried one. */
    reason?: string;
    /** The configured environment; its docs origin prefixes `docsUrl`. */
    environment?: string;
};
/**
 * The guidance for a code observed on `surface`: the mapping for its reason,
 * then the one for the code, then `unknown-code`. Never throws, and never
 * changes the code it was given.
 */
export declare function guidanceFor(surface: GuidanceSurface, code: string, options?: GuidanceOptions): ErrorGuidance;
/** The one-line log form: `haiven[<code>]: <message> | next: <nextStep> | <docsUrl>`. */
export declare function describeError(code: string, message: string, guidance: ErrorGuidance): string;
/**
 * A configuration the SDK refused before sending a request.
 * Branch on `code`; `message` is for a human.
 */
export declare class HaivenConfigError extends Error {
    readonly code: SdkErrorCode;
    readonly guidance: ErrorGuidance;
    constructor(code: SdkErrorCode, message: string, options?: GuidanceOptions);
}
/**
 * The public environment id, or its alias.
 * `environmentId` and `integrationId` are the same value. Either may be set.
 * When both are set they must be the same string. `integrationId` is not removed.
 */
export declare function environmentIdAlias(environmentId: string | undefined, integrationId: string | undefined): {
    id: string | undefined;
    conflict: boolean;
};
/** A game's configuration, in the canonical keys Studio's config download carries. */
export type HaivenConfig = {
    /** Copied from the config you download in Studio at https://haiven.gg. It selects the default REST, realtime, sign-in, and exchange URLs. Do not change it. */
    environment?: string;
    /** The public environment id from Studio. `integrationId` is the same value. */
    environmentId?: string;
    /** Alias of `environmentId`. The same value. Not removed. */
    integrationId: string;
    /** The sign-in redirect registered on the integration, when this host signs in. */
    redirectUri?: string;
    /** The app id from Studio, for calls that name the app: the app UUID in a Studio address. */
    appId?: string;
    /** An absolute https REST root ending in `/v0`, overriding the URLs from the Studio config. */
    apiBaseUrl?: string;
};
/** At least one of the two names supplies the environment id. */
export type EnvironmentIdInput = {
    environmentId: string;
    integrationId?: string;
} | {
    environmentId?: string;
    integrationId: string;
};
/** Configuration input may name the id with either property. */
export type HaivenConfigInput = Omit<HaivenConfig, "environmentId" | "integrationId"> & EnvironmentIdInput;
/**
 * Reads a `haiven.json` config file (the canonical snake_case keys Studio's
 * config download carries) into a {@link HaivenConfig}. It checks only the
 * file's shape; pass the result to `HaivenClient` or {@link resolveConfig}
 * to validate it. Keys it does not know are ignored, so a newer file still
 * loads. `environment_id` is the same value as `integration_id`; either key
 * supplies it, and both must match when set. Throws `SyntaxError` on malformed
 * JSON and `TypeError` on a key that is not a string or on two id keys that differ.
 */
export declare function parseHaivenConfig(text: string): HaivenConfig;
/** A validated configuration with every URL derived. */
export type ResolvedHaivenConfig = {
    readonly environment: string;
    /**
     * The public environment id. `integrationId` is the same value.
     * `resolveConfig` always supplies this alias, but a spread omits it.
     */
    readonly environmentId?: string;
    /** Alias of `environmentId`. The same value. Not removed. */
    readonly integrationId: string;
    readonly redirectUri?: string;
    readonly appId?: string;
    /** The REST root, including `/v0`. */
    readonly rest: string;
    readonly realtime: string;
    readonly signIn: string;
    readonly exchange: string;
};
/**
 * Validates a configuration and derives its URLs, with no network call.
 * Throws {@link HaivenConfigError} with an SDK code for each problem.
 */
export declare function resolveConfig(config: HaivenConfigInput): ResolvedHaivenConfig;
