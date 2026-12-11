// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in map. Every known surface and code pair with the guidance id it resolves to.
 */
export type ErrorGuidanceMapItem = {
    /**
     * Where a code was observed. rest is the error envelope code of an HTTP response, ws the error field of a WebSocket reply, ws-close a socket close written as close-code:reason, sdk a client-side code from sdk-error-code, and http-status the status of an HTTP failure that carried no error envelope.
     */
    surface: string;
    /**
     * The code as the surface carries it: a snake_case code, close-code:reason for ws-close, or a three-digit status for http-status.
     */
    code: string;
    /**
     * The additive reason a refusal carried. A mapping with a reason is more specific than the one for the same code without it; a client that receives an unlisted reason uses the mapping without one.
     */
    reason?: string;
    /**
     * A stable guidance id: an area and a slug joined by a dot, or the fallback id unknown-code.
     */
    guidance: string;
    /**
     * Whether the pair has a bespoke mapping or inherits its category's guidance.
     */
    via: string;
    /**
     * The category the pair belongs to, present when via is category.
     */
    category?: string;
};
/**
 * Present when the record is withdrawn. Its id stays reserved and is never reused.
 */
export type ErrorGuidanceRecordsItemTombstone = {
    /**
     * Why the record was withdrawn.
     */
    reason: string;
    /**
     * The record that took over, when there is one.
     */
    replaced_by?: string;
};
/**
 * One item in records. Every guidance record, active or tombstoned, in authored order.
 */
export type ErrorGuidanceRecordsItem = {
    /**
     * A stable guidance id: an area and a slug joined by a dot, or the fallback id unknown-code.
     */
    id: string;
    /**
     * One sentence saying what happened, for a developer.
     */
    what: string;
    /**
     * The usual reasons it happens.
     */
    cause: string;
    /**
     * The single most useful thing to do next. It never contains a token, key or secret.
     */
    next_step: string;
    /**
     * What kind of step resolves the error: change configuration, sign the player in again, retry later, report it to Haiven, or wait for something outside the game.
     */
    action: string;
    /**
     * The docs path and anchor that explain this record. A client prefixes it with the docs origin of the configured environment from the setup manifest.
     */
    docs: string;
    /**
     * A haiven CLI command that diagnoses or fixes the error, when there is one.
     */
    cli?: string;
    /**
     * The Studio anchor id where the developer fixes the error, when there is one.
     */
    studio?: string;
    /**
     * Present when the record is withdrawn. Its id stays reserved and is never reused.
     */
    tombstone?: ErrorGuidanceRecordsItemTombstone;
};
/**
 * One item in categories. The coarse categories that give a code without a bespoke record its guidance.
 */
export type ErrorGuidanceCategoriesItem = {
    /**
     * The category name.
     */
    id: string;
    /**
     * The guidance id every code in this category resolves to unless it has a bespoke mapping.
     */
    guidance: string;
};
/**
 * The guidance table SDKs, the CLI and the docs compile in: what each error code means for a developer, what to do next, and where the docs explain it, keyed by surface and code.
 */
export type ErrorGuidance = {
    /**
     * The guidance line this table belongs to.
     */
    guidance_version: unknown;
    /**
     * The guidance id a client uses for any surface and code pair the map does not list, including codes minted after it was built.
     */
    fallback: string;
    /**
     * The coarse categories that give a code without a bespoke record its guidance.
     */
    categories: ErrorGuidanceCategoriesItem[];
    /**
     * Every guidance record, active or tombstoned, in authored order.
     */
    records: ErrorGuidanceRecordsItem[];
    /**
     * Every known surface and code pair with the guidance id it resolves to.
     */
    map: ErrorGuidanceMapItem[];
};
