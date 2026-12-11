// Generated from the published Haiven error guidance and setup manifest. Do not edit by hand.
//
// Guidance is looked up by surface and code, never by message. A code this
// build does not list resolves to the fallback record, so every error has
// guidance. Guidance ids are stable; the wording is free to change.
/** What kind of step resolves an error. */
export type GuidanceAction = "fix-config" | "sign-in-again" | "retry" | "report" | "wait";
/** Where a code was observed; `ws-close` codes are `<close code>:<reason>`. */
export type GuidanceSurface = "rest" | "ws" | "ws-close" | "sdk" | "http-status";
/** One guidance record. */
export type GuidanceRecord = {
    /** The stable guidance id. */
    readonly id: string;
    /** What happened, for a developer. */
    readonly what: string;
    /** The single most useful thing to do next. */
    readonly nextStep: string;
    /** The docs path and anchor, appended to the environment's docs origin. */
    readonly docs: string;
    /** What kind of step resolves it. */
    readonly action: GuidanceAction;
};
/** One environment, with its URLs derived. Unavailable environments have empty URLs. */
export type EnvironmentPreset = {
    /** The environment id a game config names. */
    readonly id: string;
    /** Whether games can use it now. */
    readonly available: boolean;
    /** The REST root, including `/v0`. */
    readonly rest: string;
    /** The realtime socket URL. */
    readonly realtime: string;
    /** The game sign-in page. */
    readonly signIn: string;
    /** The handoff code exchange endpoint. */
    readonly exchange: string;
    /** The docs origin guidance paths are appended to. */
    readonly docsOrigin: string;
    /** Why the environment is limited or unavailable, when it is. */
    readonly note: string;
};
/** The guidance id for any code this build does not list. */
export declare const GUIDANCE_FALLBACK = "unknown-code";
/** The environment a configuration without one uses. */
export declare const DEFAULT_ENVIRONMENT = "sandbox";
/** Every active guidance record, by id. */
export declare const GUIDANCE_RECORDS: Readonly<Record<string, GuidanceRecord>>;
/** `"<surface> <code>"` or `"<surface> <code> <reason>"` to its guidance id. */
export declare const GUIDANCE_MAP: Readonly<Record<string, string>>;
/** Every environment, available or not. */
export declare const ENVIRONMENT_PRESETS: readonly EnvironmentPreset[];
/**
 * The guidance id for a code: the mapping with the reason, then the one
 * without it, then the fallback.
 */
export declare function lookupGuidanceId(surface: GuidanceSurface, code: string, reason?: string): string;
