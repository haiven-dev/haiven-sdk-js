// Headless chat keeps a send across a lost socket, under the same client message
// id. The same rules as the .NET HaivenChat and the C++ FChatCore.
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { HaivenChat, outgoingStateFor } from "../src/chat.js";
import { SessionChatChannelFilter } from "../src/session-chat.js";
import { Session } from "../src/ws/session.js";
class RecordingSocket {
    sent = [];
    onmessage = null;
    onclose = null;
    onerror = null;
    onopen = null;
    send(data) {
        this.sent.push(JSON.parse(data));
    }
    close() { }
    receive(frame) {
        this.onmessage?.({ data: JSON.stringify(frame) });
    }
    drop() {
        this.onclose?.({ code: 1006, reason: "network" });
    }
    sends() {
        return this.sent.filter((frame) => frame.type === "chat.send");
    }
}
/** A session wired to the chat, as a game wires it: the chat receives every event. */
function connect(chat, prefix) {
    const socket = new RecordingSocket();
    let next = 0;
    const session = new Session({
        socket,
        token: () => "token",
        requestId: () => `${prefix}${++next}`,
        retainEvents: false,
        onEvent: (event) => chat.handle(event),
    });
    chat.attach(session);
    socket.onopen?.();
    socket.receive({ type: "auth.success", requestId: "", success: true });
    return { socket, session };
}
/** The channel ids a socket marked open with `chat.channel.active`, in order. */
function activeChannels(socket) {
    return socket.sent.filter((frame) => frame.type === "chat.channel.active").map((frame) => frame.payload);
}
function clientIdOf(frame) {
    return frame.payload.clientMessageId;
}
describe("headless chat", () => {
    it("keeps a send across a lost socket and resends it under the same id", () => {
        let ids = 0;
        const received = [];
        const chat = new HaivenChat({ clientMessageId: () => `cm-${++ids}`, onMessage: (m) => received.push(m) });
        const detached = chat.send("ch-1", "before any session");
        assert.equal(detached.state, "unconfirmed", "a send with no session is kept, not thrown");
        const first = connect(chat, "a-");
        assert.equal(first.socket.sends().length, 1, "attaching resends the unconfirmed message after auth");
        assert.equal(clientIdOf(first.socket.sends()[0]), "cm-1");
        first.socket.receive({
            type: "chat.send", requestId: first.socket.sends()[0].requestId, success: true,
            payload: { message: { id: "m-1", channelId: "ch-1" }, moderationState: "allowed" },
        });
        assert.equal(detached.state, "accepted");
        assert.equal(detached.messageId, "m-1");
        const held = chat.send("ch-1", "held");
        first.socket.receive({
            type: "chat.send", requestId: first.socket.sends()[1].requestId, success: true,
            payload: { message: { id: "m-2", channelId: "ch-1" }, moderationState: "pending" },
        });
        assert.equal(held.state, "held");
        const lost = chat.send("ch-1", "reply lost");
        first.socket.drop();
        assert.equal(lost.state, "unconfirmed", "a send unanswered at close is unconfirmed");
        assert.equal(detached.state, "accepted", "and a finished one is not touched");
        const second = connect(chat, "b-");
        assert.equal(second.socket.sends().length, 1, "the next session resends only the unconfirmed message");
        assert.equal(clientIdOf(second.socket.sends()[0]), lost.clientMessageId);
        second.socket.receive({ type: "chat.send", requestId: second.socket.sends()[0].requestId, success: false, error: "content_too_long" });
        assert.equal(lost.state, "refused");
        assert.equal(lost.error, "content_too_long");
        second.socket.receive({ type: "chat.message", payload: { id: "m-9", channelId: "ch-1", content: "hi" } });
        assert.equal(received.length, 1);
        assert.equal(received[0].content, "hi");
        chat.forget(detached);
        assert.ok(!chat.outbox.includes(detached));
    });
    it("moves a held message to the state chat.message.moderated carries", () => {
        let ids = 0;
        const changes = [];
        const chat = new HaivenChat({
            clientMessageId: () => `cm-${++ids}`,
            onOutgoingChanged: (m) => changes.push(`${m.clientMessageId}:${m.state}`),
        });
        const { socket } = connect(chat, "m-");
        const held = chat.send("ch-1", "held");
        const blocked = chat.send("ch-1", "blocked later");
        const refused = chat.send("ch-1", "refused");
        const [heldFrame, blockedFrame, refusedFrame] = socket.sends();
        for (const [frame, id] of [[heldFrame, "m-1"], [blockedFrame, "m-2"]]) {
            socket.receive({
                type: "chat.send", requestId: frame.requestId, success: true,
                payload: { message: { id, channelId: "ch-1" }, moderationState: "pending" },
            });
        }
        socket.receive({ type: "chat.send", requestId: refusedFrame.requestId, success: false, error: "content_too_long" });
        assert.equal(held.state, "held");
        socket.receive({
            type: "chat.message.moderated",
            payload: { messageId: "m-1", channelId: "ch-1", clientMessageId: "cm-1", moderationState: "review_pending" },
        });
        assert.equal(held.state, "held", "review_pending keeps the message held");
        assert.equal(held.moderationState, "review_pending");
        changes.length = 0;
        socket.receive({
            type: "chat.message.moderated",
            payload: { messageId: "m-1", channelId: "ch-1", moderationState: "allowed" },
        });
        assert.equal(held.state, "accepted", "allowed accepts it, matched by message id");
        assert.equal(held.moderationState, "allowed");
        assert.deepEqual(changes, ["cm-1:accepted"], "and the change is reported");
        socket.receive({
            type: "chat.message.moderated",
            payload: { messageId: "m-2", channelId: "ch-1", clientMessageId: "cm-2", moderationState: "blocked" },
        });
        assert.equal(blocked.state, "removed", "blocked removes it");
        socket.receive({
            type: "chat.message.moderated",
            payload: { messageId: "m-x", channelId: "ch-1", clientMessageId: "cm-3", moderationState: "allowed" },
        });
        socket.receive({
            type: "chat.message.moderated",
            payload: { messageId: "m-y", channelId: "ch-1", clientMessageId: "not-ours", moderationState: "allowed" },
        });
        assert.equal(refused.state, "refused", "a refused send stays refused");
        assert.equal(refused.messageId, undefined);
    });
    it("reads an unknown moderation state as held, never as visible", () => {
        assert.equal(outgoingStateFor("quarantined"), "held");
        assert.equal(outgoingStateFor(undefined), "held");
        assert.equal(outgoingStateFor("blocked"), "removed");
        assert.equal(outgoingStateFor("warned"), "accepted");
    });
    it("sends a reply's parent and never resends typing", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-r" });
        const { socket } = connect(chat, "r-");
        chat.send("ch-1", "a reply", "m-parent");
        chat.sendTyping("ch-1");
        const payload = socket.sends()[0].payload;
        assert.equal(payload.parentMessageId, "m-parent");
        const typing = socket.sent.filter((frame) => frame.type === "chat.typing");
        assert.equal(typing.length, 1);
        assert.deepEqual(typing[0].payload, { channelId: "ch-1", isTyping: true }, "typing reports isTyping true");
    });
    it("marks a channel open, writes a pending mark on attach, and leaves a later socket unmarked until marked again", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-a" });
        chat.setActiveChannel("session-chat");
        assert.equal(chat.activeChannelId, "session-chat");
        const first = connect(chat, "a-");
        assert.deepEqual(activeChannels(first.socket), ["session-chat"], "attaching writes a mark no session has written, after auth");
        first.socket.drop();
        const second = connect(chat, "b-");
        assert.deepEqual(activeChannels(second.socket), [], "the next session is not marked on attach, because the server refuses it before the resume");
        chat.setActiveChannel("session-chat");
        assert.deepEqual(activeChannels(second.socket), ["session-chat"], "marking again, as after a resume, writes it on the new session");
        chat.setActiveChannel("other");
        assert.deepEqual(activeChannels(second.socket), ["session-chat", "other"], "marking another channel replaces the mark");
        chat.clearActiveChannel("session-chat");
        assert.equal(chat.activeChannelId, "other", "clearing a channel that is not open does nothing");
        chat.clearActiveChannel("other");
        assert.equal(chat.activeChannelId, undefined);
        assert.throws(() => chat.setActiveChannel(""), /channelId is required/);
    });
    it("reads a game socket's forbidden reply as a refusal and keeps the session", () => {
        // A socket opened with a game credential refuses every operation not
        // declared for games with `forbidden` (the game service's WebSocket
        // feature notes, Game sockets). That is final for the message, not for the session, and the
        // next socket must not resend it.
        const chat = new HaivenChat({ clientMessageId: () => "cm-f" });
        const first = connect(chat, "f-");
        const message = chat.send("ch-1", "community chat from a game");
        first.socket.receive({ type: "chat.send", requestId: first.socket.sends()[0].requestId, success: false, error: "forbidden" });
        assert.equal(message.state, "refused");
        assert.equal(message.error, "forbidden");
        assert.equal(first.session.state, "authenticated");
        first.socket.drop();
        const second = connect(chat, "g-");
        assert.equal(second.socket.sends().length, 0, "a refused message is never resent");
    });
    it("keeps a send across a correlated auth.expired and applies the resent reply", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-e" });
        const { socket } = connect(chat, "e-");
        const message = chat.send("ch-1", "during lapse");
        const requestId = socket.sends()[0].requestId;
        socket.receive({ type: "auth.expired", requestId, success: false, error: "expired_token" });
        assert.equal(message.state, "sending", "auth.expired is not a chat refusal");
        assert.equal(message.error, undefined);
        const reauth = socket.sent.filter((frame) => frame.type === "auth").at(-1);
        assert.ok(reauth, "the session reauthenticates on the same socket");
        socket.receive({ type: "auth.success", requestId: reauth.requestId, success: true });
        assert.equal(socket.sends().length, 2, "the named send is resent after reauthentication");
        assert.equal(socket.sends()[1].requestId, requestId);
        assert.equal(clientIdOf(socket.sends()[1]), "cm-e");
        socket.receive({
            type: "chat.send",
            requestId,
            success: true,
            payload: { message: { id: "m-e", channelId: "ch-1" }, moderationState: "allowed" },
        });
        assert.equal(message.state, "accepted");
        assert.equal(message.messageId, "m-e");
    });
});
describe("session chat", () => {
    it("hands the game only its admission channel's events and sends on that channel", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-s" });
        const { socket } = connect(chat, "s-");
        const created = { sessionId: "s-1", chatChannelId: "session-chat" };
        const messages = [];
        const updates = [];
        const deletes = [];
        const typing = [];
        const sessionChat = new SessionChatChannelFilter(chat, created, {
            onMessage: (m) => messages.push(m),
            onMessageUpdated: (m) => updates.push(m),
            onMessageDeleted: (m) => deletes.push(m),
            onTyping: (t) => typing.push(t),
        });
        assert.equal(sessionChat.channelId, "session-chat");
        assert.deepEqual(activeChannels(socket), ["session-chat"], "the filter marks its channel open");
        socket.receive({ type: "chat.message", payload: { id: "m-10", channelId: "other", content: "outside" } });
        socket.receive({ type: "chat.message", payload: { id: "m-11", channelId: "session-chat", content: "inside" } });
        socket.receive({ type: "chat.message.updated", payload: { id: "m-11", channelId: "session-chat", content: "edited" } });
        socket.receive({ type: "chat.message.updated", payload: { id: "m-12", channelId: "other", content: "edited" } });
        socket.receive({ type: "chat.message.deleted", payload: { id: "m-11", channelId: "session-chat" } });
        socket.receive({ type: "chat.message.deleted", payload: { id: "m-12", channelId: "other" } });
        socket.receive({ type: "chat.typing", payload: { channelId: "session-chat", userId: "u-2", isTyping: true } });
        socket.receive({ type: "chat.typing", payload: { channelId: "other", userId: "u-3", isTyping: true } });
        assert.deepEqual(messages.map((m) => m.content), ["inside"]);
        assert.deepEqual(updates.map((m) => m.content), ["edited"]);
        assert.deepEqual(deletes.map((m) => m.id), ["m-11"]);
        assert.deepEqual(typing.map((t) => t.userId), ["u-2"]);
        const sent = sessionChat.send("hello session", "m-11");
        assert.equal(sent.channelId, "session-chat");
        const payload = socket.sends().at(-1).payload;
        assert.equal(payload.channelId, "session-chat");
        assert.equal(payload.parentMessageId, "m-11");
        sessionChat.sendTyping();
        const typed = socket.sent.filter((frame) => frame.type === "chat.typing").at(-1);
        assert.deepEqual(typed.payload, { channelId: "session-chat", isTyping: true });
    });
    it("leaves the chat's own callbacks and other listeners with every channel", () => {
        const received = [];
        const chat = new HaivenChat({ onMessage: (m) => received.push(m) });
        const { socket } = connect(chat, "o-");
        const listened = [];
        chat.subscribe({ onMessage: (m) => listened.push(m) });
        const sessionChat = new SessionChatChannelFilter(chat, "session-chat");
        socket.receive({ type: "chat.message", payload: { id: "m-1", channelId: "other", content: "dm" } });
        assert.equal(received.length, 1, "HaivenChat's own onMessage still sees every channel");
        assert.equal(listened.length, 1);
        sessionChat.dispose();
    });
    it("filters a global chat named by key to its own channel", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-g" });
        const { socket } = connect(chat, "gc-");
        const declared = { chatChannelId: "global-team", kind: "global", key: "team", memberUserIds: ["u-1", "u-2"] };
        const globalChat = new SessionChatChannelFilter(chat, declared);
        assert.equal(globalChat.channelId, "global-team");
        assert.equal(declared.key, "team");
        assert.deepEqual(activeChannels(socket), ["global-team"]);
        globalChat.dispose();
    });
    it("filters a member chat declared in the session to its own channel", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-m" });
        const { socket } = connect(chat, "mc-");
        const declared = { chatChannelId: "member-chat", memberUserIds: ["u-1", "u-2"] };
        const sessionChat = new SessionChatChannelFilter(chat, "session-chat");
        const messages = [];
        const memberChat = new SessionChatChannelFilter(chat, declared, { onMessage: (m) => messages.push(m) });
        assert.equal(memberChat.channelId, "member-chat");
        assert.deepEqual(activeChannels(socket), ["session-chat", "member-chat"], "the member chat is marked open last");
        socket.receive({ type: "chat.message", payload: { id: "m-1", channelId: "session-chat", content: "everyone" } });
        socket.receive({ type: "chat.message", payload: { id: "m-2", channelId: "member-chat", content: "team" } });
        assert.deepEqual(messages.map((m) => m.content), ["team"]);
        assert.equal(memberChat.send("to the team").channelId, "member-chat");
        memberChat.dispose();
        sessionChat.dispose();
    });
    it("refuses an admission without a channel id", () => {
        const chat = new HaivenChat();
        assert.throws(() => new SessionChatChannelFilter(chat, {}), /chatChannelId is required/);
        assert.throws(() => new SessionChatChannelFilter(chat, { chatChannelId: "" }), /chatChannelId is required/);
        assert.throws(() => new SessionChatChannelFilter(chat, ""), /chatChannelId is required/);
        assert.equal(chat.activeChannelId, undefined, "a refused filter marks nothing open");
    });
    it("stops filtering, stops marking the channel and refuses sends once disposed", () => {
        const chat = new HaivenChat({ clientMessageId: () => "cm-d" });
        const messages = [];
        const sessionChat = new SessionChatChannelFilter(chat, { chatChannelId: "session-chat" }, { onMessage: (m) => messages.push(m) });
        assert.equal(chat.activeChannelId, "session-chat");
        sessionChat.dispose();
        sessionChat.dispose();
        assert.equal(chat.activeChannelId, undefined, "a disposed filter's channel is not marked on the next attach");
        const { socket } = connect(chat, "d-");
        assert.deepEqual(activeChannels(socket), []);
        socket.receive({ type: "chat.message", payload: { id: "m-1", channelId: "session-chat", content: "late" } });
        assert.equal(messages.length, 0);
        assert.throws(() => sessionChat.send("after"), /disposed/);
        assert.throws(() => sessionChat.sendTyping(), /disposed/);
    });
});
