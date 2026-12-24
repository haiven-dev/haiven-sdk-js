// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export const WS_ERROR_CODE = {
    Unauthorized: "unauthorized",
    Forbidden: "forbidden",
    InternalError: "internal_error",
    InvalidPayload: "invalid_payload",
    RoomNotFound: "room_not_found",
    MessageNotFound: "message_not_found",
    DbFailed: "db_failed",
    InvalidToken: "invalid_token",
    ExpiredToken: "expired_token",
    UnknownMessageType: "unknown_message_type",
    RateLimited: "rate_limited",
    InvalidChannelId: "invalid_channel_id",
    InvalidCommunityId: "invalid_community_id",
    InvalidBeforeCommunityId: "invalid_before_community_id",
    InvalidMessageId: "invalid_message_id",
    InvalidParentMessageId: "invalid_parent_message_id",
    InvalidBeforeMessageId: "invalid_before_message_id",
    InvalidMemberId: "invalid_member_id",
    InvalidGroupId: "invalid_group_id",
    InvalidGroupName: "invalid_group_name",
    InvalidUserId: "invalid_user_id",
    InvalidLimit: "invalid_limit",
    InvalidCommunityName: "invalid_community_name",
    InvalidChannelName: "invalid_channel_name",
    NotCommunityOwner: "not_community_owner",
    NotCommunityMember: "not_community_member",
    NotChannelMember: "not_channel_member",
    NotMessageAuthor: "not_message_author",
    ContentRequired: "content_required",
    ContentTooLong: "content_too_long",
    /** The supplied client message ID is invalid. */
    ClientMessageIdInvalid: "client_message_id_invalid",
    /** The supplied client message ID conflicts with an existing message. */
    ClientMessageIdConflict: "client_message_id_conflict",
    CannotRemoveOwner: "cannot_remove_owner",
    DmSelfForbidden: "dm_self_forbidden",
    NotFriends: "not_friends",
    RequestNotFound: "request_not_found",
    UserNotFound: "user_not_found",
    ReportReasonInvalid: "report_reason_invalid",
    ReportSelfForbidden: "report_self_forbidden",
    ReportLimitReached: "report_limit_reached",
    MessageNotAccessible: "message_not_accessible",
    InvalidScope: "invalid_scope",
    InvalidResourceId: "invalid_resource_id",
    InvalidRoleId: "invalid_role_id",
    InvalidRoleName: "invalid_role_name",
    NoPermissionsProvided: "no_permissions_provided",
    UnknownPermission: "unknown_permission",
    PermissionNotInScope: "permission_not_in_scope",
    UserNotMember: "user_not_member",
    RoleNotInScope: "role_not_in_scope",
    RoleNotOwned: "role_not_owned",
    SystemRoleForbidden: "system_role_forbidden",
    RoleNotFound: "role_not_found",
    UnknownAvailability: "unknown_availability",
    InvalidStatusEmoji: "invalid_status_emoji",
    StatusTextTooLong: "status_text_too_long",
    InvalidEmoji: "invalid_emoji",
    EmojiNotOwned: "emoji_not_owned",
    AgeAssuranceUnavailable: "age_assurance_unavailable",
    AgeVerificationRequired: "age_verification_required",
    ParentalConsentRequired: "parental_consent_required",
    JurisdictionProhibited: "jurisdiction_prohibited",
    OwnAgeVerificationRequired: "own_age_verification_required",
    ChildLiteAccessAvailable: "child_lite_access_available",
    /** The player can turn this feature on themselves and has not. */
    PlayerOptInRequired: "player_opt_in_required",
    ParentalConsentDenied: "parental_consent_denied",
    ClientClosedRequest: "client_closed_request",
    SessionNotFound: "session_not_found",
    PeerNotInSession: "peer_not_in_session",
    RelayUnavailable: "relay_unavailable",
    /** The account is disabled until it is re-enabled. */
    AccountDisabled: "account_disabled",
    /** The account is banned until the ban ends or is lifted. */
    AccountBanned: "account_banned",
};
const REGISTERED = new Set(Object.values(WS_ERROR_CODE));
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export function isRecognisedWsErrorCode(value) {
    return REGISTERED.has(value);
}
