// What to do about an error, and where a game's URLs come from.
//
// Every error this SDK hands a caller carries its code and a guidance record:
// a stable id, the next step, a docs URL and the kind of action that resolves
// it. Guidance is looked up by surface and code, never by message, from a table
// compiled into this build (`generated/guidance.js`), because a shipped game
// cannot fetch one. A code minted after this build keeps its value and gets the
// `unknown-code` guidance, so there is always something to show.
//
// The same table holds the environment presets: a game names its environment
// and integration, and the SDK derives the REST, realtime, sign-in and exchange
// URLs. An explicit `apiBaseUrl` still overrides the REST root for mirrors and
// proxies.
import { DEFAULT_ENVIRONMENT, ENVIRONMENT_PRESETS, GUIDANCE_FALLBACK, GUIDANCE_RECORDS, lookupGuidanceId, } from "./generated/guidance.js";
function preset(environment) {
    return ENVIRONMENT_PRESETS.find((candidate) => candidate.id === environment);
}
function docsOrigin(environment) {
    const configured = preset(environment);
    if (configured?.available && configured.docsOrigin)
        return configured.docsOrigin;
    return preset(DEFAULT_ENVIRONMENT)?.docsOrigin ?? "";
}
/**
 * The guidance for a code observed on `surface`: the mapping for its reason,
 * then the one for the code, then `unknown-code`. Never throws, and never
 * changes the code it was given.
 */
export function guidanceFor(surface, code, options = {}) {
    const id = lookupGuidanceId(surface, code, options.reason);
    const record = GUIDANCE_RECORDS[id] ?? GUIDANCE_RECORDS[GUIDANCE_FALLBACK];
    return {
        id: record.id,
        nextStep: record.nextStep,
        docsUrl: docsOrigin(options.environment) + record.docs,
        action: record.action,
    };
}
/** The one-line log form: `haiven[<code>]: <message> | next: <nextStep> | <docsUrl>`. */
export function describeError(code, message, guidance) {
    return `haiven[${code}]: ${message} | next: ${guidance.nextStep} | ${guidance.docsUrl}`;
}
/**
 * A configuration the SDK refused before sending a request.
 * Branch on `code`; `message` is for a human.
 */
export class HaivenConfigError extends Error {
    code;
    guidance;
    constructor(code, message, options = {}) {
        super(message);
        this.name = "HaivenConfigError";
        this.code = code;
        this.guidance = guidanceFor("sdk", code, options);
    }
}
/**
 * The public environment id, or its alias.
 * `environmentId` and `integrationId` are the same value. Either may be set.
 * When both are set they must be the same string. `integrationId` is not removed.
 */
export function environmentIdAlias(environmentId, integrationId) {
    if (environmentId !== undefined && integrationId !== undefined && environmentId !== integrationId) {
        return { id: undefined, conflict: true };
    }
    if (environmentId !== undefined)
        return { id: environmentId, conflict: false };
    if (integrationId !== undefined)
        return { id: integrationId, conflict: false };
    return { id: undefined, conflict: false };
}
/** The canonical keys a `haiven.json` config file carries, as Studio writes them. */
const CONFIG_KEYS = {
    environment: "environment",
    integration_id: "integrationId",
    redirect_uri: "redirectUri",
    app_id: "appId",
    api_base_url: "apiBaseUrl",
};
/**
 * `environment_id` is the `/v0` name of the same config value as `integration_id`.
 * A file may set either. Both, when set, must be the same string. `integration_id`
 * is not removed.
 */
const ENVIRONMENT_ID_KEY = "environment_id";
/**
 * Reads a `haiven.json` config file (the canonical snake_case keys Studio's
 * config download carries) into a {@link HaivenConfig}. It checks only the
 * file's shape; pass the result to `HaivenClient` or {@link resolveConfig}
 * to validate it. Keys it does not know are ignored, so a newer file still
 * loads. `environment_id` is the same value as `integration_id`; either key
 * supplies it, and both must match when set. Throws `SyntaxError` on malformed
 * JSON and `TypeError` on a key that is not a string or on two id keys that differ.
 */
export function parseHaivenConfig(text) {
    const value = JSON.parse(text);
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        throw new TypeError("haiven.json must hold a JSON object.");
    }
    const source = value;
    const config = {};
    for (const [key, field] of Object.entries(CONFIG_KEYS)) {
        const entry = readConfigString(source, key);
        if (entry === undefined)
            continue;
        config[field] = entry;
    }
    const environmentId = readConfigString(source, ENVIRONMENT_ID_KEY);
    const sawIntegrationId = readConfigString(source, "integration_id") !== undefined;
    if (sawIntegrationId && environmentId !== undefined && config.integrationId !== environmentId) {
        throw new TypeError("haiven.json: environment_id and integration_id must match.");
    }
    const parsed = { ...config, integrationId: sawIntegrationId ? (config.integrationId ?? "") : (environmentId ?? "") };
    // Keep the alias live on a parsed config. Only the legacy key is enumerable,
    // so spreading the config and overriding integrationId still works.
    Object.defineProperty(parsed, "environmentId", {
        get: () => parsed.integrationId,
        set: (id) => {
            parsed.integrationId = id ?? "";
        },
        configurable: true,
    });
    return parsed;
}
function readConfigString(source, key) {
    if (!Object.prototype.hasOwnProperty.call(source, key))
        return undefined;
    const entry = source[key];
    if (entry === undefined || entry === null)
        return undefined;
    if (typeof entry !== "string")
        throw new TypeError(`haiven.json: ${key} must be a string.`);
    return entry;
}
const API_VERSION = "/v0";
function parseUrl(value) {
    try {
        return new URL(value);
    }
    catch {
        return null;
    }
}
/** URLs derived from an `apiBaseUrl` override the way the presets derive them from an origin. */
function overrideUrls(apiBaseUrl, environment) {
    let url;
    try {
        url = new URL(apiBaseUrl);
    }
    catch {
        throw new HaivenConfigError("config_invalid_base_url", "apiBaseUrl must be an absolute URL.", { environment });
    }
    const rest = apiBaseUrl.replace(/\/+$/, "");
    if (url.protocol !== "https:" || url.search || url.hash || !rest.endsWith(API_VERSION)) {
        throw new HaivenConfigError("config_invalid_base_url", "apiBaseUrl must be an https URL ending in /v0, with no query or fragment.", { environment });
    }
    const origin = rest.slice(0, -API_VERSION.length);
    return {
        rest,
        realtime: `wss://${origin.slice("https://".length)}${API_VERSION}/ws`,
        signIn: `${origin}/connect/game`,
        exchange: `${rest}/auth/handoff/exchange`,
    };
}
/**
 * Validates a configuration and derives its URLs, with no network call.
 * Throws {@link HaivenConfigError} with an SDK code for each problem.
 */
export function resolveConfig(config) {
    const environment = config.environment ?? DEFAULT_ENVIRONMENT;
    const selected = preset(environment);
    if (!selected) {
        throw new HaivenConfigError("config_environment_unknown", `The config value "${environment}" is not one this SDK accepts. Download the config again from Studio at https://haiven.gg and do not change it.`);
    }
    if (!selected.available) {
        throw new HaivenConfigError("environment_not_available", "This Haiven site is not available to games yet. Use the config from Studio at https://haiven.gg.");
    }
    const id = environmentIdAlias(config.environmentId, config.integrationId);
    if (id.conflict) {
        throw new HaivenConfigError("config_missing_integration_id", "environmentId and integrationId must match.", { environment });
    }
    if (typeof id.id !== "string" || !id.id.trim()) {
        throw new HaivenConfigError("config_missing_integration_id", "environmentId or integrationId is required.", { environment });
    }
    // The handoff validates the rest of the redirect's shape when it is created.
    const redirect = config.redirectUri === undefined ? null : parseUrl(config.redirectUri);
    if (redirect) {
        if (redirect.protocol === "http:" && redirect.hostname === "localhost") {
            throw new HaivenConfigError("redirect_uri_localhost", "redirectUri must use the literal loopback address 127.0.0.1, not localhost.", { environment });
        }
    }
    const urls = config.apiBaseUrl === undefined
        ? { rest: selected.rest, realtime: selected.realtime, signIn: selected.signIn, exchange: selected.exchange }
        : overrideUrls(config.apiBaseUrl, environment);
    const resolved = {
        environment,
        integrationId: id.id,
        ...(config.redirectUri === undefined ? {} : { redirectUri: config.redirectUri }),
        ...(config.appId === undefined ? {} : { appId: config.appId }),
        ...urls,
    };
    // Keep the original enumerable fields for callers that spread a resolved
    // config and override integrationId. The alias still reads the current id.
    Object.defineProperty(resolved, "environmentId", {
        get: () => resolved.integrationId,
        configurable: true,
    });
    return resolved;
}
