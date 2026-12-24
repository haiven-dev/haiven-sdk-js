// Generated from the Haiven studio moderation HTTP API v0 OpenAPI description. Do not edit by hand.
export type JsonObject = Record<string, unknown>;
export type CreateRobloxModerationEventParams = JsonObject;
export type ErrorCode = JsonObject;
export type ErrorResponse = JsonObject;
export type GenerateDFAPIKeyResponse = JsonObject;
export type GetDFAAPIKeyByUserIDRow = JsonObject;
export type MemberCheckEntry = JsonObject;
export type MemberCheckError = JsonObject;
export type MemberCheckIdentity = JsonObject;
export type MemberCheckMember = JsonObject;
export type MemberCheckRequest = JsonObject;
export type MemberCheckResult = JsonObject;
export type ModerationOperation = "GET /moderation/df/api-keys" | "POST /moderation/df/api-keys" | "GET /moderation/df/check" | "POST /moderation/df/check" | "POST /moderation/df/events" | "POST /moderation/members/check";
export declare function decodeModerationObject(value: unknown): JsonObject;
