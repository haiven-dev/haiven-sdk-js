// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export type WsErrorCode = "unauthorized" | "forbidden" | "internal_error" | "invalid_payload" | "room_not_found" | "message_not_found" | "db_failed" | "invalid_token" | "expired_token" | "unknown_message_type" | "rate_limited" | "invalid_channel_id" | "invalid_community_id" | "invalid_before_community_id" | "invalid_message_id" | "invalid_parent_message_id" | "invalid_before_message_id" | "invalid_member_id" | "invalid_group_id" | "invalid_group_name" | "invalid_user_id" | "invalid_limit" | "invalid_community_name" | "invalid_channel_name" | "not_community_owner" | "not_community_member" | "not_channel_member" | "not_message_author" | "content_required" | "content_too_long" | "client_message_id_invalid" | "client_message_id_conflict" | "cannot_remove_owner" | "dm_self_forbidden" | "not_friends" | "request_not_found" | "user_not_found" | "report_reason_invalid" | "report_self_forbidden" | "report_limit_reached" | "message_not_accessible" | "invalid_scope" | "invalid_resource_id" | "invalid_role_id" | "invalid_role_name" | "no_permissions_provided" | "unknown_permission" | "permission_not_in_scope" | "user_not_member" | "role_not_in_scope" | "role_not_owned" | "system_role_forbidden" | "role_not_found" | "unknown_availability" | "invalid_status_emoji" | "status_text_too_long" | "invalid_emoji" | "emoji_not_owned" | "age_assurance_unavailable" | "age_verification_required" | "parental_consent_required" | "jurisdiction_prohibited" | "own_age_verification_required" | "child_lite_access_available" | "player_opt_in_required" | "parental_consent_denied" | "client_closed_request" | "session_not_found" | "peer_not_in_session" | "relay_unavailable" | "account_disabled" | "account_banned" | (string & {});
export declare const WS_ERROR_CODE: {
    readonly Unauthorized: "unauthorized";
    readonly Forbidden: "forbidden";
    readonly InternalError: "internal_error";
    readonly InvalidPayload: "invalid_payload";
    readonly RoomNotFound: "room_not_found";
    readonly MessageNotFound: "message_not_found";
    readonly DbFailed: "db_failed";
    readonly InvalidToken: "invalid_token";
    readonly ExpiredToken: "expired_token";
    readonly UnknownMessageType: "unknown_message_type";
    readonly RateLimited: "rate_limited";
    readonly InvalidChannelId: "invalid_channel_id";
    readonly InvalidCommunityId: "invalid_community_id";
    readonly InvalidBeforeCommunityId: "invalid_before_community_id";
    readonly InvalidMessageId: "invalid_message_id";
    readonly InvalidParentMessageId: "invalid_parent_message_id";
    readonly InvalidBeforeMessageId: "invalid_before_message_id";
    readonly InvalidMemberId: "invalid_member_id";
    readonly InvalidGroupId: "invalid_group_id";
    readonly InvalidGroupName: "invalid_group_name";
    readonly InvalidUserId: "invalid_user_id";
    readonly InvalidLimit: "invalid_limit";
    readonly InvalidCommunityName: "invalid_community_name";
    readonly InvalidChannelName: "invalid_channel_name";
    readonly NotCommunityOwner: "not_community_owner";
    readonly NotCommunityMember: "not_community_member";
    readonly NotChannelMember: "not_channel_member";
    readonly NotMessageAuthor: "not_message_author";
    readonly ContentRequired: "content_required";
    readonly ContentTooLong: "content_too_long";
    /** The supplied client message ID is invalid. */
    readonly ClientMessageIdInvalid: "client_message_id_invalid";
    /** The supplied client message ID conflicts with an existing message. */
    readonly ClientMessageIdConflict: "client_message_id_conflict";
    readonly CannotRemoveOwner: "cannot_remove_owner";
    readonly DmSelfForbidden: "dm_self_forbidden";
    readonly NotFriends: "not_friends";
    readonly RequestNotFound: "request_not_found";
    readonly UserNotFound: "user_not_found";
    readonly ReportReasonInvalid: "report_reason_invalid";
    readonly ReportSelfForbidden: "report_self_forbidden";
    readonly ReportLimitReached: "report_limit_reached";
    readonly MessageNotAccessible: "message_not_accessible";
    readonly InvalidScope: "invalid_scope";
    readonly InvalidResourceId: "invalid_resource_id";
    readonly InvalidRoleId: "invalid_role_id";
    readonly InvalidRoleName: "invalid_role_name";
    readonly NoPermissionsProvided: "no_permissions_provided";
    readonly UnknownPermission: "unknown_permission";
    readonly PermissionNotInScope: "permission_not_in_scope";
    readonly UserNotMember: "user_not_member";
    readonly RoleNotInScope: "role_not_in_scope";
    readonly RoleNotOwned: "role_not_owned";
    readonly SystemRoleForbidden: "system_role_forbidden";
    readonly RoleNotFound: "role_not_found";
    readonly UnknownAvailability: "unknown_availability";
    readonly InvalidStatusEmoji: "invalid_status_emoji";
    readonly StatusTextTooLong: "status_text_too_long";
    readonly InvalidEmoji: "invalid_emoji";
    readonly EmojiNotOwned: "emoji_not_owned";
    readonly AgeAssuranceUnavailable: "age_assurance_unavailable";
    readonly AgeVerificationRequired: "age_verification_required";
    readonly ParentalConsentRequired: "parental_consent_required";
    readonly JurisdictionProhibited: "jurisdiction_prohibited";
    readonly OwnAgeVerificationRequired: "own_age_verification_required";
    readonly ChildLiteAccessAvailable: "child_lite_access_available";
    /** The player can turn this feature on themselves and has not. */
    readonly PlayerOptInRequired: "player_opt_in_required";
    readonly ParentalConsentDenied: "parental_consent_denied";
    readonly ClientClosedRequest: "client_closed_request";
    readonly SessionNotFound: "session_not_found";
    readonly PeerNotInSession: "peer_not_in_session";
    readonly RelayUnavailable: "relay_unavailable";
    /** The account is disabled until it is re-enabled. */
    readonly AccountDisabled: "account_disabled";
    /** The account is banned until the ban ends or is lifted. */
    readonly AccountBanned: "account_banned";
};
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export declare function isRecognisedWsErrorCode(value: string): boolean;
