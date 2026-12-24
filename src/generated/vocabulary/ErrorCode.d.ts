// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export type ErrorCode = "unauthorized" | "forbidden" | "bad_request" | "internal_error" | "invalid_json" | "failed_to_decode_json" | "request_body_too_large" | "resource_not_found" | "resource_already_exists" | "media_rejected" | "media_too_large" | "invalid_form_request" | "message_not_found" | "rate_limited" | "user_exists" | "user_unverified" | "user_creation_failed" | "username_required" | "username_or_email_required" | "username_invalid" | "display_name_invalid" | "date_of_birth_invalid" | "date_of_birth_required" | "email_required" | "email_invalid" | "email_exists" | "early_access_code_required" | "early_access_code_invalid" | "password_invalid" | "passwords_match" | "password_required" | "new_password_required" | "previous_password_required" | "challenge_unsupported" | "challenge_session_required" | "challenge_field_required" | "logout_failed" | "dev_eula_required" | "legal_version_stale" | "legal_version_exists" | "email_not_verified" | "token_required" | "token_expired_or_not_found" | "validation_secret_mismatch" | "invalid_channel_id" | "invalid_community_id" | "invalid_before_community_id" | "invalid_message_id" | "invalid_parent_message_id" | "invalid_before_message_id" | "invalid_member_id" | "invalid_group_id" | "invalid_group_name" | "invalid_user_id" | "invalid_limit" | "invalid_community_name" | "invalid_channel_name" | "not_community_owner" | "not_community_member" | "not_channel_member" | "not_message_author" | "content_required" | "content_too_long" | "client_message_id_invalid" | "client_message_id_conflict" | "cannot_remove_owner" | "dm_self_forbidden" | "not_friends" | "friend_self_forbidden" | "request_not_found" | "user_not_found" | "report_reason_invalid" | "report_self_forbidden" | "report_limit_reached" | "block_self_forbidden" | "message_not_accessible" | "invalid_scope" | "invalid_resource_id" | "invalid_role_id" | "invalid_role_name" | "no_permissions_provided" | "unknown_permission" | "permission_not_in_scope" | "user_not_member" | "role_not_in_scope" | "role_not_owned" | "system_role_forbidden" | "role_not_found" | "unknown_availability" | "invalid_status_emoji" | "status_text_too_long" | "invalid_emoji" | "emoji_not_owned" | "reaction_limit_reached" | "bio_too_long" | "headline_too_long" | "invalid_visibility" | "image_fields_required" | "invalid_image_type" | "unsupported_content_type" | "invite_not_found" | "invalid_invite_code" | "unable_to_delete_invite" | "community_id_required" | "invalid_studio_id" | "unable_to_parse_quantity" | "quantity_required" | "unable_to_create_codes" | "member_id_required" | "invalid_link" | "studio_id_required" | "app_id_required" | "build_id_required" | "user_id_required" | "hook_name_required" | "invalid_hook_name" | "invalid_app_id" | "invalid_file_name" | "invalid_status_type" | "studio_slug_required" | "player_name_required" | "steam_id_required" | "invite_code_required" | "confirmation_code_required" | "studio_name_exists" | "invalid_handoff_request" | "unsupported_pkce" | "invalid_handoff_code" | "handoff_session_expired" | "handoff_unavailable" | "avatar_frame_invalid" | "avatar_frame_not_owned" | "auth_unavailable" | "federation_unavailable" | "federation_provider_invalid" | "federation_state_invalid" | "federation_exchange_failed" | "continuation_invalid" | "stale_purchase_revision" | "purchase_in_progress" | "accept_before_expired" | "purchase_unavailable" | "reward_not_eligible" | "reward_already_claimed" | "reward_claim_conflict" | "app_in_review" | "email_registered_with_sso" | "email_registered_with_password" | "identity_already_linked" | "provider_already_linked" | "password_already_set" | "last_sign_in_method" | "jurisdiction_required" | "jurisdiction_invalid" | "jurisdiction_mismatch" | "age_assurance_unavailable" | "age_verification_required" | "parental_consent_required" | "jurisdiction_prohibited" | "own_age_verification_required" | "child_lite_access_available" | "player_opt_in_required" | "age_gate_no_pending_challenge" | "age_gate_no_active_session" | "age_gate_vendor_rejected" | "age_gate_jurisdiction_unknown" | "age_gate_already_classified" | "age_gate_details_on_file" | "parental_consent_denied" | "age_gate_retry_not_yet" | "age_gate_nothing_to_retry" | "already_on_waitlist" | "invite_already_redeemed" | "email_send_failed" | "steam_app_not_found" | "invalid_app_name" | "release_day_required" | "client_closed_request" | "session_not_found" | "session_full" | "session_locked" | "kicked_from_session" | "already_in_session" | "connection_not_bound" | "session_update_refused" | "game_access_required" | "relay_unavailable" | "invalid_join_policy" | "community_invite_only" | "official_community_must_stay_public" | "community_open" | "already_community_member" | "join_request_pending" | "app_not_published" | "app_not_approved" | "official_name_reserved" | "invalid_channel_audience" | "studio_owner_changed" | "owner_not_eligible" | "invalid_reason" | "last_super_admin" | "admin_studio_invites_disabled" | "upload_missing" | "upload_content_type_mismatch" | "insufficient_game_items" | "idempotency_conflict" | "item_not_consumable" | "quest_set_changed" | "build_manifest_invalid" | "build_upload_conflict" | "build_chunk_reservation_conflict" | "build_storage_recovery_in_progress" | "build_storage_quota_exceeded" | "account_disabled" | "feature_disabled" | "account_owns_communities" | "community_owned_by_studio" | "community_transfer_self_forbidden" | "studio_transfer_self_forbidden" | "studio_frozen" | "legal_hold_active" | "legal_hold_released" | "account_banned" | "account_not_banned" | "account_deletion_started" | "ban_already_appealed" | "ban_appeal_closed" | "ban_appeal_not_pending" | "ban_changed" | "data_export_pending" | "data_export_too_soon" | "data_export_not_ready" | "data_export_unavailable" | "temporarily_unavailable" | (string & {});
export declare const ERROR_CODE: {
    readonly Unauthorized: "unauthorized";
    readonly Forbidden: "forbidden";
    readonly BadRequest: "bad_request";
    readonly InternalError: "internal_error";
    readonly InvalidJson: "invalid_json";
    readonly FailedToDecodeJson: "failed_to_decode_json";
    readonly RequestBodyTooLarge: "request_body_too_large";
    readonly ResourceNotFound: "resource_not_found";
    readonly ResourceAlreadyExists: "resource_already_exists";
    readonly MediaRejected: "media_rejected";
    readonly MediaTooLarge: "media_too_large";
    readonly InvalidFormRequest: "invalid_form_request";
    readonly MessageNotFound: "message_not_found";
    readonly RateLimited: "rate_limited";
    readonly UserExists: "user_exists";
    readonly UserUnverified: "user_unverified";
    readonly UserCreationFailed: "user_creation_failed";
    readonly UsernameRequired: "username_required";
    readonly UsernameOrEmailRequired: "username_or_email_required";
    readonly UsernameInvalid: "username_invalid";
    readonly DisplayNameInvalid: "display_name_invalid";
    readonly DateOfBirthInvalid: "date_of_birth_invalid";
    readonly DateOfBirthRequired: "date_of_birth_required";
    readonly EmailRequired: "email_required";
    readonly EmailInvalid: "email_invalid";
    readonly EmailExists: "email_exists";
    readonly EarlyAccessCodeRequired: "early_access_code_required";
    readonly EarlyAccessCodeInvalid: "early_access_code_invalid";
    readonly PasswordInvalid: "password_invalid";
    readonly PasswordsMatch: "passwords_match";
    readonly PasswordRequired: "password_required";
    readonly NewPasswordRequired: "new_password_required";
    readonly PreviousPasswordRequired: "previous_password_required";
    readonly ChallengeUnsupported: "challenge_unsupported";
    readonly ChallengeSessionRequired: "challenge_session_required";
    readonly ChallengeFieldRequired: "challenge_field_required";
    readonly LogoutFailed: "logout_failed";
    readonly DevEulaRequired: "dev_eula_required";
    readonly LegalVersionStale: "legal_version_stale";
    readonly LegalVersionExists: "legal_version_exists";
    readonly EmailNotVerified: "email_not_verified";
    readonly TokenRequired: "token_required";
    readonly TokenExpiredOrNotFound: "token_expired_or_not_found";
    readonly ValidationSecretMismatch: "validation_secret_mismatch";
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
    readonly FriendSelfForbidden: "friend_self_forbidden";
    readonly RequestNotFound: "request_not_found";
    readonly UserNotFound: "user_not_found";
    readonly ReportReasonInvalid: "report_reason_invalid";
    readonly ReportSelfForbidden: "report_self_forbidden";
    readonly ReportLimitReached: "report_limit_reached";
    readonly BlockSelfForbidden: "block_self_forbidden";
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
    readonly ReactionLimitReached: "reaction_limit_reached";
    readonly BioTooLong: "bio_too_long";
    readonly HeadlineTooLong: "headline_too_long";
    readonly InvalidVisibility: "invalid_visibility";
    readonly ImageFieldsRequired: "image_fields_required";
    readonly InvalidImageType: "invalid_image_type";
    readonly UnsupportedContentType: "unsupported_content_type";
    readonly InviteNotFound: "invite_not_found";
    readonly InvalidInviteCode: "invalid_invite_code";
    readonly UnableToDeleteInvite: "unable_to_delete_invite";
    readonly CommunityIdRequired: "community_id_required";
    readonly InvalidStudioId: "invalid_studio_id";
    readonly UnableToParseQuantity: "unable_to_parse_quantity";
    readonly QuantityRequired: "quantity_required";
    readonly UnableToCreateCodes: "unable_to_create_codes";
    readonly MemberIdRequired: "member_id_required";
    readonly InvalidLink: "invalid_link";
    readonly StudioIdRequired: "studio_id_required";
    readonly AppIdRequired: "app_id_required";
    readonly BuildIdRequired: "build_id_required";
    readonly UserIdRequired: "user_id_required";
    readonly HookNameRequired: "hook_name_required";
    readonly InvalidHookName: "invalid_hook_name";
    readonly InvalidAppId: "invalid_app_id";
    readonly InvalidFileName: "invalid_file_name";
    readonly InvalidStatusType: "invalid_status_type";
    readonly StudioSlugRequired: "studio_slug_required";
    readonly PlayerNameRequired: "player_name_required";
    readonly SteamIdRequired: "steam_id_required";
    readonly InviteCodeRequired: "invite_code_required";
    readonly ConfirmationCodeRequired: "confirmation_code_required";
    readonly StudioNameExists: "studio_name_exists";
    readonly InvalidHandoffRequest: "invalid_handoff_request";
    readonly UnsupportedPkce: "unsupported_pkce";
    readonly InvalidHandoffCode: "invalid_handoff_code";
    readonly HandoffSessionExpired: "handoff_session_expired";
    readonly HandoffUnavailable: "handoff_unavailable";
    readonly AvatarFrameInvalid: "avatar_frame_invalid";
    readonly AvatarFrameNotOwned: "avatar_frame_not_owned";
    readonly AuthUnavailable: "auth_unavailable";
    readonly FederationUnavailable: "federation_unavailable";
    readonly FederationProviderInvalid: "federation_provider_invalid";
    readonly FederationStateInvalid: "federation_state_invalid";
    readonly FederationExchangeFailed: "federation_exchange_failed";
    readonly ContinuationInvalid: "continuation_invalid";
    readonly StalePurchaseRevision: "stale_purchase_revision";
    readonly PurchaseInProgress: "purchase_in_progress";
    readonly AcceptBeforeExpired: "accept_before_expired";
    readonly PurchaseUnavailable: "purchase_unavailable";
    readonly RewardNotEligible: "reward_not_eligible";
    readonly RewardAlreadyClaimed: "reward_already_claimed";
    readonly RewardClaimConflict: "reward_claim_conflict";
    readonly AppInReview: "app_in_review";
    readonly EmailRegisteredWithSso: "email_registered_with_sso";
    readonly EmailRegisteredWithPassword: "email_registered_with_password";
    readonly IdentityAlreadyLinked: "identity_already_linked";
    readonly ProviderAlreadyLinked: "provider_already_linked";
    readonly PasswordAlreadySet: "password_already_set";
    readonly LastSignInMethod: "last_sign_in_method";
    readonly JurisdictionRequired: "jurisdiction_required";
    readonly JurisdictionInvalid: "jurisdiction_invalid";
    readonly JurisdictionMismatch: "jurisdiction_mismatch";
    readonly AgeAssuranceUnavailable: "age_assurance_unavailable";
    readonly AgeVerificationRequired: "age_verification_required";
    readonly ParentalConsentRequired: "parental_consent_required";
    readonly JurisdictionProhibited: "jurisdiction_prohibited";
    readonly OwnAgeVerificationRequired: "own_age_verification_required";
    readonly ChildLiteAccessAvailable: "child_lite_access_available";
    /** The player can turn this feature on themselves and has not. */
    readonly PlayerOptInRequired: "player_opt_in_required";
    readonly AgeGateNoPendingChallenge: "age_gate_no_pending_challenge";
    readonly AgeGateNoActiveSession: "age_gate_no_active_session";
    readonly AgeGateVendorRejected: "age_gate_vendor_rejected";
    readonly AgeGateJurisdictionUnknown: "age_gate_jurisdiction_unknown";
    readonly AgeGateAlreadyClassified: "age_gate_already_classified";
    readonly AgeGateDetailsOnFile: "age_gate_details_on_file";
    readonly ParentalConsentDenied: "parental_consent_denied";
    readonly AgeGateRetryNotYet: "age_gate_retry_not_yet";
    readonly AgeGateNothingToRetry: "age_gate_nothing_to_retry";
    readonly AlreadyOnWaitlist: "already_on_waitlist";
    readonly InviteAlreadyRedeemed: "invite_already_redeemed";
    readonly EmailSendFailed: "email_send_failed";
    readonly SteamAppNotFound: "steam_app_not_found";
    readonly InvalidAppName: "invalid_app_name";
    readonly ReleaseDayRequired: "release_day_required";
    readonly ClientClosedRequest: "client_closed_request";
    readonly SessionNotFound: "session_not_found";
    readonly SessionFull: "session_full";
    readonly SessionLocked: "session_locked";
    readonly KickedFromSession: "kicked_from_session";
    readonly AlreadyInSession: "already_in_session";
    readonly ConnectionNotBound: "connection_not_bound";
    readonly SessionUpdateRefused: "session_update_refused";
    readonly GameAccessRequired: "game_access_required";
    readonly RelayUnavailable: "relay_unavailable";
    readonly InvalidJoinPolicy: "invalid_join_policy";
    readonly CommunityInviteOnly: "community_invite_only";
    readonly OfficialCommunityMustStayPublic: "official_community_must_stay_public";
    readonly CommunityOpen: "community_open";
    readonly AlreadyCommunityMember: "already_community_member";
    readonly JoinRequestPending: "join_request_pending";
    readonly AppNotPublished: "app_not_published";
    readonly AppNotApproved: "app_not_approved";
    readonly OfficialNameReserved: "official_name_reserved";
    readonly InvalidChannelAudience: "invalid_channel_audience";
    readonly StudioOwnerChanged: "studio_owner_changed";
    readonly OwnerNotEligible: "owner_not_eligible";
    readonly InvalidReason: "invalid_reason";
    readonly LastSuperAdmin: "last_super_admin";
    readonly AdminStudioInvitesDisabled: "admin_studio_invites_disabled";
    readonly UploadMissing: "upload_missing";
    readonly UploadContentTypeMismatch: "upload_content_type_mismatch";
    readonly InsufficientGameItems: "insufficient_game_items";
    readonly IdempotencyConflict: "idempotency_conflict";
    readonly ItemNotConsumable: "item_not_consumable";
    readonly QuestSetChanged: "quest_set_changed";
    readonly BuildManifestInvalid: "build_manifest_invalid";
    readonly BuildUploadConflict: "build_upload_conflict";
    readonly BuildChunkReservationConflict: "build_chunk_reservation_conflict";
    readonly BuildStorageRecoveryInProgress: "build_storage_recovery_in_progress";
    /** The new chunks would take the game past its lifetime build storage limit. */
    readonly BuildStorageQuotaExceeded: "build_storage_quota_exceeded";
    /** The account is disabled until it is re-enabled. */
    readonly AccountDisabled: "account_disabled";
    /** The feature is switched off on this Haiven deployment. */
    readonly FeatureDisabled: "feature_disabled";
    /** The account still owns communities. Delete or transfer each one before disabling it. */
    readonly AccountOwnsCommunities: "account_owns_communities";
    /** A studio owns the community, so it cannot be transferred. */
    readonly CommunityOwnedByStudio: "community_owned_by_studio";
    /** The community cannot be transferred to its current owner. */
    readonly CommunityTransferSelfForbidden: "community_transfer_self_forbidden";
    /** The studio cannot be transferred to its current owner. */
    readonly StudioTransferSelfForbidden: "studio_transfer_self_forbidden";
    /** The studio is frozen while its owner's account winds down. */
    readonly StudioFrozen: "studio_frozen";
    /** A legal hold keeps the account, so it cannot be deleted. */
    readonly LegalHoldActive: "legal_hold_active";
    /** The legal hold has already been released. */
    readonly LegalHoldReleased: "legal_hold_released";
    /** The account is banned until the ban ends or is lifted. */
    readonly AccountBanned: "account_banned";
    /** The ban to lift is not the one in force on the account. */
    readonly AccountNotBanned: "account_not_banned";
    /** The account's deletion has started, so it can no longer be banned, unbanned or disabled. */
    readonly AccountDeletionStarted: "account_deletion_started";
    /** This ban has already been appealed. */
    readonly BanAlreadyAppealed: "ban_already_appealed";
    /** The ban can no longer be appealed, or its appeal answered. */
    readonly BanAppealClosed: "ban_appeal_closed";
    /** The ban has no appeal waiting for an answer. */
    readonly BanAppealNotPending: "ban_appeal_not_pending";
    /** The ban is no longer the latest on the account. Read the ban again before appealing. */
    readonly BanChanged: "ban_changed";
    /** The account's last data export is still being built. */
    readonly DataExportPending: "data_export_pending";
    /** The account requested a data export less than a day ago. */
    readonly DataExportTooSoon: "data_export_too_soon";
    /** The data export is still being built, failed or has expired. */
    readonly DataExportNotReady: "data_export_not_ready";
    /** Data exports are not available on this Haiven deployment. */
    readonly DataExportUnavailable: "data_export_unavailable";
    /** The request waited too long for other work to finish. Nothing was changed, so retry shortly. */
    readonly TemporarilyUnavailable: "temporarily_unavailable";
};
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export declare function isRecognisedErrorCode(value: string): boolean;
