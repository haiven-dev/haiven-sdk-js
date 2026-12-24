// Error guidance and environment presets in the TypeScript binding. The client
// corpus (`client-conformance.test.js`) proves the SDK-GUIDE requirements; these
// cover the API around them: the lookup order, the docs host per environment,
// and what the handoff errors carry.
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { HaivenClient, HaivenConfigError, HaivenTransportError, HandoffError, RestError, classifyRewardError, describeError, guidanceFor, parseHaivenConfig, resolveConfig, } from "../src/client.js";
import { parseCredential } from "../src/handoff/credential.js";
import { OpenCodec } from "../src/wire/code.js";
const base = {
    tokens: { read: () => null, write: () => { } },
    vocabulary: [],
    fetch: async () => assert.fail("construction made a request"),
    connect: () => assert.fail("construction opened a socket"),
};
/** A handoff host that is never asked for more than a callback check needs. */
const host = {
    profile: "node",
    transactions: { put: () => { }, take: () => null, remove: () => { } },
    randomBytes: (size) => new Uint8Array(size),
    sha256: (value) => value,
};
const STAGING_DOCS = /^https:\/\/docs\.haiven\.gg\//;
describe("guidanceFor", () => {
    it("prefers the mapping for the reason, then the code, then unknown-code", () => {
        const general = guidanceFor("rest", "unauthorized");
        assert.equal(general.id, "credential.refused");
        assert.equal(guidanceFor("rest", "unauthorized", { reason: "not_a_listed_reason" }).id, general.id);
        assert.equal(guidanceFor("rest", "minted_after_this_build").id, "unknown-code");
        assert.equal(guidanceFor("ws-close", "1008:unauthorized").id, "credential.refused");
        assert.equal(guidanceFor("http-status", "503").id, "server.unavailable");
    });
    it("points the docs URL at the configured environment's docs", () => {
        assert.match(guidanceFor("rest", "unauthorized", { environment: "staging" }).docsUrl, /^https:\/\/docs\.haiven\.gg\//);
        assert.match(guidanceFor("rest", "unauthorized", { environment: "sandbox" }).docsUrl, /^https:\/\/docs\.sbx\.haiven\.gg\//);
        // An environment with no docs, or none, falls back to the default's.
        assert.match(guidanceFor("rest", "unauthorized", { environment: "production" }).docsUrl, /^https:\/\/docs\.sbx\.haiven\.gg\//);
    });
    it("formats the one-line log form", () => {
        const guidance = guidanceFor("sdk", "state_mismatch");
        assert.equal(describeError("state_mismatch", "bad state", guidance), `haiven[state_mismatch]: bad state | next: ${guidance.nextStep} | ${guidance.docsUrl}`);
    });
});
describe("resolveConfig", () => {
    it("accepts environmentId and keeps integrationId as the same value", () => {
        const config = resolveConfig({ environmentId: "int-1" });
        assert.equal(config.environmentId, "int-1");
        assert.equal(config.integrationId, "int-1");
        const record = config;
        assert.equal(record.integrationId, "int-1");
        const { environment: _, ...rest } = config;
        const withoutEnvironment = rest;
        assert.equal(withoutEnvironment.integrationId.trim(), "int-1");
        const knownKeysOnly = true;
        assert.equal(knownKeysOnly, true);
        const copy = { ...config };
        // @ts-expect-error A spread omits the non-enumerable alias, so it is not a known string.
        const omittedAlias = copy.environmentId;
        assert.equal(omittedAlias, undefined);
        assert.equal(copy.integrationId, "int-1");
        const overridden = resolveConfig({ ...config, integrationId: "override" });
        assert.equal(overridden.environmentId, "override");
        assert.equal(overridden.integrationId, "override");
        assert.throws(() => resolveConfig({ environmentId: "a", integrationId: "b" }), (error) => error instanceof HaivenConfigError &&
            error.code === "config_missing_integration_id" &&
            /must match/.test(error.message));
    });
    it("requires an id in typed config and direct handoff inputs", () => {
        assert.throws(
        // @ts-expect-error Direct configuration requires either id, even though untyped input is still validated.
        () => resolveConfig({ environment: "sandbox" }), (error) => error instanceof HaivenConfigError && error.code === "config_missing_integration_id");
        const common = { entryUrl: "https://haiven.gg/connect/game", redirectUrl: "mygame://callback", host };
        const newHandoff = { ...common, environmentId: "env-1" };
        assert.equal(newHandoff.environmentId, "env-1");
        // @ts-expect-error Direct handoff options require either id.
        const missing = common;
        assert.equal(missing, common);
    });
    it("derives every URL from the environment preset", () => {
        const config = resolveConfig({ environment: "staging", integrationId: "int-1" });
        assert.deepEqual([config.rest, config.realtime, config.signIn, config.exchange], ["https://haiven.gg/v0", "wss://haiven.gg/v0/ws", "https://haiven.gg/connect/game", "https://haiven.gg/v0/auth/handoff/exchange"]);
    });
    it("defaults to the manifest's default environment", () => {
        assert.equal(resolveConfig({ integrationId: "int-1" }).environment, "sandbox");
    });
    it("refuses production with guidance toward the available environments", () => {
        assert.throws(() => resolveConfig({ environment: "production", integrationId: "int-1" }), (error) => error instanceof HaivenConfigError &&
            error.code === "environment_not_available" &&
            error.guidance.id === "config.environment-not-available" &&
            error.message === "This Haiven site is not available to games yet. Use the config from Studio at https://haiven.gg.");
    });
    it("accepts the literal loopback redirect and refuses localhost", () => {
        assert.equal(resolveConfig({ integrationId: "int-1", redirectUri: "http://127.0.0.1:47615/haiven/callback" }).redirectUri, "http://127.0.0.1:47615/haiven/callback");
        assert.throws(() => resolveConfig({ integrationId: "int-1", redirectUri: "http://localhost:47615/haiven/callback" }), (error) => error instanceof HaivenConfigError && error.code === "redirect_uri_localhost");
    });
    it("refuses an override that does not end in /v0", () => {
        assert.throws(() => resolveConfig({ integrationId: "int-1", apiBaseUrl: "https://mirror.invalid/api" }), (error) => error instanceof HaivenConfigError && error.code === "config_invalid_base_url");
    });
});
describe("HaivenClient configuration", () => {
    it("opens the configured realtime URL with the public integration ID", () => {
        let opened;
        const config = parseHaivenConfig(JSON.stringify({ environment_id: "int+1", api_base_url: "https://mirror.invalid:8443/v0" }));
        const client = new HaivenClient({
            ...base,
            ...config,
            connect: (url) => {
                opened = url;
                return { send: () => { }, close: () => { }, onmessage: null, onclose: null, onerror: null, onopen: null };
            },
        });
        client.connect();
        assert.equal(opened, "wss://mirror.invalid:8443/v0/ws?integration_id=int%2B1");
    });
    it("keeps the explicit baseUrl and socketUrl path unchanged", () => {
        const client = new HaivenClient({ ...base, baseUrl: "https://example.invalid/v0", socketUrl: "wss://example.invalid/v0/ws" });
        assert.equal(client.config, null);
        assert.equal(client.rest.url("/users/me"), "https://example.invalid/v0/users/me");
    });
    it("refuses half an explicit URL pair at construction", () => {
        for (const half of [{ baseUrl: "https://example.invalid/v0" }, { socketUrl: "wss://example.invalid/v0/ws" }]) {
            assert.throws(
            // Cast: the option types already refuse half a pair.
            () => new HaivenClient({ ...base, ...half }), (error) => error instanceof HaivenConfigError &&
                error.code === "config_missing_integration_id" &&
                error.guidance.id === "config.integration-id-missing");
        }
        // @ts-expect-error a baseUrl without a socketUrl does not type-check
        const typed = { ...base, baseUrl: "https://example.invalid/v0" };
        assert.ok(typed);
    });
    it("lets socketUrl override the preset's realtime URL", () => {
        let opened;
        const client = new HaivenClient({
            ...base,
            environment: "sandbox",
            integrationId: "int-1",
            socketUrl: "wss://socket.invalid/v0/ws",
            connect: (url) => {
                opened = url;
                return { send: () => { }, close: () => { }, onmessage: null, onclose: null, onerror: null, onopen: null };
            },
        });
        client.connect();
        assert.equal(opened, "wss://socket.invalid/v0/ws");
    });
    it("derives the REST root from the environment", () => {
        const client = new HaivenClient({ ...base, environment: "sandbox", integrationId: "int-1" });
        assert.equal(client.rest.url("/users/me"), "https://sbx.haiven.gg/v0/users/me");
    });
    it("fills the handoff from the configuration", () => {
        const client = new HaivenClient({
            ...base,
            environment: "sandbox",
            integrationId: "int-1",
            redirectUri: "http://127.0.0.1:47615/haiven/callback",
        });
        assert.doesNotThrow(() => client.createHandoff({ host }));
    });
});
describe("a request that never reaches Haiven", () => {
    const unreachable = new TypeError("fetch failed");
    const client = new HaivenClient({
        ...base,
        environment: "staging",
        integrationId: "int-1",
        fetch: async () => {
            throw unreachable;
        },
    });
    it("fails with transport_unreachable and its guidance, keeping the rejection as cause", async () => {
        await assert.rejects(client.rest.request("/users/me"), (error) => error instanceof HaivenTransportError &&
            !(error instanceof RestError) &&
            error.code === "transport_unreachable" &&
            error.guidance.id === "network.unreachable" &&
            error.guidance.action === "retry" &&
            STAGING_DOCS.test(error.guidance.docsUrl) &&
            error.cause === unreachable);
    });
    it("stays a retryable reward failure, as the raw rejection was", async () => {
        const error = await client.rest.request("/users/me").catch((caught) => caught);
        assert.equal(classifyRewardError(error).retryable, true);
    });
});
describe("errors carry guidance", () => {
    it("a REST error keeps its code and reason beside the guidance", () => {
        const codes = new OpenCodec(["invalid_handoff_request"]);
        const error = new RestError(400, codes.parse("invalid_handoff_request"), "refused", { reason: "redirect_not_allowed" });
        assert.equal(error.code?.value, "invalid_handoff_request");
        assert.equal(error.reason, "redirect_not_allowed");
        assert.equal(error.guidance.id, guidanceFor("rest", "invalid_handoff_request", { reason: "redirect_not_allowed" }).id);
    });
    it("a REST error without a body is guided by its status", () => {
        assert.equal(new RestError(503, null, "").guidance.id, "server.unavailable");
    });
    it("a handoff error carries its SDK code", () => {
        assert.throws(() => parseCredential({ access_token: "", token_type: "Bearer", expires_in: null }, 0), (error) => error instanceof HandoffError && error.code === "invalid_credential" && error.guidance.id === "sign-in.credential-invalid");
    });
    it("a callback for another redirect is a state mismatch", async () => {
        const client = new HaivenClient({
            ...base,
            environment: "sandbox",
            integrationId: "int-1",
            redirectUri: "http://127.0.0.1:47615/haiven/callback",
        });
        await assert.rejects(client.createHandoff({ host }).complete("http://127.0.0.1:47615/other?state=s&code=x"), (error) => error instanceof HandoffError && error.code === "state_mismatch" && error.guidance.id === "sign-in.state-mismatch");
    });
    it("a handoff error links the configured environment's docs", async () => {
        const client = new HaivenClient({
            ...base,
            environment: "staging",
            integrationId: "int-1",
            redirectUri: "http://127.0.0.1:47615/haiven/callback",
        });
        await assert.rejects(client.createHandoff({ host }).complete("http://127.0.0.1:47615/haiven/callback?state=unknown&code=x"), (error) => error instanceof HandoffError && error.code === "state_mismatch" && STAGING_DOCS.test(error.guidance.docsUrl));
        const unredirected = new HaivenClient({ ...base, environment: "staging", integrationId: "int-1" });
        assert.throws(() => unredirected.createHandoff({ host }), (error) => error instanceof HandoffError && STAGING_DOCS.test(error.guidance.docsUrl));
        assert.throws(() => parseCredential(null, 0, "staging"), (error) => error instanceof HandoffError && STAGING_DOCS.test(error.guidance.docsUrl));
    });
    it("a handoff error without a code gets the unknown-code guidance", () => {
        const error = new HandoffError("internal");
        assert.equal(error.code, null);
        assert.equal(error.guidance.id, "unknown-code");
    });
});
describe("parseHaivenConfig", () => {
    it("reads the canonical keys of a haiven.json file", () => {
        const config = parseHaivenConfig(JSON.stringify({
            environment: "sandbox",
            integration_id: "int-1",
            redirect_uri: "http://127.0.0.1:47615/haiven/callback",
            added_later: true,
        }));
        assert.deepEqual(config, {
            environment: "sandbox",
            integrationId: "int-1",
            redirectUri: "http://127.0.0.1:47615/haiven/callback",
        });
        const client = new HaivenClient({ ...base, ...config });
        assert.equal(client.config?.signIn, "https://sbx.haiven.gg/connect/game");
    });
    it("leaves validation to construction", () => {
        const config = parseHaivenConfig(JSON.stringify({ environment: "sandbox" }));
        assert.throws(() => new HaivenClient({ ...base, ...config }), (error) => error instanceof HaivenConfigError && error.code === "config_missing_integration_id");
    });
    it("refuses a file that is not an object of strings", () => {
        assert.throws(() => parseHaivenConfig("[]"), TypeError);
        assert.throws(() => parseHaivenConfig(JSON.stringify({ integration_id: 7 })), TypeError);
        assert.throws(() => parseHaivenConfig("{"), SyntaxError);
    });
    it("keeps existing parsed config overrides working", () => {
        const parsed = parseHaivenConfig(JSON.stringify({ integration_id: "original" }));
        const legacyId = parsed.integrationId;
        assert.equal(legacyId, "original");
        const legacyHandoff = {
            entryUrl: "https://haiven.gg/connect/game",
            redirectUrl: "mygame://callback",
            integrationId: legacyId,
            host,
        };
        const handoffId = legacyHandoff.integrationId;
        assert.equal(handoffId, legacyId);
        assert.equal(resolveConfig({ ...parsed, integrationId: "override" }).integrationId, "override");
        parsed.integrationId = "changed";
        assert.equal(parsed.environmentId, "changed");
        parsed.environmentId = "new-name";
        assert.equal(parsed.integrationId, "new-name");
    });
    it("reads environment_id as the same value and keeps integration_id", () => {
        const aliased = parseHaivenConfig(JSON.stringify({ environment_id: "int-1" }));
        assert.equal(aliased.environmentId, "int-1");
        assert.equal(aliased.integrationId, "int-1");
        assert.equal(parseHaivenConfig(JSON.stringify({ integration_id: "int-1", environment_id: "int-1" })).integrationId, "int-1");
        assert.throws(() => parseHaivenConfig(JSON.stringify({ integration_id: "a", environment_id: "b" })), (error) => error instanceof TypeError && /must match/.test(error.message));
    });
});
