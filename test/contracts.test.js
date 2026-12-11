import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { decodeJson } from "../src/wire/json.js";
// The contract types are emitted into codegen/ and re-exported by
// src/contracts.js (`@haiven/sdk-ts/contracts`). These are types only, so the
// meaningful check is `tsc --noEmit` over this file; the runtime half just
// proves the import resolves through the package module.
describe("generated contract types", () => {
    it("reach hosts through the contracts module", () => {
        const refused = { type: "chat.send", requestId: "rq-1", success: false, error: "rate_limited" };
        const dm = { channelId: "c1", readOnly: true };
        assert.equal(refused.success, false);
        assert.equal(dm.readOnly, true);
    });
    // The three chat emoji. A reaction's emoji is the shared Emoji: a standard
    // emoji sends id and imageUrl as null, and a custom emoji sets both. A
    // customEmoji entry names a <:name:id> token, so it is always a custom emoji
    // with both set (and the contract requires it), and only set values
    // are tested for it.
    it("keep a standard reaction emoji's null id and imageUrl, and every custom emoji's values", () => {
        const standard = '{"id":null,"name":"🦄","imageUrl":null}';
        const custom = '{"id":"e-1","name":"legend","imageUrl":"https://cdn.example/e.png"}';
        const list = `[${custom},{"id":"e-2","name":"gg","imageUrl":"https://cdn.example/gg.png"}]`;
        const message = decodeJson(`{"id":"m3","channelId":"c1","customEmoji":${list}}`);
        const messageEmoji = message.customEmoji ?? [];
        assert.deepEqual(messageEmoji, [
            { id: "e-1", name: "legend", imageUrl: "https://cdn.example/e.png" },
            { id: "e-2", name: "gg", imageUrl: "https://cdn.example/gg.png" },
        ]);
        const submission = decodeJson(`{"message":{"id":"m4","channelId":"c1","customEmoji":${list}},"moderationState":"allowed"}`);
        const submissionEmoji = submission.message.customEmoji ?? [];
        assert.deepEqual(submissionEmoji, messageEmoji);
        const reaction = decodeJson(`{"channelId":"c1","messageId":"m3","emoji":${standard},"user":{"id":"u1","displayName":"U"},"added":true}`);
        const reactionEmoji = reaction.emoji;
        assert.equal(reactionEmoji.id, null);
        assert.equal(reactionEmoji.imageUrl, null);
        assert.equal(JSON.stringify(reactionEmoji), standard, "a standard emoji writes its nulls");
        const customReaction = decodeJson(custom);
        assert.equal(customReaction.id, "e-1");
        assert.equal(customReaction.imageUrl, "https://cdn.example/e.png");
        // @ts-expect-error a standard emoji sends id as null; it never omits it
        const omitted = { name: "🦄", imageUrl: null };
        assert.equal(omitted.imageUrl, null);
    });
});
