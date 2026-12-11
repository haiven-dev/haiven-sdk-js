import type { V0 } from "../src/contracts.js";
/** `Value` has to be assignable to `Expected`, or `tsc --noEmit` fails here. */
type Is<Expected, Value extends Expected> = Value;
export type Refused = Is<V0.WsServerReply, {
    type: "chat.send";
    requestId: "rq-1";
    success: false;
    error: "rate_limited";
}>;
export type ReadOnlyDm = Is<Pick<V0.ChatDm, "channelId" | "readOnly">, {
    channelId: "c1";
    readOnly: true;
}>;
export type CustomChatEmoji = Is<V0.ChatMessageCustomEmojiItem, {
    id: "e-1";
    name: "legend";
    imageUrl: "https://cdn.example/e.png";
}>;
export type CustomSubmissionEmoji = Is<V0.ChatMessageSubmissionMessageCustomEmojiItem, {
    id: "e-1";
    name: "legend";
    imageUrl: "https://cdn.example/e.png";
}>;
export type StandardReactionEmoji = Is<V0.ChatMessageReactionEmoji, {
    id: null;
    name: "🦄";
    imageUrl: null;
}>;
export {};
