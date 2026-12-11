// Runner #1 of the client corpus: the TypeScript session against a scripted server.
//
// `gaming/v0` proves the server through a raw transcript. `gaming-client/v0`
// proves this binding: a scenario scripts exactly the frames the server sends,
// and asserts what the session wrote and what it handed to its caller. The
// socket is the injected `SocketLike`, driven synchronously, so a scenario is a
// deterministic sequence with no timing in it. The same file is executed by the
// dotnet, C++ and GDScript runners against their own session cores.
//
// A `rest` step goes through the assembled client: `HaivenClient.rest` over a
// scripted fetch, with a game-login handoff installed exactly as a game installs
// it, so a 401 reaches the REST boundary that ends the game credential
// (SDK-CREDENTIAL-6). What that boundary does to the token store, and every
// `credential-action` the session raises, is what the runner reports to
// `expectCredential`.
//
// A `configure` step constructs the client from a game's configuration, and an
// `expect_guidance` step reads the guidance on the latest error the binding
// handed over for a surface and code: a `RestError`, a delivered frame, the
// session's close, or the SDK's own error (the `HaivenConfigError` construction
// threw, or the `HaivenTransportError` of a request that never reached Haiven).
// Both codecs know the emitted vocabularies, so `recognised` separates a
// registered code from one minted after this build.
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { HaivenClient, HaivenConfigError, HaivenTransportError, RestError, nodeHandoffHost, } from "../src/client.js";
import { GUIDANCE_RECORDS } from "../src/generated/guidance.js";
import { ERROR_CODE, WS_ERROR_CODE } from "../src/vocabulary.js";
import { Session } from "../src/ws/session.js";
const SUITE = new URL("../conformance/gaming-client/v0/generated/suite.json", import.meta.url).pathname;
/** The names this runner answers to in a scenario's `waivers`. */
const RUNNER = "node";
const PROFILE = "gaming/node";
const suite = JSON.parse(readFileSync(SUITE, "utf8"));
/** The transport a scenario drives: a socket whose far end is the script. */
class ScriptedSocket {
    sent = [];
    onmessage = null;
    onclose = null;
    onerror = null;
    onopen = null;
    send(data) {
        this.sent.push(JSON.parse(data));
    }
    close() { }
}
/** The corpus name of a credential action. */
const ACTION_NAMES = {
    clear: "clear",
    retry_fresh_socket: "retryFreshSocket",
};
/** Replaces every `{"ref": alias}` with the request id bound to that alias. */
function resolve(value, bound) {
    if (Array.isArray(value))
        return value.map((item) => resolve(item, bound));
    if (value !== null && typeof value === "object") {
        const keys = Object.keys(value);
        if (keys.length === 1 && keys[0] === "ref" && typeof value.ref === "string") {
            const id = bound.get(value.ref);
            assert.ok(id !== undefined, `nothing is bound to ${value.ref}`);
            return id;
        }
        return Object.fromEntries(keys.map((key) => [key, resolve(value[key], bound)]));
    }
    return value;
}
/**
 * The credentials a scenario names, by the token the runner gives the SDK: the
 * one its first socket starts with, and the one a new handoff returns.
 */
const CREDENTIALS = {
    original: "scripted-token",
    handedOff: "handed-off-token",
};
/** A credential owner that records what the SDK asks of it, in order. */
function recordingTokens(initial, asked) {
    let token = initial;
    return {
        read: () => token,
        write: (next) => {
            if (next === null && token !== null)
                asked.push("clear");
            token = next;
        },
    };
}
/**
 * A fetch that answers every request with the scripted status, and the error
 * envelope (with its reason) when a code is given, or rejects as an
 * unreachable host does.
 */
function scriptedFetch(answer, bearers) {
    return async (_url, init) => {
        bearers.push(init.headers.Authorization);
        if (answer.unreachable)
            throw new TypeError("fetch failed");
        const envelope = { code: answer.code, message: "scripted", ...(answer.reason === undefined ? {} : { reason: answer.reason }) };
        const body = answer.code === undefined ? "" : JSON.stringify(envelope);
        return {
            status: answer.status,
            headers: { get: (name) => (body && name.toLowerCase() === "content-type" ? "application/json" : null) },
            text: async () => body,
        };
    };
}
function restClient(tokens, answer, bearers) {
    const client = new HaivenClient({
        baseUrl: "https://scripted.invalid/v0",
        socketUrl: "wss://scripted.invalid/v0/ws",
        tokens,
        vocabulary: Object.values(ERROR_CODE),
        fetch: scriptedFetch(answer, bearers),
        connect: () => new ScriptedSocket(),
    });
    client.createHandoff({
        entryUrl: "https://scripted.invalid/connect/game",
        integrationId: "client-conformance",
        redirectUrl: "haiven-conformance://auth/callback",
        host: nodeHandoffHost({ openUrl: () => { } }),
    });
    return client;
}
async function run(scenario) {
    const delivered = [];
    // What the SDK asked of the credential owner, in order, and how many a step expected.
    const asked = [];
    let answered = 0;
    const tokens = recordingTokens(CREDENTIALS.original, asked);
    const answer = { status: 0 };
    // The latest error handed over per surface, for `expect_guidance`.
    const latest = { rest: null, sdk: null };
    const bearers = [];
    const client = restClient(tokens, answer, bearers);
    let counter = 0;
    let socket;
    let session;
    const connect = () => {
        socket = new ScriptedSocket();
        session = new Session({
            socket,
            token: () => tokens.read() ?? "",
            vocabulary: Object.values(WS_ERROR_CODE),
            requestId: () => `rq-${++counter}`,
            retainEvents: false,
            onEvent: (event) => {
                if (event.kind === "frame")
                    delivered.push(event.frame);
                if (event.kind === "credential-action")
                    asked.push(ACTION_NAMES[event.action]);
            },
        });
    };
    connect();
    const bound = new Map();
    let read = 0;
    let seen = 0;
    for (const [index, step] of scenario.steps.entries()) {
        const at = `step ${index + 1} (${step.do})`;
        switch (step.do) {
            case "open":
                socket.onopen?.();
                break;
            case "call":
                session.send(step.type, step.payload);
                break;
            case "serve":
                socket.onmessage?.({ data: JSON.stringify(resolve(step.frame, bound)) });
                break;
            case "expectSent": {
                const frame = socket.sent[read++];
                assert.ok(frame !== undefined, `${at}: expected a ${step.type} and nothing was written`);
                assert.equal(frame.type, step.type, `${at}: wrote the wrong type`);
                const requestId = frame.requestId;
                if (step.bind !== undefined)
                    bound.set(step.bind, requestId);
                if (step.same !== undefined)
                    assert.equal(requestId, bound.get(step.same), `${at}: not ${step.same}`);
                if (step.credential !== undefined) {
                    const expected = CREDENTIALS[step.credential];
                    assert.ok(expected !== undefined, `${at}: unknown credential ${step.credential}`);
                    const payload = frame.payload;
                    assert.equal(payload?.token, expected, `${at}: did not offer the ${step.credential} credential`);
                }
                break;
            }
            case "expectQuiet":
                assert.deepEqual(socket.sent.slice(read), [], `${at}: wrote more than the scenario expects`);
                break;
            case "expectState":
                assert.equal(session.state, step.state, `${at}: wrong state`);
                break;
            case "expectDelivered": {
                const offset = delivered.slice(seen).findIndex((frame) => frame.type === step.type);
                assert.ok(offset >= 0, `${at}: no ${step.type} was handed to the caller`);
                const frame = delivered[seen + offset];
                seen += offset + 1;
                if (step.error !== undefined)
                    assert.equal(frame.error?.value, step.error, `${at}: error code`);
                break;
            }
            case "close":
                socket.onclose?.({ code: step.code, reason: step.reason });
                break;
            case "reconnect":
                switch (step.credential) {
                    case "kept":
                        break;
                    case "handedOff":
                        // A new handoff writes its credential; only a cleared one is an ask.
                        tokens.write(CREDENTIALS.handedOff);
                        break;
                    default:
                        assert.fail(`${at}: unknown credential ${step.credential}`);
                }
                session.close();
                connect();
                read = 0;
                break;
            case "rest": {
                const status = step.status;
                const bearer = `Bearer ${tokens.read()}`;
                answer.status = status;
                answer.code = step.code;
                answer.reason = step.reason;
                answer.unreachable = step.unreachable === true;
                try {
                    await client.rest.request("/users/me");
                    assert.ok(!answer.unreachable, `${at}: an unreachable request did not fail`);
                    assert.ok(status < 400, `${at}: a ${status} did not fail the request`);
                }
                catch (error) {
                    if (answer.unreachable) {
                        if (!(error instanceof HaivenTransportError))
                            throw error;
                        latest.sdk = error;
                    }
                    else {
                        if (!(error instanceof RestError))
                            throw error;
                        assert.equal(error.status, status, `${at}: failed with another status`);
                        latest.rest = error;
                    }
                }
                assert.equal(bearers.at(-1), bearer, `${at}: the request was not made with the credential`);
                break;
            }
            case "expectCredential":
                if (step.action === "retain") {
                    assert.deepEqual(asked.slice(answered), [], `${at}: asked more of the credential owner`);
                }
                else {
                    assert.ok(answered < asked.length, `${at}: asked nothing`);
                    assert.equal(asked[answered++], step.action, `${at}: asked something else`);
                }
                break;
            case "configure": {
                const config = step.config ?? {};
                const requests = [];
                let configured = null;
                try {
                    configured = new HaivenClient({
                        environment: config.environment,
                        integrationId: config.integration_id,
                        redirectUri: config.redirect_uri,
                        apiBaseUrl: config.api_base_url,
                        tokens: recordingTokens(CREDENTIALS.original, []),
                        vocabulary: [],
                        fetch: scriptedFetch({ status: 200 }, requests),
                        connect: () => new ScriptedSocket(),
                    });
                }
                catch (error) {
                    if (!(error instanceof HaivenConfigError))
                        throw error;
                    latest.sdk = error;
                }
                assert.deepEqual(requests, [], `${at}: construction made a network request`);
                if (step.error !== undefined) {
                    assert.equal(configured, null, `${at}: construction did not fail`);
                    assert.equal(latest.sdk?.code, step.error, `${at}: failed with another code`);
                    break;
                }
                assert.ok(configured?.config, `${at}: construction failed with ${latest.sdk?.code}`);
                if (step.urls !== undefined) {
                    const { rest, realtime, signIn, exchange } = configured.config;
                    assert.deepEqual({ rest, realtime, sign_in: signIn, exchange }, step.urls, `${at}: derived URLs`);
                }
                break;
            }
            case "expect_guidance": {
                const code = step.code;
                let guidance;
                // Whether the code reports itself recognised, on the surfaces whose codes are open values.
                let recognised;
                switch (step.surface) {
                    case "rest":
                        assert.equal(latest.rest?.code?.value, code, `${at}: no REST error with that code`);
                        guidance = latest.rest?.guidance;
                        recognised = latest.rest?.code?.recognised;
                        break;
                    case "http-status":
                        assert.ok(latest.rest && latest.rest.code === null, `${at}: no REST error without a body`);
                        assert.equal(String(latest.rest.status), code, `${at}: no REST error with that status`);
                        guidance = latest.rest.guidance;
                        break;
                    case "ws": {
                        const frame = delivered.findLast((candidate) => candidate.error?.value === code);
                        assert.ok(frame, `${at}: no frame with that error was handed to the caller`);
                        guidance = frame.guidance;
                        recognised = frame.error?.recognised;
                        break;
                    }
                    case "ws-close": {
                        const close = session.lastClose;
                        assert.equal(close && `${close.code}:${close.reason}`, code, `${at}: the session did not close so`);
                        guidance = close?.guidance;
                        break;
                    }
                    case "sdk":
                        assert.equal(latest.sdk?.code, code, `${at}: no SDK error with that code`);
                        guidance = latest.sdk?.guidance;
                        break;
                    default:
                        assert.fail(`${at}: unknown surface ${step.surface}`);
                }
                if (step.recognised !== undefined) {
                    assert.ok(recognised !== undefined, `${at}: a ${step.surface} code reports no recognition`);
                    assert.equal(recognised, step.recognised, `${at}: recognised`);
                }
                assert.ok(guidance, `${at}: the error carries no guidance`);
                assert.equal(guidance.id, step.id, `${at}: guidance id`);
                if (step.action !== undefined)
                    assert.equal(guidance.action, step.action, `${at}: guidance action`);
                assert.ok(guidance.nextStep.trim().length > 0, `${at}: empty next step`);
                const docs = new URL(guidance.docsUrl);
                assert.equal(docs.protocol, "https:", `${at}: docs URL is not https`);
                const record = GUIDANCE_RECORDS[guidance.id];
                assert.ok(record, `${at}: guidance ${guidance.id} is not in the registry`);
                assert.ok(guidance.docsUrl.endsWith(record.docs), `${at}: docs URL does not end in ${record.docs}`);
                for (const credential of Object.values(CREDENTIALS)) {
                    assert.ok(!guidance.nextStep.includes(credential), `${at}: next step carries a credential`);
                    assert.ok(!guidance.docsUrl.includes(credential), `${at}: docs URL carries a credential`);
                }
                break;
            }
            default:
                assert.fail(`${at}: unknown step`);
        }
    }
}
describe("the client conformance corpus, run by node", () => {
    const claimed = [RUNNER, PROFILE, suite.lifecycle];
    it("has scenarios to run", () => {
        assert.ok(suite.scenarios.length > 0);
    });
    for (const scenario of suite.scenarios) {
        const waiver = claimed.find((name) => name in scenario.waivers);
        it(`${scenario.id}: ${scenario.title}`, { skip: waiver && scenario.waivers[waiver] }, async () => run(scenario));
    }
});
