// `Session.request`: a realtime request awaited the way a REST call is.
//
// A scripted socket stands in for the server so each test names exactly the
// frames it delivers; `FakeServerSocket` covers the routed `ping` path.
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { FakeServerSocket } from "../src/ws/fake-server.js";
import { Session, WsRequestClosedError, WsRequestError } from "../src/ws/session.js";
class ScriptedSocket {
    onmessage = null;
    onclose = null;
    onerror = null;
    onopen = null;
    sent = [];
    send(data) {
        this.sent.push(JSON.parse(data));
    }
    close(code = 1000, reason = "") {
        this.onclose?.({ code, reason });
    }
    serve(frame) {
        this.onmessage?.({ data: JSON.stringify(frame) });
    }
    last(type) {
        const frame = [...this.sent].reverse().find((f) => f.type === type);
        assert.ok(frame, `no ${type} frame was sent`);
        return frame;
    }
}
function authenticated() {
    const socket = new ScriptedSocket();
    let next = 0;
    const session = new Session({
        socket,
        token: () => "token",
        requestId: () => `rq-${++next}`,
        vocabulary: ["not_channel_member", "expired_token"],
    });
    socket.onopen?.();
    socket.serve({ type: "auth.success", requestId: "", success: true });
    assert.equal(session.state, "authenticated");
    return { socket, session };
}
const LIST = [];
describe("Session.request", () => {
    it("resolves with the payload of the reply that echoes its request id", async () => {
        const { socket, session } = authenticated();
        const reply = session.request("notifications.list");
        const sent = socket.last("notifications.list");
        assert.equal(sent.payload, undefined);
        socket.serve({ type: "notifications.list", requestId: "someone-else", success: true, payload: [{ other: true }] });
        socket.serve({ type: "notifications.list", requestId: sent.requestId, success: true, payload: LIST });
        assert.deepEqual(await reply, LIST);
    });
    it("sends the payload and resolves undefined for a reply that carries none", async () => {
        const { socket, session } = authenticated();
        const read = session.request("notifications.read", { kind: "chat" });
        const sent = socket.last("notifications.read");
        assert.deepEqual(sent.payload, { kind: "chat" });
        socket.serve({ type: "notifications.read", requestId: sent.requestId, success: true });
        assert.equal(await read, undefined);
    });
    it("answers ping with the routed pong", async () => {
        const socket = new FakeServerSocket({ tokens: [{ value: "good", userId: "u1", valid: true }] });
        const session = new Session({ socket, token: () => "good" });
        socket.open();
        assert.equal(await session.request("ping"), undefined);
    });
    it("waits for the handshake before a request made while pending goes out", async () => {
        const socket = new ScriptedSocket();
        const session = new Session({ socket, token: () => "token", requestId: () => "rq-1" });
        const reply = session.request("ping");
        assert.equal(socket.sent.length, 0, "nothing may reach the wire before auth");
        socket.onopen?.();
        socket.serve({ type: "auth.success", requestId: "", success: true });
        assert.deepEqual(socket.sent.map((f) => f.type), ["auth", "ping"]);
        socket.serve({ type: "pong", requestId: socket.last("ping").requestId, success: true });
        assert.equal(await reply, undefined);
    });
    it("rejects a refusal with its open code, its guidance, and the frame", async () => {
        const { socket, session } = authenticated();
        const send = session.request("chat.send", { channelId: "c1", content: "hi" });
        const sent = socket.last("chat.send");
        socket.serve({ type: "chat.send", requestId: sent.requestId, success: false, error: "not_channel_member" });
        await assert.rejects(send, (error) => {
            assert.ok(error instanceof WsRequestError);
            assert.equal(error.type, "chat.send");
            assert.equal(error.requestId, sent.requestId);
            assert.deepEqual(error.code, { value: "not_channel_member", recognised: true });
            assert.ok(error.guidance.nextStep.length > 0);
            assert.match(error.guidance.docsUrl, /^https:\/\//);
            assert.equal(error.frame.success, false);
            return true;
        });
    });
    it("keeps a code minted after this build, unrecognised", async () => {
        const { socket, session } = authenticated();
        const reply = session.request("notifications.list");
        socket.serve({
            type: "notifications.list",
            requestId: socket.last("notifications.list").requestId,
            success: false,
            error: "minted_later",
        });
        await assert.rejects(reply, (error) => {
            assert.ok(error instanceof WsRequestError);
            assert.deepEqual(error.code, { value: "minted_later", recognised: false });
            return true;
        });
    });
    it("follows a request the session resends after a correlated expiry", async () => {
        const { socket, session } = authenticated();
        const reply = session.request("notifications.list");
        const sent = socket.last("notifications.list");
        // The server refused it because the session had lapsed. That is not the
        // caller's refusal: the session re-authenticates and resends it.
        socket.serve({ type: "auth.expired", requestId: sent.requestId, success: false, error: "expired_token" });
        assert.equal(session.state, "expired");
        const reauth = socket.last("auth");
        socket.serve({ type: "auth.success", requestId: reauth.requestId, success: true });
        const resent = socket.sent.filter((f) => f.type === "notifications.list");
        assert.equal(resent.length, 2);
        assert.equal(resent[1]?.requestId, sent.requestId);
        socket.serve({ type: "notifications.list", requestId: sent.requestId, success: true, payload: LIST });
        assert.deepEqual(await reply, LIST);
    });
    it("rejects every unanswered request when the socket closes", async () => {
        const { socket, session } = authenticated();
        const first = session.request("notifications.list");
        const second = session.request("ping");
        socket.close(1006, "");
        for (const pending of [first, second]) {
            await assert.rejects(pending, (error) => {
                assert.ok(error instanceof WsRequestClosedError);
                assert.equal(error.close?.kind, "transport");
                assert.equal(error.close?.code, 1006);
                return true;
            });
        }
    });
    it("rejects when the caller closes the session, and at once on a closed one", async () => {
        const { session } = authenticated();
        const pending = session.request("ping");
        session.close();
        await assert.rejects(pending, WsRequestClosedError);
        await assert.rejects(session.request("ping"), (error) => {
            assert.ok(error instanceof WsRequestClosedError);
            assert.equal(error.close?.kind, "transport");
            return true;
        });
        assert.throws(() => session.send("ping"), /session is closed/);
    });
    it("settles with the reply even when a sink closes the session on that reply", async () => {
        const socket = new ScriptedSocket();
        let next = 0;
        let session;
        const sinkSaw = [];
        session = new Session({
            socket,
            token: () => "token",
            requestId: () => `rq-${++next}`,
            vocabulary: ["not_channel_member"],
            onEvent: (event) => {
                if (event.kind !== "frame" || event.frame.success === undefined || event.frame.type.startsWith("auth"))
                    return;
                sinkSaw.push(event.frame.type);
                session?.close();
            },
        });
        socket.onopen?.();
        socket.serve({ type: "auth.success", requestId: "", success: true });
        const listed = session.request("notifications.list");
        socket.serve({ type: "notifications.list", requestId: socket.last("notifications.list").requestId, success: true, payload: LIST });
        assert.deepEqual(await listed, LIST);
        assert.equal(session.state, "closed");
        assert.deepEqual(sinkSaw, ["notifications.list"]);
        const socket2 = new ScriptedSocket();
        let refusedSession;
        refusedSession = new Session({
            socket: socket2,
            token: () => "token",
            requestId: () => "rq-x",
            vocabulary: ["not_channel_member"],
            onEvent: (event) => {
                if (event.kind === "frame" && event.frame.type === "chat.send")
                    refusedSession?.close();
            },
        });
        socket2.onopen?.();
        socket2.serve({ type: "auth.success", requestId: "", success: true });
        const sent = refusedSession.request("chat.send", { channelId: "c1", content: "hi" });
        socket2.serve({ type: "chat.send", requestId: "rq-x", success: false, error: "not_channel_member" });
        await assert.rejects(sent, (error) => error instanceof WsRequestError && error.code?.value === "not_channel_member");
    });
    it("stops waiting when its signal aborts, and ignores the late reply", async () => {
        const { socket, session } = authenticated();
        const controller = new AbortController();
        const reply = session.request("notifications.list", undefined, { signal: controller.signal });
        const sent = socket.last("notifications.list");
        controller.abort(new Error("gave up"));
        await assert.rejects(reply, /gave up/);
        socket.serve({ type: "notifications.list", requestId: sent.requestId, success: true, payload: LIST });
        session.close();
    });
    it("offers only the requests the server answers on success, with the payload each requires", async () => {
        const { session } = authenticated();
        const refusedOnly = () => {
            // @ts-expect-error chat.typing is answered only when refused: send it with Session.send.
            return session.request("chat.typing", { channelId: "c1", userId: "u1", isTyping: true });
        };
        // @ts-expect-error chat.send carries a payload.
        const missingPayload = () => session.request("chat.send");
        assert.equal(typeof refusedOnly, "function");
        assert.equal(typeof missingPayload, "function");
        session.close();
    });
    it("drops a queued frame whose wait was aborted before the handshake", async () => {
        const socket = new ScriptedSocket();
        let next = 0;
        const session = new Session({ socket, token: () => "token", requestId: () => `rq-${++next}` });
        const controller = new AbortController();
        const reply = session.request("notifications.list", undefined, { signal: controller.signal });
        const kept = session.request("ping");
        controller.abort(new Error("gave up"));
        await assert.rejects(reply, /gave up/);
        socket.onopen?.();
        socket.serve({ type: "auth.success", requestId: "", success: true });
        assert.deepEqual(socket.sent.map((f) => f.type), ["auth", "ping"], "the aborted request is never sent");
        socket.serve({ type: "pong", requestId: socket.last("ping").requestId, success: true });
        assert.equal(await kept, undefined);
    });
    it("drops a refused frame awaiting its resend when its wait is aborted", async () => {
        const { socket, session } = authenticated();
        const controller = new AbortController();
        const reply = session.request("notifications.list", undefined, { signal: controller.signal });
        const sent = socket.last("notifications.list");
        socket.serve({ type: "auth.expired", requestId: sent.requestId, success: false, error: "expired_token" });
        controller.abort(new Error("gave up"));
        await assert.rejects(reply, /gave up/);
        socket.serve({ type: "auth.success", requestId: socket.last("auth").requestId, success: true });
        assert.equal(socket.sent.filter((f) => f.type === "notifications.list").length, 1, "not resent");
    });
    it("never resends a written request aborted before its expiry notice", async () => {
        const { socket, session } = authenticated();
        const controller = new AbortController();
        const reply = session.request("chat.send", { channelId: "c1", content: "hi" }, { signal: controller.signal });
        const sent = socket.last("chat.send");
        controller.abort(new Error("gave up"));
        await assert.rejects(reply, /gave up/);
        // The server refused the write because the session had lapsed. The
        // caller already gave up, so recovery must not send it after all.
        socket.serve({ type: "auth.expired", requestId: sent.requestId, success: false, error: "expired_token" });
        socket.serve({ type: "auth.success", requestId: socket.last("auth").requestId, success: true });
        assert.equal(socket.sent.filter((f) => f.type === "chat.send").length, 1, "not resent after the re-auth");
    });
    it("never resends a written request aborted before a loss report names it", async () => {
        const { socket, session } = authenticated();
        const controller = new AbortController();
        const reply = session.request("chat.send", { channelId: "c1", content: "hi" }, { signal: controller.signal });
        const kept = session.request("ping");
        const sent = socket.last("chat.send");
        controller.abort(new Error("gave up"));
        await assert.rejects(reply, /gave up/);
        socket.serve({
            type: "auth.expired.dropped",
            requestId: "",
            success: true,
            payload: { count: 2, types: [], requestIds: [sent.requestId], truncated: true },
        });
        assert.equal(socket.sent.filter((f) => f.type === "chat.send").length, 1, "not resent from the report");
        assert.equal(socket.sent.filter((f) => f.type === "ping").length, 2, "the request still waiting is resent");
        socket.serve({ type: "pong", requestId: socket.last("ping").requestId, success: true });
        assert.equal(await kept, undefined);
    });
    it("never resends a request aborted from the loss notice that names it", async () => {
        const socket = new ScriptedSocket();
        let next = 0;
        const controllers = new Map();
        const session = new Session({
            socket,
            token: () => "token",
            requestId: () => `rq-${++next}`,
            onEvent: (event) => {
                // Give up on a request while recovery is holding it for resend.
                if (event.kind === "dropped-request")
                    controllers.get(event.requestId)?.abort(new Error("gave up"));
                if (event.kind === "resending-blind") {
                    for (const frame of event.resending)
                        controllers.get(frame.requestId)?.abort(new Error("gave up"));
                }
            },
        });
        socket.onopen?.();
        socket.serve({ type: "auth.success", requestId: "", success: true });
        const ask = (content) => {
            const controller = new AbortController();
            const reply = session.request("chat.send", { channelId: "c1", content }, { signal: controller.signal });
            const sent = socket.last("chat.send");
            return { reply, sent, controller };
        };
        const named = ask("named");
        const blind = ask("blind");
        controllers.set(named.sent.requestId, named.controller);
        controllers.set(blind.sent.requestId, blind.controller);
        const kept = session.request("ping");
        socket.serve({
            type: "auth.expired.dropped",
            requestId: "",
            success: true,
            payload: { count: 3, types: [], requestIds: [named.sent.requestId], truncated: true },
        });
        await assert.rejects(named.reply, /gave up/);
        await assert.rejects(blind.reply, /gave up/);
        const writes = (requestId) => socket.sent.filter((f) => f.requestId === requestId).length;
        assert.equal(writes(named.sent.requestId), 1, "a request aborted from dropped-request is not resent");
        assert.equal(writes(blind.sent.requestId), 1, "a request aborted from resending-blind is not resent");
        assert.equal(socket.sent.filter((f) => f.type === "ping").length, 2, "the request still waiting is resent");
        socket.serve({ type: "pong", requestId: socket.last("ping").requestId, success: true });
        assert.equal(await kept, undefined);
    });
    for (const [label, closeIt] of [
        ["the socket closes", (socket) => socket.close(1006, "")],
        ["the caller closes", (_socket, session) => session.close()],
    ]) {
        it(`rejects every waiting request when ${label}, even if a closed-state handler throws`, async () => {
            const socket = new ScriptedSocket();
            let next = 0;
            const session = new Session({
                socket,
                token: () => "token",
                requestId: () => `rq-${++next}`,
                onEvent: (event) => {
                    if (event.kind === "state" && event.to === "closed")
                        throw new Error("observer failed");
                },
            });
            socket.onopen?.();
            socket.serve({ type: "auth.success", requestId: "", success: true });
            const pending = session.request("ping");
            assert.throws(() => closeIt(socket, session), /observer failed/);
            await assert.rejects(pending, WsRequestClosedError);
        });
    }
    it("sends nothing for a signal that has already aborted", async () => {
        const { socket, session } = authenticated();
        const before = socket.sent.length;
        await assert.rejects(session.request("ping", undefined, { signal: AbortSignal.abort(new Error("no")) }), /no/);
        assert.equal(socket.sent.length, before);
    });
});
