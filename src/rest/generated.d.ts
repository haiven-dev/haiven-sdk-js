// Generated from the public Haiven gaming HTTP API v0 OpenAPI description.
// Do not edit by hand.
// Game handoff credential policy: Cache-Control: no-store; no refresh credential.
/** Sent by POST /legal/accept. */
export type AcceptRequest = {
    "type"?: string;
    "version"?: string;
};
/** Sent by POST /users/me/age-gate/verification/access-age-verification. */
export type AccessAgeVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subject"?: VerificationSubject;
};
/** Part of AccountBanResponse. */
export type AccountBan = {
    "appealDeadline"?: string | null;
    /** AppealResolution is approved or rejected once an admin has answered the appeal, and null until then. */
    "appealResolution"?: "approved" | "rejected" | null | null;
    /** Appealable is true while the ban can still be appealed, until AppealDeadline, which is null otherwise. */
    "appealable"?: boolean;
    "appealed"?: boolean;
    "bannedAt"?: string;
    /** BannedUntil is when the ban ended, or when an approved appeal or a newer ban ended it. */
    "bannedUntil"?: string | null;
    /** ID names the ban to appeal it. */
    "id"?: string;
    "reason"?: string;
    /** TosSection is the Terms of Service section the ban named, and Reason the admin's reason, both as emailed. */
    "tosSection"?: string;
};
/** Sent by POST /users/me/ban/appeal. */
export type AccountBanAppealRequest = {
    /** BanID is the ban as GET /users/me/ban showed it, so a ban that replaced it since doesn't take the appeal in its place. */
    "banId": string;
    /** Message is the person's appeal, read by the admin who answers it. */
    "message": string;
};
/** Returned by GET /users/me/ban. */
export type AccountBanResponse = {
    "ban"?: AccountBan | null;
};
/** Returned by GET /users/me/entitlements. */
export type AccountEntitlementsResponse = {
    "asOf"?: string;
    "entitlements"?: Array<EntitlementResponse>;
    /** ProjectionVersion is the entitlement projection version the answer was read at. Only a web bearer gets it: it counts the whole account, so a game would learn of a purchase in another game. */
    "projectionVersion"?: number;
    /** Revision names the records of a game's answer and is also its ETag. A game compares it only for equality. A web bearer does not get it. */
    "revision"?: string;
    /** Snapshot is the signed offline copy of a game's answer, a JWS with typ haiven-offline+jwt. It is left out while the deployment's offline entitlements snapshot is off, and for a web bearer. */
    "snapshot"?: string;
};
/** Part of UserSettingsData. */
export type AccountSettings = {
    "display_name"?: string;
    "real_name"?: string;
    "use_display_name"?: boolean;
};
/** Sent by POST /users/me/age-gate/verification/age-appeal. */
export type AgeAppealRequest = {
    "criteria"?: VerificationCriteria;
    "locale"?: string;
    "options"?: VerificationOptions;
    "subject"?: VerificationSubject;
};
/** Sent by POST /users/me/age-gate/check. */
export type AgeCheckRequest = {
    "dateOfBirth"?: string;
    "jurisdiction"?: string;
};
/** Returned by POST /users/me/age-gate/challenge/retry, POST /users/me/age-gate/check. */
export type AgeCheckResponse = {
    "assuranceState"?: string;
    "band"?: string;
    "pendingChallenge"?: AgeGateChallengeInfo;
};
/** Part of AgeCheckResponse, AgeGateStatus, AgeGateUpgradeResponse. */
export type AgeGateChallengeInfo = {
    "childLiteAccessEnabled"?: boolean;
    "oneTimePassword"?: string;
    "otpExpiresAt"?: string;
    "type"?: string;
    "url"?: string;
};
/** Returned by GET /age-gate/requirements. */
export type AgeGateRequirementsResponse = {
    "ageAssuranceRequired"?: boolean;
    "approvedAgeCollectionMethods"?: Array<string>;
    "civilAge"?: number;
    "digitalConsentAge"?: number;
    "minimumAge"?: number;
    "shouldDisplay"?: boolean;
};
/** Returned by GET /users/me/age-gate. */
export type AgeGateStatus = {
    "assuranceState"?: string;
    "band"?: string;
    /** ConsentRetryAt is set while a failed parental consent locks the account and no retry is waiting for the parent: when POST /users/me/age-gate/challenge/retry becomes possible. */
    "consentRetryAt"?: string;
    "countryCode"?: string;
    "dateOfBirth"?: string;
    /** LockedFeatures is what the age gate refuses the caller now, so a client can show a lock before a request is refused. An empty list means nothing is locked. It is absent when that could not be worked out. */
    "lockedFeatures"?: Array<LockedFeature>;
    /** PendingChallenge is populated only while the stored state is pending with a challenge linked (the account is mid-consent), and a live GET /challenge/get has succeeded. */
    "pendingChallenge"?: AgeGateChallengeInfo;
    /** PendingUpgrade is the newest check POST /users/me/age-gate/upgrade or /request-access started that has no result yet, while its link can still be valid. Its type CHALLENGE_SESSION_UPGRADE is a parent's. */
    "pendingUpgrade"?: AgeGateChallengeInfo;
    /** Session is populated only when a session_ref is linked and a live GET /session/get succeeded. */
    "session"?: SessionInfo;
    "verifiedAt"?: string;
};
/** Returned by POST /users/me/age-gate/enable-feature, POST /users/me/age-gate/request-access, POST /users/me/age-gate/upgrade. */
export type AgeGateUpgradeResponse = {
    "challenge"?: AgeGateChallengeInfo;
    "status": string;
};
/** Sent by POST /users/me/age-gate/verification/age-key. */
export type AgeKeyVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
/** Part of IngestAnalyticsRequest, ReportTelemetryErrorRequest. */
export type AnalyticsContext = {
    "environment"?: "development" | "staging" | "production";
    /** IntegrationID is the game's launch integration id, the one the game login handoff uses. */
    "integrationId"?: string;
    "platform"?: "unity" | "unreal" | "godot" | "web" | "node" | "react-native" | "roblox";
    "sdk"?: AnalyticsSDK;
};
/** Part of IngestAnalyticsRequest. */
export type AnalyticsEvent = {
    /** AnalyticsSessionID is a client-generated UUID grouping one SDK analytics session. It is not the server-issued id of an authoritative play-session record. */
    "analyticsSessionId"?: string;
    /** EventID is a client-generated UUID and the idempotency key: resending it is a no-op. */
    "eventId"?: string;
    "occurredAt"?: string;
    /** Properties are flat scalars, at most 32. playtime requires a non-cumulative, non-overlapping seconds delta in (0, 86400] ending at occurredAt; sdk.health requires status ok, degraded or error; sdk.error requires errorType and operation (prefer POST /sdk/telemetry/errors). */
    "properties"?: Record<string, unknown>;
    "type"?: "game.launch" | "session.start" | "session.end" | "playtime" | "sdk.health" | "sdk.error";
};
/** Part of IngestAnalyticsResponse. */
export type AnalyticsRejection = {
    "index"?: number;
    "reason"?: RejectReason;
};
/** Part of AnalyticsContext. */
export type AnalyticsSDK = {
    "name"?: string;
    "version"?: string;
};
/** Returned by GET /announcements/{announcement_id}. Part of AnnouncementPage. */
export type Announcement = {
    "body"?: string;
    "category"?: "news" | "patch_notes";
    /** CoverImageURL is absent until an uploaded cover has cleared review. */
    "coverImageUrl"?: string;
    "id"?: string;
    "publishedAt"?: string;
    /** Read is true once the caller has opened the post, and for posts published before they signed up. */
    "read"?: boolean;
    "title"?: string;
};
/** Returned by GET /announcements. */
export type AnnouncementPage = {
    "items"?: Array<Announcement>;
    "total"?: number;
};
/** Returned by GET /apps/{app_id}/communities. */
export type AppCommunitiesResponse = {
    "communities"?: Array<AppCommunityCard>;
};
/** Part of AppCommunitiesResponse. */
export type AppCommunityCard = {
    "coverUrl"?: string;
    "iconUrl"?: string;
    "id"?: string;
    "isOfficial"?: boolean;
    "memberCount"?: number;
    "name"?: string;
};
/** Part of StoreApp. */
export type AppMedia = {
    "heroImage"?: StoreArtItem;
    "landscape"?: StoreArtItem;
    "portrait"?: StoreArtItem;
    "screenshots"?: Array<ScreenshotItem>;
    "square"?: StoreArtItem;
    "videos"?: Array<VideoItem>;
};
/** Returned by GET /apps, GET /users/me/follows, GET /users/me/games, and 1 more. */
export type AppPage = {
    "items"?: Array<StoreCard>;
    /** Total counts every match across all pages. */
    "total"?: number;
};
/** Sent by POST /apps/{app_id}/report. */
export type AppReportRequest = {
    "details"?: string;
    "reason"?: "hateful_or_abusive" | "inappropriate_content" | "illegal_content" | "fraud_or_malware" | "broken";
};
/** Part of UserSettingsData. */
export type AppearanceSettings = {
    "language": string;
    "text_size"?: "sm" | "md" | "lg" | "xl" | "2xl";
    "theme"?: "dark-void" | "cosmic-purple" | "cosmic-blue" | "aurora";
};
/** Part of ChannelAudience. */
export type AudienceSetting = {
    "groupIds"?: Array<string>;
    "mode"?: "everyone" | "listed";
    "roleIds"?: Array<string>;
};
/** Returned by POST /users/me/presence/availability. Sent by POST /users/me/presence/availability. Part of PresenceMessage. */
export type Availability = {
    "expiresAt"?: string;
    "state"?: string;
};
/** Part of AvatarFramesResponse. */
export type AvatarFrame = {
    "ref"?: string;
    "url"?: string;
};
/** Returned by GET /avatar-frames. */
export type AvatarFramesResponse = {
    "frames"?: Array<AvatarFrame>;
};
/** Sent by POST /auth/ban-appeal. */
export type BanAppealRequest = {
    /** Message is the person's appeal, read by the admin who answers it. */
    "message": string;
    /** Ticket is the appealTicket a refused sign-in answered with. */
    "ticket": string;
};
/** Part of RewardEligibilityResponse. */
export type Basis = "active_subscription" | "no_subscription";
/** Returned by GET /users/me/block. */
export type BlockedUser = {
    "avatarFrame"?: string;
    "blockedId"?: string;
    "blockerId"?: string;
    "createdAt"?: string;
    "displayName"?: string;
    "profileImageUrl"?: string;
    "username"?: string;
};
/** Part of CatalogPage. */
export type CatalogOffer = {
    "displayName"?: string;
    "id"?: string;
    "imageUrl"?: string;
    "itemKind"?: string;
    "offerCode"?: string;
    "version"?: number;
};
/** Returned by GET /catalog/offers. */
export type CatalogPage = {
    "nextCursor"?: string;
    "offers"?: Array<CatalogOffer>;
};
/** Part of LoginResponse. */
export type ChallengeInfo = {
    "name"?: string;
    "parameters"?: Record<string, string>;
    "session"?: string;
};
/** Sent by POST /users/me/password. */
export type ChangePasswordRequest = {
    "previous"?: string;
    "proposed"?: string;
};
/** Part of CommunitiesListResponse. */
export type Channel = {
    /** CanSend is whether the reader may post here, so a client can disable the input. */
    "canSend"?: boolean;
    "hasUnread"?: boolean;
    "id"?: string;
    "lastReadId"?: string;
    "name"?: string;
};
/** Returned by PUT /chat/communities/{community_id}/channels/{channel_id}/audience. Sent by PUT /chat/communities/{community_id}/channels/{channel_id}/audience. Part of ChannelResponse. */
export type ChannelAudience = {
    "send"?: AudienceSetting;
    "view"?: AudienceSetting;
};
/** Returned by GET /chat/communities/{community_id}/channels. */
export type ChannelResponse = {
    "audience"?: ChannelAudience;
    "canSend"?: boolean;
    "category"?: string;
    "channelType"?: string;
    "id"?: string;
    "name"?: string;
    "position"?: number;
};
/** Sent by POST /users/me/rewards/claims. */
export type ClaimRewardRequest = {
    /** ClaimID is generated by the game client, a UUIDv7, and makes a retry of the same claim safe: a repeat returns the recorded claim. */
    "claimId"?: string;
    /** IntegrationID is the game's launch integration id, the one the game login handoff uses. */
    "integrationId"?: string;
    /** RewardRef is the game's own identifier of the reward, 1 to 128 characters. */
    "rewardRef"?: string;
    /** Status names a player status this reward is for. Omit it for a subscriber reward. It is open so future status codes do not break generated clients. */
    "status"?: string;
};
/** Returned by GET /chat/communities, POST /chat/communities/discovery/{community_id}/preview, GET /chat/communities/{community_id}. */
export type CommunitiesListResponse = {
    /** ActiveNowCount is how many members are online, away or busy right now; invisible ones are left out. */
    "activeNowCount"?: number;
    /** AppID is the game the community is about, or null. */
    "appId"?: string | null;
    "channels"?: Array<Channel>;
    "coverUrl"?: string;
    "iconUrl"?: string;
    "id"?: string;
    /** IsOfficial is true for the community a game points at as its official one (apps.official_community_id). */
    "isOfficial"?: boolean;
    "joinPolicy"?: "open" | "invite_only";
    /** LastActiveAt is when a public channel last had a visible message; null if none has. */
    "lastActiveAt"?: string | null;
    "memberCount"?: number;
    "name"?: string;
    "owner"?: Summary;
    "ownerId"?: string;
    "ownerType"?: "user" | "studio";
    "visibility"?: "public" | "private";
};
/** Returned by GET /chat/communities/{community_id}/groups/{group_id}/members. */
export type CommunityGroupMembersPage = {
    "count"?: number;
    "members"?: Array<Summary>;
    "nextCursor"?: string;
};
/** Part of ListCommunityMembersResponse. */
export type CommunityGroupSummary = {
    "color"?: string;
    /** Icon is the group's emoji, or null when the group has none. */
    "icon"?: Emoji | null;
    "id"?: string;
    "name"?: string;
};
/** Part of CommunityJoinRequestsPage. */
export type CommunityJoinRequest = {
    "createdAt"?: string;
    "id"?: string;
    "user"?: Summary;
};
/** Returned by GET /chat/communities/{community_id}/join-requests. */
export type CommunityJoinRequestsPage = {
    "count"?: number;
    "nextCursor"?: string;
    "requests"?: Array<CommunityJoinRequest>;
};
/** Returned by GET /chat/communities/{community_id}/members. */
export type CommunityMembersPage = {
    "count"?: number;
    "members"?: Array<ListCommunityMembersResponse>;
    "nextCursor"?: string;
};
/** Sent by POST /chat/communities/{community_id}/report. */
export type CommunityReportRequest = {
    "details"?: string;
    "reason"?: "spam" | "harassment" | "violence" | "sexual_content" | "child_safety" | "false_information";
};
/** Returned by POST /chat/communities, PATCH /chat/communities/{community_id}, PUT /chat/communities/{community_id}/owner. */
export type CommunityResponse = {
    /** AppID is the game the community is about, or null. */
    "appId"?: string | null;
    "coverUrl"?: string;
    "iconUrl"?: string;
    "id"?: string;
    /** IsOfficial is true for the community a game points at as its official one (apps.official_community_id). */
    "isOfficial"?: boolean;
    "joinPolicy"?: "open" | "invite_only";
    "name"?: string;
    "ownerUserId"?: string;
    "visibility"?: "public" | "private";
};
/** Part of ListCommunityMembersResponse. */
export type CommunityRoleSummary = {
    "color"?: string;
    /** Icon is one of the role editor's icons, or null when the role has none. */
    "icon"?: string | null;
    "id"?: string;
    "name"?: string;
};
/** Returned by GET /chat/communities/{community_id}/stats. */
export type CommunityStatsResponse = {
    "lastActiveAt"?: string | null;
    "messagesPerDay"?: number;
    "previousMessagesPerDay"?: number;
    "reportsCount"?: number;
};
/** Sent by POST /chat/communities/{community_id}/images/complete. */
export type CompleteCommunityImageRequest = {
    "imageId"?: string;
};
/** Sent by POST /users/me/images/complete. */
export type CompleteUserImageRequest = {
    "imageId"?: string;
};
/** Sent by POST /auth/confirm-forgot-password. */
export type ConfirmForgotPasswordRequest = {
    "confirmationCode"?: string;
    "newPassword"?: string;
    /** Username allows the username or email */
    "username"?: string;
};
/** Sent by POST /auth/reenable/confirm. */
export type ConfirmReenableRequest = {
    /** Code is the one POST /auth/reenable emailed. */
    "code": string;
    /** Ticket is the reenableTicket a refused sign-in answered with. */
    "ticket": string;
};
/** Sent by POST /auth/signup/confirm. */
export type ConfirmValidationCodeRequest = {
    "email"?: string;
    "secret"?: string;
    "token"?: string;
};
/** Part of RewardClaimResponse. */
export type Confirmation = "client_reported" | "server_confirmed";
/** Sent by POST /users/me/age-gate/verification/connect-id. */
export type ConnectIDVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
export type ConsumeItemResponse = {
    /** EventID is the journal entry of the consumption. */
    "eventId"?: string;
    "itemRef"?: string;
    /** Remaining is the balance after the consumption. */
    "remaining"?: number;
    /** Revision is the revision of the game's inventory after the consumption, the value the inventory read answers for the same records. */
    "revision"?: string;
};
/** Sent by POST /chat/communities/{community_id}/channels. */
export type CreateChannelRequest = {
    "category"?: string;
    "name"?: string;
    "position"?: number;
};
/** Returned by POST /chat/communities/{community_id}/channels. */
export type CreateChannelRow = {
    "category"?: string;
    "channelType"?: string;
    "createdByUserId"?: string;
    "id"?: string;
    "name"?: string;
    "position"?: number;
};
/** Sent by POST /chat/communities/{community_id}/images. */
export type CreateCommunityImageRequest = {
    "contentType"?: string;
    "fileExt"?: string;
    "imageType"?: "icon" | "cover";
};
/** Sent by POST /chat/communities/{community_id}/invites. */
export type CreateCommunityInviteRequest = {
    "assignedRoles"?: Array<string>;
    "expiresAt"?: string;
    "targetUserId"?: string;
    "usesAllowed"?: number;
};
/** Sent by POST /chat/communities. */
export type CreateCommunityRequest = {
    /** AppID is the published game the community is about, if any. */
    "appId"?: string | null;
    "joinPolicy"?: "open" | "invite_only";
    "name"?: string;
    /** Visibility is required. JoinPolicy defaults to open for public and invite_only for private. */
    "visibility": "public" | "private";
};
/** Sent by POST /chat/communities/{community_id}/groups, PATCH /chat/communities/{community_id}/groups/{group_id}. */
export type CreateGroupRequest = {
    "color"?: string;
    /** Icon is the emoji shown beside the names of the group's members: a standard emoji's character, or the id of an emoji the editor owns. On update, leaving it out or sending null keeps the current one and "" removes it. */
    "icon"?: string | null;
    "name"?: string;
};
/** Sent by POST /auth/handoff. */
export type CreateHandoffRequest = {
    "codeChallenge"?: string;
    /** CodeChallengeMethod must be S256. */
    "codeChallengeMethod"?: string;
    /** EnvironmentID is the public Environment ID. Send this or integrationId. */
    "environmentId"?: string;
    /** IntegrationID is the deprecated name for environmentId. If both are sent, the values must match. */
    "integrationId"?: string;
    "redirectUri"?: string;
    "state"?: string;
};
/** Returned by POST /auth/handoff. */
export type CreateHandoffResponse = {
    "code"?: string;
    "expiresAt"?: string;
    "redirectUri"?: string;
    "state"?: string;
};
/** Returned by POST /chat/communities/{community_id}/images, POST /users/me/images. */
export type CreateImageItemResponse = {
    "contentDisposition"?: string;
    "contentType"?: string;
    "fileName"?: string;
    "id"?: string;
    "presignedUrl"?: string;
};
/** Sent by POST /games/{game_id}/sessions. */
export type CreateRequest = {
    /** AdmissionID makes a retried create return the first answer. */
    "admissionId"?: string;
    "allowMixedAges"?: boolean;
    /** ConnectionID is the caller's game socket, from its auth.success. */
    "connectionId"?: string;
    /** JoinPayload is handed to every guest on join, at most 512 bytes. */
    "joinPayload"?: string | null;
    "maxMembers"?: number;
    "metadata"?: Record<string, string>;
    "requireRelay"?: boolean;
    /** ResumeToken is 32 random bytes as unpadded base64url, kept by the SDK to resume the participation from a new socket. */
    "resumeToken"?: string;
    "visibility"?: "public" | "friends" | "private";
};
/** Returned by POST /games/{game_id}/sessions. */
export type CreateResponse = {
    /** ChatChannelID identifies the automatic global chat every participant joins. The game defines its global chats; this one remains so a session still has the chat every member is in. */
    "chatChannelId"?: string;
    "joinCode"?: string | null;
    "participationId"?: string;
    "relayPolicy"?: string;
    "sessionId"?: string;
    "state"?: string;
};
/** Sent by POST /permissions/{resource_id}/roles. */
export type CreateRoleRequest = {
    "color"?: string;
    /** Icon is one of the role editor's icons (listed in docs/features/permissions.md), or null or "" for none. */
    "icon"?: string | null;
    "name"?: string;
    "permissions"?: Array<Permission>;
};
/** Sent by POST /users/me/images. */
export type CreateUserImageRequest = {
    "contentType"?: string;
    "fileExt"?: string;
    "imageType"?: "profile" | "background";
};
/** Sent by POST /users/me/age-gate/verification/credit-card. */
export type CreditCardVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
/** Returned by GET /users/me, PATCH /users/me. */
export type CurrentUserSessionResponse = {
    /** ConsentRetryAt is set while a failed parental consent locks the account and no retry is waiting for the parent: when POST /users/me/age-gate/challenge/retry becomes possible. Absent otherwise. */
    "consentRetryAt"?: string;
    "displayName"?: string;
    "email"?: string;
    "id"?: string;
    /** Legal lets the client catch an unsigned or superseded document on a call it already makes, rather than paying for a check on every request. */
    "legal"?: Standing;
    "profileImageUrl"?: string;
    "username"?: string;
};
/** Sent by POST /users/me/age-gate/verification/custom. */
export type CustomAgeVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "scenarioId"?: string;
    "subject"?: VerificationSubject;
};
/** Part of MessageEvent, MessageResponse. */
export type CustomEmoji = {
    /** ID is the platform emoji's id, the one its <:name:id> token writes. */
    "id": string;
    /** ImageURL is where the emoji's image is drawn from. */
    "imageUrl": string;
    "name": string;
};
/** Returned by POST /chat/me/{user_id}. */
export type DM = {
    "channelId"?: string;
    "friend"?: DMMember;
    "readOnly"?: boolean;
};
/** Returned by GET /chat/me. */
export type DMListing = {
    "channelId"?: string;
    "friend"?: DMMember;
    /** HasUnread is whether the newest visible message is past the caller's read marker. */
    "hasUnread"?: boolean;
    /** LastMessageAt is when the newest visible message was sent; null before the first one. */
    "lastMessageAt"?: string | null;
    "readOnly"?: boolean;
};
/** Part of DM, DMListing. */
export type DMMember = {
    "id"?: string;
    "leftAt"?: string;
    "user"?: Summary;
};
/** Returned by GET /users/me/data-export/download. */
export type DataExportDownloadResponse = {
    "expiresAt"?: string;
    "url"?: string;
};
/** Part of DataExportStatusResponse. */
export type DataExportResponse = {
    /** ExpiresAt is when a ready archive is deleted. */
    "expiresAt"?: string | null;
    "id"?: string;
    "readyAt"?: string | null;
    "requestedAt"?: string;
    "sizeBytes"?: number | null;
    "status"?: "queued" | "building" | "ready" | "expired" | "failed";
};
/** Returned by GET /users/me/data-export, POST /users/me/data-export. */
export type DataExportStatusResponse = {
    /** Downloadable is the newest archive that can still be downloaded, the one /download links, or null when there is none. It can be older than export while a newer request is queued, building or failed. */
    "downloadable"?: DataExportResponse | null;
    "export"?: DataExportResponse | null;
    "nextAllowedAt"?: string | null;
};
/** Error body of POST /users/me/data-export. */
export type DataExportTooSoonErrorResponse = {
    "code"?: ErrorCode;
    "message"?: string;
    "nextAllowedAt"?: string;
    /** Permission names the feature an age refusal is about. On player_opt_in_required, the client sends it to POST /users/me/age-gate/enable-feature. Absent on other errors. */
    "permission"?: string;
    /** Reason says which of the code's causes this response had. Only invalid_handoff_request sets it, and it is absent otherwise. Branch on code; use reason to name the fix, and accept a value you do not know. */
    "reason"?: string;
    "requestId"?: string;
    "status"?: number;
};
/** Sent by POST /games/{game_id}/sessions/{session_id}/chats. */
export type DeclareChatRequest = {
    /** Key names a global chat the game defines. Required when kind is global, and only then. */
    "key"?: string;
    /** Kind is "member" when omitted, or "global" when the host defines a global chat. */
    "kind"?: string;
    /** MemberUserIDs are a member chat's members: 2 to 16 current participants of the session, each once, the caller among them. A global chat sends none. */
    "memberUserIds"?: Array<string>;
};
/** Returned by POST /games/{game_id}/sessions/{session_id}/chats. */
export type DeclareChatResponse = {
    /** ChatChannelID is the chat's channel: send, read and report on it as on the session's global chat. */
    "chatChannelId"?: string;
    /** Key is set only on a game-defined global chat. */
    "key"?: string;
    "kind": string;
    /** MemberUserIDs lists the players the chat was declared with, in user ID order. */
    "memberUserIds"?: Array<string>;
};
/** Returned by GET /permissions/definitions. */
export type Definition = {
    "description"?: string;
    "permission"?: Permission;
    "scope"?: "community" | "studio" | "app";
};
/** Returned by PUT /users/me/disable. */
export type DisableAccountResponse = {
    /** DeleteAfter is when the account is deleted, unless it is re-enabled first. */
    "deleteAfter"?: string;
};
/** Returned by GET /users/me/disable/preview. */
export type DisablePreviewResponse = {
    "studios"?: Array<StudioOutcome>;
};
/** Returned by GET /legal/{type}. */
export type DocumentResponse = {
    "publishedAt"?: string;
    "type"?: string;
    "url"?: string;
    "version"?: string;
};
/** Part of Standing. */
export type DocumentState = {
    "accepted"?: boolean;
    "acceptedVersion"?: string;
    "currentVersion"?: string;
    "url"?: string;
};
/** Sent by PATCH /chat/messages. */
export type EditMessageRequest = {
    "content"?: string;
    "messageId"?: string;
};
/** Part of NotificationsSettings. */
export type EmailNotifications = {
    "marketing_opt_in"?: boolean;
    "security_alerts"?: boolean;
    "weekly_active_summary"?: boolean;
};
/** Part of CommunityGroupSummary, GroupResponse, Pack, and 2 more. */
export type Emoji = {
    "id"?: string | null;
    "imageUrl"?: string | null;
    "name"?: string;
};
/** Sent by POST /users/me/age-gate/enable-feature. */
export type EnableFeatureRequest = {
    "permission": string;
};
/** Part of RunResult. */
export type EngineSnapshot = {
    "adapter"?: string;
    "category"?: string;
    "confidence"?: number;
    "matchedIndicators"?: Array<string>;
    "mode"?: string;
    "name"?: string;
    "rationale"?: string;
    "severity"?: string;
    "signalSummary"?: string;
    "version"?: string;
};
/** Part of AccountEntitlementsResponse. */
export type EntitlementResponse = {
    "code"?: string;
    /** FounderNumber is the account's "Founder No.", given in the order accounts became founders. Only the founder entitlement carries it. */
    "founderNumber"?: number;
    "kind"?: string;
    /** Source is haiven for what Haiven gave the player, and game for an item a game defined or lists for access. A game may grant and spend only its own game records, by the rights its studio set. */
    "source"?: "haiven" | "game";
    "state"?: string;
    "validFrom"?: string;
    "validTo"?: string;
};
/** Part of InviteResponse. */
export type EntityInfo = {
    "about"?: string;
    "backgroundImageUrl"?: string;
    "createdAt"?: string;
    "id"?: string;
    /** IsOfficial marks a game's official community, so an invite to an impostor can't pass for one. Studios never set it. */
    "isOfficial"?: boolean;
    "memberCount"?: number;
    "name"?: string;
    "profileImageUrl"?: string;
};
/** A stable snake_case error discriminator. Clients switch on it and never parse the human-readable message beside it. The listed values are the vocabulary registered for the REST surface at generation time; other surfaces publish a different partition. The set is open: the server may register a new code at any time, so a client must accept, preserve and forward a value it does not recognise rather than discard the value or reject the response. The values are published under x-extensible-enum rather than enum for that reason — a generator that does not understand the extension emits a plain string, which stays open, whereas enum yields a sealed type that breaks on a code minted after the client shipped. */
export type ErrorCode = string;
/** Error body of GET /age-gate/requirements, GET /announcements, GET /announcements/unread, and 204 more. */
export type ErrorResponse = {
    "code"?: ErrorCode;
    "message"?: string;
    /** Permission names the feature an age refusal is about. On player_opt_in_required, the client sends it to POST /users/me/age-gate/enable-feature. Absent on other errors. */
    "permission"?: string;
    /** Reason says which of the code's causes this response had. Only invalid_handoff_request sets it, and it is absent otherwise. Branch on code; use reason to name the fix, and accept a value you do not know. */
    "reason"?: string;
    "requestId"?: string;
    "status"?: number;
};
/** Returned by POST /auth/handoff/exchange. */
export type ExchangeHandoffResponse = {
    "access_token"?: string;
    "chat"?: GameChatBootstrap;
    /** ExpiresIn is the seconds left on the returned bearer. It is set for a web token and null for a game credential, which is durable and has no fixed expiry. Clients must accept both. */
    "expires_in"?: number | null;
    "token_type"?: string;
};
/** Part of StoreApp. */
export type ExternalLink = {
    "label"?: string;
    "link"?: string;
    "type"?: string;
};
/** Part of VerificationOptions. */
export type FacialAgeEstimationOptions = {
    "failIfUnder"?: number;
    "passIfOver"?: number;
};
/** Sent by POST /users/me/age-gate/verification/facial-age-estimation. */
export type FacialAgeEstimationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
/** Part of StoreFront. */
export type FeaturedApp = {
    /** Art is the portrait store art, null until one has passed moderation. */
    "art"?: string;
    /** Featured is whether the app is in the store's hero right now. */
    "featured"?: boolean;
    "heroImage"?: string;
    "id"?: string;
    "isEarlyAccess"?: boolean;
    "name"?: string;
    /** PublishedAt is when the app first went live on Haiven. */
    "publishedAt"?: string;
    "releaseDate"?: string;
    /** ReleaseKind says what ReleaseDate means: tba and coming_soon have no date, year and month are estimates dated the first of their period, and day is the launch date. Only a day that has passed means the game is out. */
    "releaseKind"?: "tba" | "coming_soon" | "year" | "month" | "day";
    "shortDescription"?: string;
    "tags"?: Array<Tag>;
};
/** Sent by POST /auth/sso/result. */
export type FederatedResultRequest = {
    /** Code is the one the callback put in the completion URL. */
    "code"?: string;
    /** Verifier is the secret whose S256 hash started the sign-in. */
    "verifier"?: string;
};
/** Returned by POST /auth/sso/result. */
export type FederatedResultResponse = {
    /** AccessToken and RefreshToken are set for a signed_in outcome. */
    "accessToken"?: string;
    /** ContinuationToken carries a signup or link_required outcome to its next request, which redeems it once. */
    "continuationToken"?: string;
    "email"?: string;
    /** Outcome says what the client does next. - signed_in: the player is signed in. AccessToken and RefreshToken are set, and the refresh cookie with them, as POST /auth/login does. - signup: a new player, who finishes with POST /auth/signup. - link_required: the email belongs to a password account. POST /auth/login with that account's password links the provider and signs in. */
    "outcome"?: "signed_in" | "signup" | "link_required";
    /** Provider and Email are the provider's and the email it gave, for a signup or link_required outcome. */
    "provider"?: "google" | "apple";
    "refreshToken"?: string;
};
export type FeedbackRequest = {
    "label"?: string;
};
export type FeedbackResult = {
    "label"?: string;
    "runId"?: string;
    "saved"?: boolean;
};
/** Part of UserFeedbackRequest. */
export type FeedbackScreenshot = {
    "fileName"?: string;
    "rawContent"?: string;
};
/** Returned by GET /chat/channels/{channel_id}/messages. */
export type FetchMessagesResponse = {
    "count"?: number;
    "messages"?: Array<MessageResponse>;
    "nextCursor"?: string;
};
/** Sent by POST /auth/forgot-password. */
export type ForgotPasswordRequest = {
    "username"?: string;
};
/** Returned by GET /users/me/friends. */
export type FriendListing = {
    "avatarFrame"?: string;
    "createdAt"?: string;
    "displayName"?: string;
    "favorite"?: boolean;
    "friendId"?: string;
    "id"?: string;
    /** LastSeenAt is when the friend last appeared to go offline. It is null while they show as online, away or busy, when their presence can't be read, and for anyone who hasn't gone offline since it started being kept. */
    "lastSeenAt"?: string | null;
    "presence"?: PresenceMessage;
    "profileImageUrl"?: string;
    "sortOrder"?: number;
    "username"?: string;
};
/** Sent by PATCH /users/me/friends/{relationship_id}/settings. */
export type FriendOptions = {
    "favorite"?: boolean;
    "sortOrder"?: number;
};
/** Returned by GET /users/me/friends/requests, GET /users/me/friends/requests/pending. */
export type FriendRequest = {
    "avatarFrame"?: string;
    "createdAt"?: string;
    "displayName"?: string;
    "friendId"?: string;
    "id"?: string;
    "profileImageUrl"?: string;
    "username"?: string;
};
/** Returned by GET /games/{game_id}/access. */
export type GameAccessResponse = {
    /** Access is true when the caller may launch the game. */
    "access"?: boolean;
    /** Basis names why; null when there is no access. */
    "basis"?: "free" | "purchase" | "granted" | "subscription" | null | null;
    /** Permanent is true when the access has no end. */
    "permanent"?: boolean;
    /** RefundHold is true while a refund of the purchase is pending. It is always false until the refund hold exists. */
    "refundHold"?: boolean;
    /** ValidTo is when time-limited access ends; null when it is permanent or there is none. Phase 1 never sends a time-limited answer. */
    "validTo"?: string | null;
};
/** Part of ExchangeHandoffResponse, HandoffCredential. */
export type GameChatBootstrap = {
    "channels"?: Array<GameChatChannel>;
    "communityId"?: string;
    "defaultChannelId"?: string;
    "state"?: string;
};
/** Part of GameChatBootstrap. */
export type GameChatChannel = {
    "id"?: string;
    "name"?: string;
};
/** Part of GameCredentialsResponse. */
export type GameCredentialResponse = {
    /** AppID is the game's public App ID. */
    "appId"?: number;
    "credentialId"?: string;
    "expiresAt"?: string | null;
    "gameTitle"?: string;
    "integrationId"?: string;
    "issuedAt"?: string;
    "revokedAt"?: string | null;
    /** SignedOutAt is when the account logged out of its games, for a credential issued before then: the game is signed out, not live. */
    "signedOutAt"?: string | null;
};
/** Returned by GET /users/me/game-credentials. */
export type GameCredentialsResponse = {
    "items"?: Array<GameCredentialResponse>;
};
/** Returned by POST /users/me/age-gate/challenge/generate-otp. */
export type GenerateOTPResponse = {
    "expiresAt"?: string;
    "otp"?: string;
};
/** Part of Roster. */
export type GlobalChat = {
    "chatChannelId"?: string;
    /** Key is the name the game gave this chat. */
    "key"?: string;
};
export type GrantItemResponse = {
    /** EventID names the grant: the journal entry of a consumable, the grant of a durable item, or the request itself when the player already held it. */
    "eventId"?: string;
    "itemRef"?: string;
    /** Quantity is the balance after the grant, or 1 for a durable item. */
    "quantity"?: number;
    /** Revision is the revision of the game's inventory after the grant, the value the inventory read answers for the same records. */
    "revision"?: string;
};
/** Returned by GET /chat/communities/{community_id}/groups, POST /chat/communities/{community_id}/groups, PATCH /chat/communities/{community_id}/groups/{group_id}. */
export type GroupResponse = {
    "color"?: string;
    "communityId"?: string;
    "createdAt"?: string;
    /** Icon is the group's emoji, or null when the group has none. */
    "icon"?: Emoji | null;
    "id"?: string;
    "name"?: string;
    "updatedAt"?: string;
};
/** Returned by GET /auth/handoff/credential. */
export type HandoffCredential = {
    "accessToken"?: string;
    "chat"?: GameChatBootstrap;
    /** ExpiresAt is when the returned bearer expires. It is set for a web token and null for a game credential, which is durable and has no fixed expiry. Clients must accept both. */
    "expiresAt"?: string | null;
    "tokenType"?: string;
};
/** Returned by GET /auth/handoff/config. */
export type HandoffEntry = {
    "completion"?: string;
    "displayName"?: string;
    /** EnvironmentID is the public Environment ID for this handoff. */
    "environmentId"?: string;
    "instructions"?: string;
    "instructionsId"?: string;
    /** IntegrationID is the deprecated name for environmentId and carries the same value. */
    "integrationId"?: string;
    "redirectUri"?: string;
};
/** Sent by POST /users/me/age-gate/verification/id. */
export type IDVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
/** Sent by POST /sdk/analytics/events. */
export type IngestAnalyticsRequest = {
    "context"?: AnalyticsContext;
    "events"?: Array<AnalyticsEvent>;
};
/** Returned by POST /sdk/analytics/events. */
export type IngestAnalyticsResponse = {
    /** Accepted counts events stored for the first time, plus events accepted only to discard. Those are legacy player-action types, and any non-Essential event from an account the minor floor applies to. A discarded event counts again on every retry. It was not stored, so it is not a duplicate. */
    "accepted"?: number;
    /** Duplicate counts events already stored by an earlier attempt. */
    "duplicate"?: number;
    "rejected"?: Array<AnalyticsRejection>;
};
/** Returned by GET /users/me/interests, PATCH /users/me/interests. Sent by PATCH /users/me/interests. */
export type Interests = {
    "community"?: boolean;
    "develop"?: boolean;
    "influence"?: boolean;
    "play"?: boolean;
};
/** Part of InventoryResponse. */
export type InventoryItemResponse = {
    /** AppID is the public App ID of the game an item of source game belongs to. Only a web bearer gets it. */
    "appId"?: number;
    /** Consumable is whether quantity is a balance the game spends. A durable item has quantity 1. */
    "consumable"?: boolean;
    /** ConsumeAccess is who may spend a consumable: the game client, or only the game server. Only a game credential gets it, on a consumable; the SDK spends a consumable offline only when its snapshot says client. */
    "consumeAccess"?: "client" | "server";
    /** Kind is the item's kind, such as avatar_frame or game_item. Only a web bearer gets it. */
    "kind"?: string;
    "quantity"?: number;
    "ref"?: string;
    /** Source is haiven for what Haiven gave the player, and game for an item a game defined or lists for access. A game may grant and spend only its own game items, by the rights its studio set. */
    "source"?: "haiven" | "game";
};
/** Returned by GET /users/me/inventory. */
export type InventoryResponse = {
    "items"?: Array<InventoryItemResponse>;
    /** Revision names the records of a game's answer and is also its ETag. A game compares it only for equality. A web bearer does not get it. */
    "revision"?: string;
    /** Snapshot is the signed offline copy of a game's answer, a JWS with typ haiven-offline+jwt. It is left out while the deployment's offline inventory snapshot is off, and for a web bearer. */
    "snapshot"?: string;
};
/** Sent by POST /games/{game_id}/sessions/{session_id}/invites. */
export type InviteRequest = {
    "userId"?: string;
};
/** Returned by GET /chat/communities/{community_id}/invites, POST /chat/communities/{community_id}/invites, GET /invites/{code}, and 1 more. */
export type InviteResponse = {
    "assignedRoles"?: Array<string>;
    "code"?: string;
    "community"?: EntityInfo;
    "createdAt"?: string;
    "createdBy"?: UserInfo | null;
    "expiresAt"?: string;
    "issuedByPlatform"?: boolean;
    "studio"?: EntityInfo;
    "target"?: UserInfo;
    "useCount"?: number;
    "usesAllowed"?: number;
};
export type ItemQuantityRequest = {
    /** Quantity is how many to grant or spend, 1 to 1000000. A grant of a durable item takes 1. */
    "quantity": number;
};
/** Sent by POST /games/{game_id}/sessions/{session_id}/members. */
export type JoinRequest = {
    "admissionId"?: string;
    "connectionId"?: string;
    /** JoinCode is the six-character code of a private session, or null. */
    "joinCode"?: string | null;
    "resumeToken"?: string;
};
/** Returned by POST /games/{game_id}/sessions/{session_id}/members. */
export type JoinResponse = {
    /** ChatChannelID identifies the automatic global chat every participant joins. */
    "chatChannelId"?: string;
    "hostUserId"?: string;
    "joinPayload"?: string | null;
    "participationId"?: string;
    "relayPolicy"?: string;
    "sessionId"?: string;
    "state"?: string;
};
/** Sent by POST /users/me/age-gate/verification/jurisdiction-appeal. */
export type JurisdictionAppealRequest = {
    "claimedJurisdiction"?: string;
    "options"?: VerificationOptions;
};
/** Returned by GET /public/offline/keys. */
export type KeysResponse = {
    /** KeySet is a JWS signed by a Haiven root key over the public signing keys, or null when both offline snapshots are off. */
    "keySet"?: string | null;
};
/** Part of CommunityMembersPage. */
export type ListCommunityMembersResponse = {
    "avatarFrame"?: string;
    "displayName"?: string;
    "groups"?: Array<CommunityGroupSummary>;
    "joinedAt"?: string;
    "presence"?: PresenceMessage;
    "profileImageUrl"?: string;
    "roles"?: Array<CommunityRoleSummary>;
    "userId"?: string;
};
/** Part of StudioProfileResponse. */
export type ListExternalLinks = {
    "id"?: string;
    "label"?: string;
    "link"?: string;
    "linkType"?: string;
};
/** Returned by GET /users/me/emoji. */
export type ListResponse = {
    "packs"?: Array<Pack>;
};
/** Returned by GET /users/me/sessions. */
export type ListSessionsResponse = {
    "sessions"?: Array<SessionResponse>;
};
/** Part of SessionList. */
export type ListedSession = {
    "hostUserId"?: string;
    "maxMembers"?: number;
    "memberCount"?: number;
    "metadata"?: Record<string, string>;
    "relayPolicy"?: string;
    "sessionId"?: string;
    "state"?: string;
    "visibility"?: string;
};
/** Part of AgeGateStatus. */
export type LockedFeature = {
    "code": ErrorCode;
    "permission": string;
};
/** Sent by POST /auth/login. */
export type LoginRequest = {
    /** ContinuationToken is set only to link an SSO sign-in that ended in link_required. The provider is linked once the password is right. */
    "continuationToken"?: string;
    "password"?: string;
    "session"?: string;
    /** Username is the account's username or email */
    "username"?: string;
};
/** Returned by POST /auth/challenge, POST /auth/login, POST /auth/refresh. */
export type LoginResponse = {
    "accessToken"?: string;
    "challenge"?: ChallengeInfo;
    "refreshToken"?: string;
};
/** Part of Roster. */
export type MemberChat = {
    /** ChatChannelID is the chat's channel: send, read and report on it as on the session's global chat. */
    "chatChannelId"?: string;
    /** MemberUserIDs lists the players the chat was declared with, in user ID order. */
    "memberUserIds"?: Array<string>;
};
/** Returned by DELETE /chat/messages/{message_id}. Part of MessageSubmission. */
export type MessageEvent = {
    "author"?: Summary;
    "authorId"?: string;
    "channelId"?: string;
    "clientMessageId"?: string;
    "content"?: string;
    "createdAt"?: string;
    /** CustomEmoji is the platform emoji Content writes as <:name:id>. */
    "customEmoji"?: Array<CustomEmoji>;
    "id"?: string;
    "parentMessageId"?: string;
    "updatedAt"?: string;
};
/** Sent by POST /chat/messages/{message_id}/report. */
export type MessageReportRequest = {
    "details"?: string;
    "reason"?: "spam" | "harassment" | "violence" | "sexual_content" | "child_safety" | "false_information";
};
/** Part of FetchMessagesResponse. */
export type MessageResponse = {
    "author"?: Summary;
    "authorId"?: string;
    "channelId"?: string;
    "content"?: string;
    "createdAt"?: string;
    /** CustomEmoji is the platform emoji Content writes as <:name:id>. A token whose id is not here names an emoji that no longer exists. */
    "customEmoji"?: Array<CustomEmoji>;
    "id"?: string;
    "lastReplyTime"?: unknown;
    "parentMessageId"?: string;
    /** Reactions is each emoji on the message as the reader sees it. */
    "reactions"?: Array<Reaction>;
    "replyCount"?: number;
    "updatedAt"?: string;
    "userReplyIds"?: Array<string>;
};
/** Returned by POST /chat/messages, PATCH /chat/messages. */
export type MessageSubmission = {
    "message"?: MessageEvent;
    "moderationState"?: ModerationState;
};
/** Part of MessageSubmission. */
export type ModerationState = "pending" | "allowed" | "warned" | "review_pending" | "hidden" | "blocked";
/** Returned by GET /motd. */
export type Motd = {
    "body"?: string;
    /** EndsAt is absent while the message runs until an admin deactivates it. */
    "endsAt"?: string;
    "id"?: string;
    "startsAt"?: string;
    "title"?: string;
    /** URL is an absolute https link for the message's call to action. */
    "url"?: string;
};
/** Returned by GET /notifications/unread. Part of OnLoadResponse. */
export type Notification = {
    "body"?: string;
    "createdAt"?: string;
    "data"?: Array<number>;
    "id"?: string;
    "isRead"?: boolean;
    "kind"?: string;
    "title"?: string;
    "updatedAt"?: string;
    "userId"?: string;
    "variety"?: string;
};
/** Part of UserSettingsData. */
export type NotificationsSettings = {
    "email_notifications"?: EmailNotifications;
    "push_notifications"?: PushNotifications;
};
/** Returned by GET /notifications. */
export type OnLoadResponse = {
    "notifications"?: Array<Notification>;
    "unread"?: Array<Notification>;
};
/** Error body of PUT /users/me/disable. */
export type OwnedCommunitiesErrorResponse = {
    "code"?: ErrorCode;
    "communities"?: Array<OwnedCommunity>;
    "message"?: string;
    /** Permission names the feature an age refusal is about. On player_opt_in_required, the client sends it to POST /users/me/age-gate/enable-feature. Absent on other errors. */
    "permission"?: string;
    /** Reason says which of the code's causes this response had. Only invalid_handoff_request sets it, and it is absent otherwise. Branch on code; use reason to name the fix, and accept a value you do not know. */
    "reason"?: string;
    "requestId"?: string;
    "status"?: number;
};
/** Part of OwnedCommunitiesErrorResponse. */
export type OwnedCommunity = {
    "id"?: string;
    "name"?: string;
};
/** Part of ListResponse. */
export type Pack = {
    "emoji"?: Array<Emoji>;
    "id"?: string;
    "name"?: string;
};
/** Returned by POST /users/me/age-gate/parent-link/cancel. */
export type ParentLinkCancelResponse = {
    "cancelled"?: boolean;
};
/** Sent by POST /users/me/age-gate/parent-link/invite. */
export type ParentLinkInviteRequest = {
    "locale"?: string;
    "parentEmail"?: string;
    "playerName"?: string;
};
/** Returned by POST /users/me/age-gate/parent-link/invite. */
export type ParentLinkInviteResponse = {
    "sent"?: boolean;
};
/** Returned by GET /users/me/age-gate/parent-link/status. */
export type ParentLinkStatus = {
    "status"?: string;
};
/** Part of CreateRoleRequest, Definition, UpdateRoleRequest. */
export type Permission = "community.edit" | "community.manage_roles" | "community.manage_groups" | "community.manage_members" | "community.manage_channels" | "community.invite_members" | "community.manage_messages" | "community.view_insights" | "channel.send_message" | "studio.edit" | "studio.manage_app" | "studio.manage_roles" | "studio.manage_members" | "studio.invite_members" | "studio.manage_keys" | "app.edit" | "app.upload_build" | "app.view_sdk" | "app.manage_integrations" | "app.manage_server_keys" | "app.manage_rewards" | "app.manage_items" | "app.manage_pricing" | "app.manage_roles";
/** Part of RewardEligibilityResponse. */
export type PlayerStatus = {
    /** Code names the status. It is an open vocabulary: the server sends only the codes listed here, and a client keeps, logs and forwards a code it does not know. */
    "code"?: string;
    /** Since is when the player first held the status at this tier. */
    "since"?: string;
    /** Tier is the highest tier the player holds, or null for a status without tiers. Each status documents its own tiers in docs/features/rewards.md. */
    "tier"?: string | null;
};
/** Part of UserSettingsData. */
export type PreferenceSettings = {};
/** Returned by GET /users/me/presence. Part of FriendListing, ListCommunityMembersResponse, PublicUserProfileResponse, and 1 more. */
export type PresenceMessage = {
    "availability"?: Availability;
    "status"?: Status;
    "userId"?: string;
};
/** Part of UserSettingsData. */
export type PrivacySettings = {
    "profile"?: Profile;
};
/** Part of PrivacySettings. */
export type Profile = {
    "bio"?: string;
    "general"?: "public" | "friends" | "private";
    "help_improve"?: boolean;
    "mutual_friends"?: string;
    "mutual_games"?: string;
    "recent_accolades"?: string;
    "show_activity"?: string;
    "show_online_status"?: boolean;
};
/** Part of PublicUserProfileResponse. */
export type ProfileStudio = {
    "id"?: string;
    "name"?: string;
    "profileImageUrl"?: string;
    "slug"?: string;
};
/** Returned by GET /chat/communities/discovery. */
export type PublicCommunitiesListResponse = {
    /** ActiveNowCount is how many members are online, away or busy right now; invisible ones are left out. */
    "activeNowCount"?: number;
    /** AppID is the game the community is about, or null. */
    "appId"?: string | null;
    "coverUrl"?: string;
    "createdAt"?: string;
    "iconUrl"?: string;
    "id"?: string;
    /** IsOfficial is true for the community a game points at as its official one (apps.official_community_id). */
    "isOfficial"?: boolean;
    /** JoinPolicy is invite_only for a community that can be neither joined nor previewed from here. */
    "joinPolicy"?: "open" | "invite_only";
    /** JoinRequested is true once the caller has asked to join, until they may ask again. */
    "joinRequested"?: boolean;
    /** LastActiveAt is when a public channel last had a visible message; null if none has. */
    "lastActiveAt"?: string | null;
    "memberCount"?: number;
    "name"?: string;
};
/** Part of StudioProfileResponse. */
export type PublicStudioApp = {
    "heroImageUrl"?: string;
    "isEarlyAccess"?: boolean;
    "longDescription"?: string;
    "name"?: string;
    "releaseDate"?: string;
    "releaseKind"?: "tba" | "coming_soon" | "year" | "month" | "day";
    "shortDescription"?: string;
    "squareImageUrl"?: string;
    "tags"?: Array<PublicStudioAppTag>;
};
/** Part of PublicStudioApp. */
export type PublicStudioAppTag = {
    "id"?: string;
    "name"?: string;
};
/** Returned by GET /public/users/{username}. */
export type PublicUserProfileResponse = {
    "avatarFrame"?: string;
    "bio"?: string;
    "createdAt"?: string;
    "displayName"?: string;
    "headline"?: string;
    "id"?: string;
    "mutualFriends"?: Array<Summary>;
    "presence"?: PresenceMessage;
    "profileBannerUrl"?: string;
    "profileImageUrl"?: string;
    "studios"?: Array<ProfileStudio>;
    "username"?: string;
    "visibility"?: "public" | "friends" | "private";
};
/** Returned by POST /subscriptions/me/purchases, POST /subscriptions/me/purchases/{purchase_intent_id}/pay. Part of SubscriptionState. */
export type Purchase = {
    "acceptBefore"?: string;
    "fundingOfferCode"?: string;
    "id"?: string;
    "kind"?: string;
    "periodEnd"?: string;
    "periodStart"?: string;
    "priceCredits"?: number;
    "spendRequested"?: boolean;
    "state"?: string;
};
/** Part of NotificationsSettings. */
export type PushNotifications = {
    "achievements_unlocked"?: boolean;
    "friend_requests"?: boolean;
    "game_invites"?: boolean;
    "game_updates"?: boolean;
    "mentions"?: boolean;
    "messages"?: boolean;
};
/** Part of MessageResponse. */
export type Reaction = {
    "count"?: number;
    "emoji"?: Emoji;
    /** Me is whether the reader reacted with this emoji. */
    "me"?: boolean;
    /** Users is the first people to react with this emoji, oldest first, at most ten. */
    "users"?: Array<Reactor>;
};
/** Part of Reaction. */
export type Reactor = {
    "displayName"?: string;
    "id"?: string;
};
/** Sent by POST /auth/reenable. */
export type ReenableRequest = {
    /** Ticket is the reenableTicket a refused sign-in answered with. */
    "ticket": string;
};
/** Returned by GET /users/me/referrals. */
export type ReferralResponse = {
    "code"?: string;
};
/** Sent by POST /auth/logout, POST /auth/refresh. */
export type RefreshRequest = {
    "refreshToken"?: string;
};
/** Part of AnalyticsRejection. */
export type RejectReason = "invalid_event_id" | "unknown_type" | "invalid_occurred_at" | "invalid_analytics_session_id" | "invalid_properties";
/** Returned by DELETE /users/me/friends/{relationship_id}. */
export type RemovedFriend = {
    "friendId"?: string;
};
/** Sent by POST /users/me/report. */
export type ReportRequest = {
    "details"?: string;
    "reason"?: "spam" | "harassment" | "violence" | "sexual_content" | "child_safety" | "false_information";
    "reportedId"?: string;
};
/** Sent by POST /sdk/telemetry/errors. */
export type ReportTelemetryErrorRequest = {
    "annotations"?: Array<TelemetryAnnotation>;
    "error"?: TelemetryError;
    "eventId"?: string;
    "occurredAt"?: string;
    "runtime"?: AnalyticsContext;
    "sessionId"?: string;
};
/** Returned by POST /sdk/telemetry/errors. */
export type ReportTelemetryErrorResponse = {
    /** Accepted is true when this attempt stored the report, or when the minor floor discarded it. */
    "accepted"?: boolean;
    /** Duplicate is true when an earlier attempt already stored this eventId. */
    "duplicate"?: boolean;
};
/** Sent by POST /users/me/age-gate/request-access. */
export type RequestAccessRequest = {
    "locale"?: string;
    "parentEmail": string;
};
/** Part of SystemRequirements. */
export type Requirements = {
    "graphics"?: string;
    "memory"?: string;
    "notes"?: string;
    "osDescription"?: string;
    "processor"?: string;
    "storage"?: string;
};
/** Sent by POST /auth/signup/resend-code. */
export type ResendConfirmationCodeRequest = {
    "email"?: string;
    "secret"?: string;
};
/** Returned by POST /auth/signup/resend-code. */
export type ResendConfirmationCodeResponse = {
    "secret"?: string;
};
/** Sent by POST /subscriptions/me/purchases. */
export type ReservePurchaseRequest = {
    "purchaseRevision"?: number;
};
/** Sent by POST /auth/challenge. */
export type RespondToChallengeRequest = {
    "challengeName"?: string;
    /** ContinuationToken is the one login was given, when it was linking an SSO sign-in. The link is made once the challenge is cleared. */
    "continuationToken"?: string;
    "responses"?: Record<string, string>;
    "session"?: string;
    "username"?: string;
};
/** Returned by POST /environments/rewards/claims, POST /environments/rewards/claims/{claim_id}/confirm, POST /integrations/rewards/claims, and 2 more. */
export type RewardClaimResponse = {
    "claimId"?: string;
    "claimedAt"?: string;
    /** Confirmation is client_reported when only the player's client vouched for the claim, server_confirmed once the game's server did. */
    "confirmation"?: Confirmation;
    /** ConfirmedAt is when the game's server confirmed the claim, or null. */
    "confirmedAt"?: string | null;
    "integrationId"?: string;
    "rewardRef"?: string;
    /** Sandbox is true for a test claim kept apart from live rewards. */
    "sandbox"?: boolean;
    /** Status is null for a subscriber claim and the open status code otherwise. */
    "status"?: string | null;
};
/** Returned by GET /users/me/rewards/eligibility. */
export type RewardEligibilityResponse = {
    "asOf"?: string;
    /** Basis names why: active_subscription or no_subscription. */
    "basis"?: Basis;
    /** Eligible is true when the account holds an active Haiven subscription. */
    "eligible"?: boolean;
    /** ProjectionVersion is the entitlement projection version this answer was read at, the same counter GET /users/me/entitlements returns. A game credential does not get it: it counts the whole account, so a game would learn of a purchase in another game. */
    "projectionVersion"?: number;
    /** Sandbox is true for eligibility in a registered sandbox environment. */
    "sandbox"?: boolean;
    /** Statuses are the recognitions the player holds that games may see, such as founder. Empty, never null, when there are none. A status does not make an account eligible. */
    "statuses"?: Array<PlayerStatus>;
    /** SubscriptionValidTo is when the qualifying subscription ends; null when it has no end or there is none. */
    "subscriptionValidTo"?: string | null;
};
/** Returned by GET /permissions/{resource_id}/roles, POST /permissions/{resource_id}/roles, PATCH /permissions/{resource_id}/roles/{role_id}. */
export type Role = {
    "appId"?: string | null;
    "color"?: string | null;
    "communityId"?: string | null;
    "createdAt"?: string;
    "icon"?: string | null;
    "id"?: string;
    "isSystem"?: boolean;
    "name"?: string;
    "permissions"?: Array<string>;
    "studioId"?: string;
    "updatedAt"?: string;
};
/** Returned by GET /games/{game_id}/sessions/{session_id}, PATCH /games/{game_id}/sessions/{session_id}. */
export type Roster = {
    /** ChatChannelID is the session's automatic global chat, which every member is in. */
    "chatChannelId"?: string;
    /** GlobalChats are the global chats the game defined. Empty until it defines one. The automatic chat above is not in this list. */
    "globalChats"?: Array<GlobalChat>;
    "hostUserId"?: string;
    "joinCode"?: string | null;
    "joinPayload"?: string | null;
    "maxMembers"?: number;
    /** MemberChats lists the caller's active member chats, excluding chats declared by a player they blocked. */
    "memberChats"?: Array<MemberChat>;
    "members"?: Array<RosterMember>;
    "metadata"?: Record<string, string>;
    "relayPolicy"?: string;
    "sessionId"?: string;
    "state"?: string;
    "visibility"?: string;
};
/** Part of Roster. */
export type RosterMember = {
    "isHost"?: boolean;
    "participationId"?: string;
    "state"?: string;
    "userId"?: string;
};
export type RunResult = {
    "action"?: string;
    "confidence"?: number;
    "detailsAvailable"?: boolean;
    "durationMs"?: number;
    "engines"?: Array<EngineSnapshot>;
    "errorCode"?: string;
    "fusedSeverity"?: string;
    "id"?: string;
    "matchedRuleId"?: string;
    "policySeverity"?: string;
    "reasonCodes"?: Array<string>;
    "reviewRequired"?: boolean;
    "status"?: string;
};
/** Returned by POST /chat/communities/{community_id}/images/complete, POST /users/me/images/complete. */
export type Scanning = {
    "status"?: "scanning";
};
/** Part of AppMedia. */
export type ScreenshotItem = {
    "displayOrder"?: number;
    "fullPath"?: string;
    "id"?: string;
};
/** Returned by GET /search, GET /store/search, GET /username-taken. */
export type SearchMatchResponse = {
    "match"?: boolean;
    "mode"?: string;
    "query"?: string;
    "queryMS"?: number;
};
/** Sent by POST /users/me/age-gate/challenge/send-email. */
export type SendChallengeEmailRequest = {
    "email"?: string;
    "locale"?: string;
};
/** Sent by POST /chat/messages. */
export type SendMessageRequest = {
    "channelId"?: string;
    "clientMessageId"?: string;
    "content"?: string;
    "parentMessageId"?: string;
};
/** Sent by POST /environments/rewards/claims, POST /integrations/rewards/claims. */
export type ServerClaimRewardRequest = {
    "claimId"?: string;
    "rewardRef"?: string;
    "status"?: string;
    "userId"?: string;
};
/** Part of AgeGateStatus. */
export type SessionInfo = {
    "ageCategory"?: string;
    "ageStatus"?: string;
    "hasApproverEmail"?: boolean;
    "managedBy"?: string;
};
/** Returned by GET /games/{game_id}/sessions. */
export type SessionList = {
    /** Cursor fetches the next page; null on the last one. */
    "cursor"?: string | null;
    "items"?: Array<ListedSession>;
};
/** Part of ListSessionsResponse. */
export type SessionResponse = {
    "client"?: string;
    "createdAt"?: string;
    "current"?: boolean;
    "device"?: string;
    "id"?: string;
    "ip"?: string;
    "os"?: string;
    "userAgent"?: string;
};
/** Sent by POST /users/me/presence/status. */
export type SetStatusRequest = {
    /** Emoji is a standard emoji's character or the id of an emoji the user owns. Empty for none. */
    "emoji"?: string;
    "expiresAt"?: string;
    "text"?: string;
};
/** Sent by POST /users/me/sign-in-methods/password. */
export type SetUpPasswordRequest = {
    /** Email is the account's own address, or a different one verified with validate-email and confirm first. It becomes the account's address. */
    "email"?: string;
    "password"?: string;
};
/** Part of StoreFront. */
export type Shelf = {
    "apps"?: Array<StoreCard>;
    /** Description explains to a player why these games are on the shelf. */
    "description"?: string;
    /** Key names what the shelf is: new_releases (released apps, newest first), early_access, or tag (the apps carrying TagID). The same list, paged, is GET /apps with sort=new and the matching filter. */
    "key"?: "new_releases" | "early_access" | "tag";
    "tagId"?: string;
    "title"?: string;
};
/** Part of SignInMethodsResponse. */
export type SignInIdentity = {
    "email"?: string;
    "provider"?: "google" | "apple";
};
/** Returned by GET /users/me/sign-in-methods. */
export type SignInMethodsResponse = {
    /** HasPassword is whether the account has a username and password sign-in. */
    "hasPassword"?: boolean;
    /** Identities are the Google and Apple identities linked to the account, oldest first. */
    "identities"?: Array<SignInIdentity>;
};
/** Error body of POST /auth/challenge, POST /auth/login, POST /auth/refresh, and 1 more. */
export type SignInRefusedErrorResponse = {
    /** AppealTicket goes to POST /auth/ban-appeal. It comes with a sign-in's account_banned while the ban can still be appealed: before it is appealed, before a temporary ban ends, and before the account's deletion date. It lasts 30 minutes, and is missing when it couldn't be issued: signing in again issues another. */
    "appealTicket"?: string;
    /** Appealed says whether the ban has been appealed: a ban is appealed once. It comes with a sign-in's account_banned, not with a refresh's. */
    "appealed"?: boolean;
    /** BannedUntil is when an account_banned refusal's ban ends. It is missing for a permanent ban, and when the ban's end isn't given. */
    "bannedUntil"?: string;
    "code"?: ErrorCode;
    "message"?: string;
    /** Permanent is true for a permanent ban. With neither it nor bannedUntil, the refusal doesn't say when the ban ends: an SSO sign-in that matched the account's email only, without a verified email, isn't told. */
    "permanent"?: boolean;
    /** Permission names the feature an age refusal is about. On player_opt_in_required, the client sends it to POST /users/me/age-gate/enable-feature. Absent on other errors. */
    "permission"?: string;
    /** Reason says which of the code's causes this response had. Only invalid_handoff_request sets it, and it is absent otherwise. Branch on code; use reason to name the fix, and accept a value you do not know. */
    "reason"?: string;
    /** ReenableTicket goes to POST /auth/reenable and POST /auth/reenable/confirm. It lasts 30 minutes from the sign-in and takes five confirm attempts. It is missing when the account can no longer be re-enabled, and when it couldn't be issued: signing in again issues another. */
    "reenableTicket"?: string;
    "requestId"?: string;
    /** SignInURL replaces the ticket when an SSO sign-in's email matched an account that signs in only with a password. Signing in with the password issues the ticket. */
    "signInUrl"?: string;
    "status"?: number;
};
/** Part of SignupResponse. */
export type SignupChallengeInfo = {
    "childLiteAccessEnabled"?: boolean;
    "oneTimePassword"?: string;
    "otpExpiresAt"?: string;
    "type"?: string;
    "url"?: string;
};
/** Sent by POST /auth/signup. */
export type SignupRequest = {
    /** ContinuationToken is set only for a federated signups provisional identity. Password is ignored when it is set and required when it is not. */
    "continuationToken"?: string;
    "dateOfBirth"?: string;
    "earlyAccessCode"?: string;
    "email"?: string;
    /** EULAVersion and PrivacyPolicyVersion are the documents the signup form displayed. Optional, and never a reason to refuse the account: see recordSignupAcceptance. */
    "eulaVersion"?: string;
    /** Jurisdiction is required by the age-assurance gate: k-ID takes an explicit jurisdiction on every age-gate call, so unlike date of birth it cannot be resolved server-side from anything the server already has. Expected as an ISO 3166-1 alpha-2 country code, optionally suffixed with an ISO 3166-2 region (e.g. "US-CA"). */
    "jurisdiction"?: string;
    /** JurisdictionConfirmed answers a jurisdiction_mismatch: the player has confirmed the jurisdiction despite their IP's country. */
    "jurisdictionConfirmed"?: boolean;
    "marketingOptIn"?: boolean;
    "password"?: string;
    "privacyPolicyVersion"?: string;
    "referralCode"?: string;
    "username"?: string;
};
/** Returned by POST /auth/signup. */
export type SignupResponse = {
    /** AccessToken and RefreshToken are what POST /auth/login returns for the new account. They are null for a federated signup and when the sign-in fails. The account exists either way. */
    "accessToken"?: string | null;
    /** PendingChallenge is set only when k-ID answered signup with a challenge instead of a session -- most often CHALLENGE_PARENTAL_CONSENT, a minor whose account needs a parent's consent before it unlocks. Type says which, since each needs a different screen: a parental-consent challenge is the parent's to complete, any other kind (e.g. CHALLENGE_AGE_GATE_AGE_ASSURANCE) the player's own. Surfacing it here lets the client drive the challenge immediately instead of waiting for GET /users/me/age-gate. */
    "pendingChallenge"?: SignupChallengeInfo;
    "refreshToken"?: string | null;
    "username"?: string;
};
/** Part of CurrentUserSessionResponse. */
export type Standing = {
    "dev"?: DocumentState;
    "privacy"?: DocumentState;
    "user"?: DocumentState;
};
/** Returned by POST /users/me/sign-in-methods/sso/{provider}. */
export type StartFederatedLinkResponse = {
    "redirectUrl"?: string;
};
/** Returned by POST /users/me/presence/status. Part of PresenceMessage. */
export type Status = {
    /** Emoji is null when the status has none. */
    "emoji"?: Emoji | null;
    "expiresAt"?: string;
    "text"?: string;
};
/** Returned by GET /apps/{app_id}. */
export type StoreApp = {
    /** Archived apps keep their page, for players who have them, but are no longer listed or sold. */
    "archived"?: boolean;
    /** Art is the portrait store art, null until one has passed moderation. */
    "art"?: string;
    /** Featured is whether the app is in the store's hero right now. */
    "featured"?: boolean;
    /** Following is whether the caller follows the app for its news. */
    "following"?: boolean;
    "id"?: string;
    "isEarlyAccess"?: boolean;
    "links"?: Array<ExternalLink>;
    "longDescription"?: string;
    "media"?: AppMedia;
    "name"?: string;
    /** PublishedAt is when the app first went live on Haiven. */
    "publishedAt"?: string;
    "publishers"?: Array<string>;
    "releaseDate"?: string;
    /** ReleaseKind says what ReleaseDate means: tba and coming_soon have no date, year and month are estimates dated the first of their period, and day is the launch date. Only a day that has passed means the game is out. */
    "releaseKind"?: "tba" | "coming_soon" | "year" | "month" | "day";
    "shortDescription"?: string;
    "steamId"?: number;
    "studio"?: StoreStudio;
    "systemRequirements"?: Record<string, SystemRequirements>;
    "tags"?: Array<Tag>;
    /** Unlisted apps are not yet published. No list, shelf or search shows them, and only operator-allowlisted drafts have a public page. */
    "unlisted"?: boolean;
    /** Wishlisted is whether the app is on the caller's wishlist. */
    "wishlisted"?: boolean;
};
/** Part of AppMedia. */
export type StoreArtItem = {
    "fullPath"?: string;
    "id"?: string;
};
/** Part of AppPage, Shelf. */
export type StoreCard = {
    /** Art is the portrait store art, null until one has passed moderation. */
    "art"?: string;
    /** Featured is whether the app is in the store's hero right now. */
    "featured"?: boolean;
    "id"?: string;
    "isEarlyAccess"?: boolean;
    "name"?: string;
    /** PublishedAt is when the app first went live on Haiven. */
    "publishedAt"?: string;
    "releaseDate"?: string;
    /** ReleaseKind says what ReleaseDate means: tba and coming_soon have no date, year and month are estimates dated the first of their period, and day is the launch date. Only a day that has passed means the game is out. */
    "releaseKind"?: "tba" | "coming_soon" | "year" | "month" | "day";
    "shortDescription"?: string;
    "tags"?: Array<Tag>;
};
/** Returned by GET /store. */
export type StoreFront = {
    "featured"?: Array<FeaturedApp>;
    /** RotatesAt is when the auto-filled featured apps next change. Null when nothing is featured. */
    "rotatesAt"?: string;
    /** Shelves come in display order. A shelf with nothing on it is left out. */
    "shelves"?: Array<Shelf>;
};
/** Part of StoreApp. */
export type StoreStudio = {
    "id"?: string;
    "name"?: string;
    "slug"?: string;
};
/** Part of StudioProfileResponse. */
export type StudioMemberResponse = {
    "avatarFrame"?: string;
    "displayName"?: string;
    "profileImageUrl"?: string;
    "username"?: string;
};
/** Part of DisablePreviewResponse. */
export type StudioOutcome = {
    "id"?: string;
    "name"?: string;
    /** NewOwner takes the studio over. Null means the studio is frozen, and deleted with the account. */
    "newOwner"?: StudioSuccessor | null;
    "slug"?: string;
};
/** Returned by GET /public/studios/{slug}. */
export type StudioProfileResponse = {
    "about"?: string;
    "apps"?: Record<string, PublicStudioApp>;
    "backgroundImageUrl"?: string;
    "createdAt"?: string;
    "email"?: string;
    "links"?: Array<ListExternalLinks>;
    "members"?: Array<StudioMemberResponse>;
    "name"?: string;
    "profileImageUrl"?: string;
};
/** Part of StudioOutcome. */
export type StudioSuccessor = {
    "displayName"?: string;
    "id"?: string;
    "username"?: string;
};
export type SubmitRequest = {
    "id"?: string;
    "message"?: string;
};
/** Returned by GET /subscriptions/me. */
export type SubscriptionState = {
    "accessUntil"?: string;
    "openPurchase"?: Purchase;
    "purchaseRevision"?: number;
    "status"?: string;
};
/** Part of CommunitiesListResponse, CommunityGroupMembersPage, CommunityJoinRequest, and 4 more. */
export type Summary = {
    "avatarFrame"?: string;
    "displayName"?: string;
    "id"?: string;
    "profileImageUrl"?: string;
    "username"?: string;
};
/** Part of StoreApp. */
export type SystemRequirements = {
    "minimum"?: Requirements;
    "recommended"?: Requirements;
};
/** Returned by GET /apps/tags. Part of FeaturedApp, StoreApp, StoreCard. */
export type Tag = {
    "id"?: string;
    "name"?: string;
};
/** Part of ReportTelemetryErrorRequest. */
export type TelemetryAnnotation = {
    "context": string;
    "provenance": "user" | "agent";
};
/** Part of ReportTelemetryErrorRequest. */
export type TelemetryError = {
    "code"?: string;
    "message"?: string;
    "operation"?: string;
    "type"?: string;
};
/** Sent by PUT /chat/communities/{community_id}/owner. */
export type TransferCommunityRequest = {
    "userId": string;
};
/** Sent by POST /users/me/age-gate/verification/trusted-adult. */
export type TrustedAdultVerificationRequest = {
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
/** Returned by GET /announcements/unread. */
export type UnreadCount = {
    "count"?: number;
};
/** Sent by PATCH /chat/communities/{community_id}/channels/{channel_id}. */
export type UpdateChannelRequest = {
    "category"?: string;
    "name"?: string;
    "position"?: number;
};
/** Returned by PATCH /chat/communities/{community_id}/channels/{channel_id}. */
export type UpdateChannelRow = {
    "category"?: string;
    "channelType"?: string;
    "createdByUserId"?: string;
    "id"?: string;
    "name"?: string;
    "position"?: number;
};
/** Sent by PATCH /chat/communities/{community_id}. */
export type UpdateCommunityRequest = {
    /** AppID links a player's community to a published game, and null unlinks it. Leaving it out keeps the link. A studio's community, or any game's official community, is linked through the studio routes, never here. */
    "appId"?: string | null;
    "joinPolicy"?: "open" | "invite_only";
    "name"?: string;
    /** Visibility and JoinPolicy can be changed by the owner alone. Private without a join policy makes the community invite only. */
    "visibility"?: "public" | "private";
};
/** Sent by PATCH /games/{game_id}/sessions/{session_id}. */
export type UpdateRequest = {
    "locked"?: boolean | null;
    "metadata"?: Record<string, string>;
    "visibility"?: "public" | "friends" | "private" | null | null;
};
/** Sent by PATCH /permissions/{resource_id}/roles/{role_id}. */
export type UpdateRoleRequest = {
    "color"?: string;
    /** Icon replaces the role's icon; "" removes it, and null or absent leaves it as it is. */
    "icon"?: string | null;
    "name"?: string;
    "permissions"?: Array<Permission>;
};
/** Sent by PATCH /users/me/profile. */
export type UpdateUserProfileRequest = {
    "avatarFrame"?: string;
    "bio"?: string;
    "headline"?: string;
    "visibility"?: "public" | "friends" | "private";
};
/** Returned by PATCH /users/me/profile. */
export type UpdateUserProfileResponse = {
    "avatarFrame"?: string;
    "bio"?: string;
    "headline"?: string;
    "updatedAt"?: string;
    "visibility"?: string;
};
/** Sent by PATCH /users/me. */
export type UpdateUserRequest = {
    "displayName"?: string;
};
/** Returned by POST /users/me/block/{user_id}. */
export type UserBlock = {
    "blockedId"?: string;
    "blockerId"?: string;
    "createdAt"?: string;
};
/** Sent by POST /users/me/feedback. */
export type UserFeedbackRequest = {
    "body"?: string;
    "categories"?: Array<string>;
    "relatedRequestId"?: string;
    "screenshots"?: Array<FeedbackScreenshot>;
    "title"?: string;
};
/** Returned by PATCH /users/me/friends/{relationship_id}/settings. */
export type UserFriendSetting = {
    "friendId"?: string;
    "isFavorite"?: boolean;
    "sortOrder"?: number;
    "userId"?: string;
};
/** Part of InviteResponse. */
export type UserInfo = {
    "avatarFrame"?: string;
    "displayName"?: string | null;
    "id"?: string;
    "profileImageUrl"?: string | null;
    "username"?: string;
};
/** Returned by GET /users/me/profile. */
export type UserProfileResponse = {
    "avatarFrame"?: string;
    "bio"?: string;
    "cheevosCount"?: number;
    "createdAt"?: string;
    "displayName"?: string;
    "friendsCount"?: number;
    "gamesCount"?: number;
    "headline"?: string;
    "ownedAvatarFrames"?: Array<string>;
    "playStreak"?: number;
    "profileBannerUrl"?: string;
    "profileImageUrl"?: string;
    "totalTimePlayedMS"?: number;
    "updatedAt"?: string;
    "visibility"?: "public" | "friends" | "private";
};
/** Returned by POST /users/me/friends/requests/{user_id}, POST /users/me/friends/{relationship_id}/requests/accept. */
export type UserRelationship = {
    "avatarFrame"?: string;
    "createdAt"?: string;
    "displayName"?: string;
    "favorite"?: boolean;
    "friendId"?: string;
    "id"?: string;
    "presence"?: PresenceMessage;
    "profileImageUrl"?: string;
    "sortOrder"?: number;
    "username"?: string;
};
/** Returned by GET /users/me/settings. */
export type UserSettingsData = {
    "account"?: AccountSettings;
    "appearance"?: AppearanceSettings;
    "notifications"?: NotificationsSettings;
    "preferences"?: PreferenceSettings;
    "privacy"?: PrivacySettings;
};
/** Sent by POST /auth/signup/validate-email. */
export type ValidateEmailRequest = {
    "email"?: string;
};
/** Returned by POST /auth/signup/validate-email. */
export type ValidateEmailResponse = {
    "secret"?: string;
};
/** Part of AccessAgeVerificationRequest, AgeAppealRequest, AgeKeyVerificationRequest, and 5 more. */
export type VerificationCriteria = {
    "age"?: number;
    "ageCategory"?: string;
};
/** Returned by POST /users/me/age-gate/verification/access-age-verification, POST /users/me/age-gate/verification/age-appeal, POST /users/me/age-gate/verification/age-key, and 7 more. */
export type VerificationHandleResponse = {
    "shortUrl"?: string;
    "url"?: string;
};
/** Part of AccessAgeVerificationRequest, AgeAppealRequest, AgeKeyVerificationRequest, and 7 more. */
export type VerificationOptions = {
    "facialAgeEstimation"?: FacialAgeEstimationOptions;
    "locale"?: string;
    "redirectUrl"?: string;
    "sendEmail"?: boolean;
};
/** Part of AccessAgeVerificationRequest, AgeAppealRequest, CustomAgeVerificationRequest. */
export type VerificationSubject = {
    "claimedAge"?: number;
    "claimedDateOfBirth"?: string;
    "email"?: string;
};
/** Part of AppMedia. */
export type VideoItem = {
    "displayOrder"?: number;
    "fullPath"?: string;
    "id"?: string;
    /** StreamURL is the HLS playlist, or null until packaging is done. The player falls back to FullPath. */
    "streamUrl"?: string | null;
    "thumbnailID"?: string;
    "thumbnailPath"?: string;
    "videoTitle"?: string;
};
/** Returned by POST /hooks/{name}. */
export type WebhookResponse = {
    "id"?: string;
    "status"?: string;
};
/** Returned by POST /users/me/age-gate/widgets/age-gate, POST /users/me/age-gate/widgets/direct-notices, POST /users/me/age-gate/widgets/e2e. */
export type WidgetURLResponse = {
    "url"?: string;
};
/** The input of `getAgeGateRequirements` (GET /age-gate/requirements). */
export type GetAgeGateRequirementsOperationInput = {
    /** ISO 3166-1 alpha-2 country code, optionally with an ISO 3166-2 subdivision (e.g. US-CA) */
    jurisdiction: string;
};
/** The input of `getAnnouncements` (GET /announcements). */
export type GetAnnouncementsOperationInput = {
    /** Only this category */
    category?: "news" | "patch_notes";
    /** Page size, default 20, at most 50 */
    limit?: number;
    /** Posts to skip */
    offset?: number;
};
/** The input of `getAnnouncementsAnnouncementId` (GET /announcements/{announcement_id}). */
export type GetAnnouncementsAnnouncementIdOperationInput = {
    /** Announcement ID */
    announcementId: string;
};
/** The input of `postAnnouncementsAnnouncementIdRead` (POST /announcements/{announcement_id}/read). */
export type PostAnnouncementsAnnouncementIdReadOperationInput = {
    /** Announcement ID */
    announcementId: string;
};
/** The input of `getApps` (GET /apps). */
export type GetAppsOperationInput = {
    /** Search the app name */
    q?: string;
    /** Tag ID; repeat for several */
    tag?: Array<string>;
    /** Platform code, e.g. windows */
    platform?: string;
    /** Only early access apps, or only not */
    earlyAccess?: boolean;
    /** Only games that are out, or only ones that are not */
    released?: boolean;
    /** Order */
    sort?: "relevance" | "new" | "release" | "name";
    /** Page size (default 24, max 100) */
    limit?: number;
    /** Items to skip */
    offset?: number;
};
/** The input of `getAppsAppId` (GET /apps/{app_id}). */
export type GetAppsAppIdOperationInput = {
    /** The app's UUID, or its App ID */
    appId: string;
};
/** The input of `getAppsAppIdCommunities` (GET /apps/{app_id}/communities). */
export type GetAppsAppIdCommunitiesOperationInput = {
    /** App ID */
    appId: string;
    /** Max communities to return (default 20, max 100) */
    limit?: number;
};
/** The input of `putAppsAppIdFollow` (PUT /apps/{app_id}/follow). */
export type PutAppsAppIdFollowOperationInput = {
    /** App ID */
    appId: string;
};
/** The input of `deleteAppsAppIdFollow` (DELETE /apps/{app_id}/follow). */
export type DeleteAppsAppIdFollowOperationInput = {
    /** App ID */
    appId: string;
};
/** The input of `postAppsAppIdReport` (POST /apps/{app_id}/report). */
export type PostAppsAppIdReportOperationInput = {
    /** The app's UUID, or its App ID */
    appId: string;
    /** New App Report */
    body: AppReportRequest;
};
/** The input of `putAppsAppIdWishlist` (PUT /apps/{app_id}/wishlist). */
export type PutAppsAppIdWishlistOperationInput = {
    /** App ID */
    appId: string;
};
/** The input of `deleteAppsAppIdWishlist` (DELETE /apps/{app_id}/wishlist). */
export type DeleteAppsAppIdWishlistOperationInput = {
    /** App ID */
    appId: string;
};
/** The input of `postAuthBanAppeal` (POST /auth/ban-appeal). */
export type PostAuthBanAppealOperationInput = {
    /** the ticket and the appeal */
    body: BanAppealRequest;
};
/** The input of `getAuthCallback` (GET /auth/callback). */
export type GetAuthCallbackOperationInput = {
    /** authorization code */
    code: string;
    /** opaque state from the initiate step, matched against the federation_state cookie */
    state: string;
};
/** The input of `postAuthChallenge` (POST /auth/challenge). */
export type PostAuthChallengeOperationInput = {
    /** challenge response */
    body: RespondToChallengeRequest;
};
/** The input of `postAuthConfirmForgotPassword` (POST /auth/confirm-forgot-password). */
export type PostAuthConfirmForgotPasswordOperationInput = {
    /** confirm forgot password request */
    body: ConfirmForgotPasswordRequest;
};
/** The input of `postAuthForgotPassword` (POST /auth/forgot-password). */
export type PostAuthForgotPasswordOperationInput = {
    /** forgot password request */
    body: ForgotPasswordRequest;
};
/** The input of `postAuthHandoff` (POST /auth/handoff). */
export type PostAuthHandoffOperationInput = {
    /** handoff request */
    body: CreateHandoffRequest;
};
/** The input of `getAuthHandoffConfig` (GET /auth/handoff/config). */
export type GetAuthHandoffConfigOperationInput = {
    /** Public Environment ID. Send this or integration_id. */
    environmentId?: string;
    /** Deprecated name for environment_id. */
    integrationId?: string;
    /** copy, redirect, or both */
    completion?: string;
    /** exact configured callback */
    redirectUri?: string;
    /** studio correlation state */
    state?: string;
    /** S256 PKCE challenge */
    codeChallenge?: string;
    /** must be S256 */
    codeChallengeMethod?: string;
    /** configured instructions selector */
    instructionsId?: string;
    /** signup or empty */
    screenHint?: string;
};
/** The input of `getAuthHandoffCredential` (GET /auth/handoff/credential). */
export type GetAuthHandoffCredentialOperationInput = {
    /** Public Environment ID. Send this or integration_id. */
    environmentId?: string;
    /** Deprecated name for environment_id. */
    integrationId?: string;
};
/** The input of `postAuthHandoffExchange` (POST /auth/handoff/exchange). */
export type PostAuthHandoffExchangeOperationInput = {
    body: {
        /** one-use handoff code */
        "code": string;
        /** PKCE verifier */
        "code_verifier": string;
        /** Public Environment ID. Send this or integration_id. */
        "environment_id"?: string;
        /** Deprecated name for environment_id. */
        "integration_id"?: string;
        /** exact callback used at creation */
        "redirect_uri": string;
    };
};
/** The input of `postAuthLogin` (POST /auth/login). */
export type PostAuthLoginOperationInput = {
    /** user login request */
    body: LoginRequest;
};
/** The input of `postAuthLogout` (POST /auth/logout). */
export type PostAuthLogoutOperationInput = {
    /** user refresh token */
    body?: RefreshRequest;
};
/** The input of `postAuthReenable` (POST /auth/reenable). */
export type PostAuthReenableOperationInput = {
    /** the ticket */
    body: ReenableRequest;
};
/** The input of `postAuthReenableConfirm` (POST /auth/reenable/confirm). */
export type PostAuthReenableConfirmOperationInput = {
    /** the ticket and the code */
    body: ConfirmReenableRequest;
};
/** The input of `postAuthRefresh` (POST /auth/refresh). */
export type PostAuthRefreshOperationInput = {
    /** user refresh token */
    body?: RefreshRequest;
};
/** The input of `postAuthSignup` (POST /auth/signup). */
export type PostAuthSignupOperationInput = {
    /** user to be created */
    body: SignupRequest;
};
/** The input of `postAuthSignupConfirm` (POST /auth/signup/confirm). */
export type PostAuthSignupConfirmOperationInput = {
    /** email, verification token, and secret */
    body: ConfirmValidationCodeRequest;
};
/** The input of `postAuthSignupResendCode` (POST /auth/signup/resend-code). */
export type PostAuthSignupResendCodeOperationInput = {
    /** email and secret to resend the verification token for */
    body: ResendConfirmationCodeRequest;
};
/** The input of `postAuthSignupValidateEmail` (POST /auth/signup/validate-email). */
export type PostAuthSignupValidateEmailOperationInput = {
    /** email to verify */
    body: ValidateEmailRequest;
};
/** The input of `postAuthSsoResult` (POST /auth/sso/result). */
export type PostAuthSsoResultOperationInput = {
    /** code and verifier */
    body: FederatedResultRequest;
};
/** The input of `getAuthSsoProvider` (GET /auth/sso/{provider}). */
export type GetAuthSsoProviderOperationInput = {
    /** google or apple */
    provider: string;
    /** S256 hash of the client's verifier */
    codeChallenge: string;
    /** must be S256 */
    codeChallengeMethod: string;
    /** select_account to have the provider ask which account to use */
    prompt?: string;
    /** mobile or desktop for the apps, whose callback returns through the HTTPS mobile completion page */
    client?: "mobile" | "desktop";
    /** desktop only: an opaque value of 1 to 128 characters from A-Z a-z 0-9 . _ ~ -, given back on the completion URL */
    clientState?: string;
};
/** The input of `getCatalogOffers` (GET /catalog/offers). */
export type GetCatalogOffersOperationInput = {
    /** Offer codes to resolve; repeatable */
    offerCode?: Array<string>;
    /** nextCursor from the previous page */
    after?: string;
    /** Page size, at most 100 */
    limit?: number;
};
/** The input of `postChatChannelsChannelIdLastReadMessageId` (POST /chat/channels/{channel_id}/last-read/{message_id}). */
export type PostChatChannelsChannelIdLastReadMessageIdOperationInput = {
    /** Channel ID */
    channelId: string;
    /** Message ID */
    messageId: string;
};
/** The input of `getChatChannelsChannelIdMessages` (GET /chat/channels/{channel_id}/messages). */
export type GetChatChannelsChannelIdMessagesOperationInput = {
    /** Channel ID */
    channelId: string;
    /** Return messages before this message id */
    beforeMessageId?: string;
    /** Catch-up after a reconnect: return messages after this message id, oldest first; nextCursor goes back as afterMessageId. Cannot be combined with beforeMessageId */
    afterMessageId?: string;
    /** Only return replies to this message id (if not provided only top level messages are sent) */
    parentMessageId?: string;
    /** Max messages to return (default 20, max 100) */
    limit?: number;
};
/** The input of `postChatCommunities` (POST /chat/communities). */
export type PostChatCommunitiesOperationInput = {
    /** New community to be created */
    body: CreateCommunityRequest;
};
/** The input of `getChatCommunitiesDiscovery` (GET /chat/communities/discovery). */
export type GetChatCommunitiesDiscoveryOperationInput = {
    /** Keep only communities whose name contains this text, case-insensitively */
    query?: string;
    /** Return communities before this community id */
    beforeCommunityId?: string;
    /** Max communities to return (default 20, max 100) */
    limit?: number;
};
/** The input of `postChatCommunitiesDiscoveryCommunityIdEndPreview` (POST /chat/communities/discovery/{community_id}/end-preview). */
export type PostChatCommunitiesDiscoveryCommunityIdEndPreviewOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `postChatCommunitiesDiscoveryCommunityIdPreview` (POST /chat/communities/discovery/{community_id}/preview). */
export type PostChatCommunitiesDiscoveryCommunityIdPreviewOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `getChatCommunitiesCommunityId` (GET /chat/communities/{community_id}). */
export type GetChatCommunitiesCommunityIdOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `patchChatCommunitiesCommunityId` (PATCH /chat/communities/{community_id}). */
export type PatchChatCommunitiesCommunityIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Community to be updated */
    body: UpdateCommunityRequest;
};
/** The input of `deleteChatCommunitiesCommunityId` (DELETE /chat/communities/{community_id}). */
export type DeleteChatCommunitiesCommunityIdOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `getChatCommunitiesCommunityIdChannels` (GET /chat/communities/{community_id}/channels). */
export type GetChatCommunitiesCommunityIdChannelsOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `postChatCommunitiesCommunityIdChannels` (POST /chat/communities/{community_id}/channels). */
export type PostChatCommunitiesCommunityIdChannelsOperationInput = {
    /** Community ID */
    communityId: string;
    /** New channel to be created */
    body: CreateChannelRequest;
};
/** The input of `patchChatCommunitiesCommunityIdChannelsChannelId` (PATCH /chat/communities/{community_id}/channels/{channel_id}). */
export type PatchChatCommunitiesCommunityIdChannelsChannelIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Channel ID */
    channelId: string;
    /** Channel to be updated */
    body: UpdateChannelRequest;
};
/** The input of `putChatCommunitiesCommunityIdChannelsChannelIdAudience` (PUT /chat/communities/{community_id}/channels/{channel_id}/audience). */
export type PutChatCommunitiesCommunityIdChannelsChannelIdAudienceOperationInput = {
    /** Community ID */
    communityId: string;
    /** Channel ID */
    channelId: string;
    /** Who can see the channel and who can post in it */
    body: ChannelAudience;
};
/** The input of `getChatCommunitiesCommunityIdGroups` (GET /chat/communities/{community_id}/groups). */
export type GetChatCommunitiesCommunityIdGroupsOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `postChatCommunitiesCommunityIdGroups` (POST /chat/communities/{community_id}/groups). */
export type PostChatCommunitiesCommunityIdGroupsOperationInput = {
    /** Community ID */
    communityId: string;
    /** New community group to be created */
    body: CreateGroupRequest;
};
/** The input of `patchChatCommunitiesCommunityIdGroupsGroupId` (PATCH /chat/communities/{community_id}/groups/{group_id}). */
export type PatchChatCommunitiesCommunityIdGroupsGroupIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Group ID */
    groupId: string;
    /** Community group to be updated */
    body: CreateGroupRequest;
};
/** The input of `deleteChatCommunitiesCommunityIdGroupsGroupId` (DELETE /chat/communities/{community_id}/groups/{group_id}). */
export type DeleteChatCommunitiesCommunityIdGroupsGroupIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Group ID */
    groupId: string;
};
/** The input of `getChatCommunitiesCommunityIdGroupsGroupIdMembers` (GET /chat/communities/{community_id}/groups/{group_id}/members). */
export type GetChatCommunitiesCommunityIdGroupsGroupIdMembersOperationInput = {
    /** Community ID */
    communityId: string;
    /** Group ID */
    groupId: string;
    /** Cursor from a previous response's nextCursor */
    afterUserId?: string;
    /** Page size, 1-100 (default 50) */
    limit?: number;
};
/** The input of `postChatCommunitiesCommunityIdGroupsGroupIdMembersUserId` (POST /chat/communities/{community_id}/groups/{group_id}/members/{user_id}). */
export type PostChatCommunitiesCommunityIdGroupsGroupIdMembersUserIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Group ID */
    groupId: string;
    /** User ID */
    userId: string;
};
/** The input of `deleteChatCommunitiesCommunityIdGroupsGroupIdMembersUserId` (DELETE /chat/communities/{community_id}/groups/{group_id}/members/{user_id}). */
export type DeleteChatCommunitiesCommunityIdGroupsGroupIdMembersUserIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Group ID */
    groupId: string;
    /** User ID */
    userId: string;
};
/** The input of `postChatCommunitiesCommunityIdImages` (POST /chat/communities/{community_id}/images). */
export type PostChatCommunitiesCommunityIdImagesOperationInput = {
    /** Community ID */
    communityId: string;
    /** Image to be uploaded */
    body: CreateCommunityImageRequest;
};
/** The input of `postChatCommunitiesCommunityIdImagesComplete` (POST /chat/communities/{community_id}/images/complete). */
export type PostChatCommunitiesCommunityIdImagesCompleteOperationInput = {
    /** Community ID */
    communityId: string;
    /** Image ID to mark complete */
    body: CompleteCommunityImageRequest;
};
/** The input of `deleteChatCommunitiesCommunityIdImagesImageType` (DELETE /chat/communities/{community_id}/images/{image_type}). */
export type DeleteChatCommunitiesCommunityIdImagesImageTypeOperationInput = {
    /** Community ID */
    communityId: string;
    /** Image to clear */
    imageType: "icon" | "cover";
};
/** The input of `getChatCommunitiesCommunityIdInvites` (GET /chat/communities/{community_id}/invites). */
export type GetChatCommunitiesCommunityIdInvitesOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `postChatCommunitiesCommunityIdInvites` (POST /chat/communities/{community_id}/invites). */
export type PostChatCommunitiesCommunityIdInvitesOperationInput = {
    /** Community ID */
    communityId: string;
    /** New community invite to be created */
    body: CreateCommunityInviteRequest;
};
/** The input of `postChatCommunitiesCommunityIdJoin` (POST /chat/communities/{community_id}/join). */
export type PostChatCommunitiesCommunityIdJoinOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `getChatCommunitiesCommunityIdJoinRequests` (GET /chat/communities/{community_id}/join-requests). */
export type GetChatCommunitiesCommunityIdJoinRequestsOperationInput = {
    /** Community ID */
    communityId: string;
    /** Cursor from a previous response's nextCursor */
    afterRequestId?: string;
    /** Page size, 1-100 (default 50) */
    limit?: number;
};
/** The input of `postChatCommunitiesCommunityIdJoinRequests` (POST /chat/communities/{community_id}/join-requests). */
export type PostChatCommunitiesCommunityIdJoinRequestsOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `postChatCommunitiesCommunityIdJoinRequestsRequestIdApprove` (POST /chat/communities/{community_id}/join-requests/{request_id}/approve). */
export type PostChatCommunitiesCommunityIdJoinRequestsRequestIdApproveOperationInput = {
    /** Community ID */
    communityId: string;
    /** Join request ID */
    requestId: string;
};
/** The input of `postChatCommunitiesCommunityIdJoinRequestsRequestIdDeny` (POST /chat/communities/{community_id}/join-requests/{request_id}/deny). */
export type PostChatCommunitiesCommunityIdJoinRequestsRequestIdDenyOperationInput = {
    /** Community ID */
    communityId: string;
    /** Join request ID */
    requestId: string;
};
/** The input of `getChatCommunitiesCommunityIdMembers` (GET /chat/communities/{community_id}/members). */
export type GetChatCommunitiesCommunityIdMembersOperationInput = {
    /** Community ID */
    communityId: string;
    /** Cursor from a previous response's nextCursor */
    afterMemberId?: string;
    /** Page size, 1-100 (default 50) */
    limit?: number;
};
/** The input of `deleteChatCommunitiesCommunityIdMembersMemberId` (DELETE /chat/communities/{community_id}/members/{member_id}). */
export type DeleteChatCommunitiesCommunityIdMembersMemberIdOperationInput = {
    /** Community ID */
    communityId: string;
    /** Member ID */
    memberId: string;
};
/** The input of `putChatCommunitiesCommunityIdOwner` (PUT /chat/communities/{community_id}/owner). */
export type PutChatCommunitiesCommunityIdOwnerOperationInput = {
    /** Community ID */
    communityId: string;
    /** The new owner */
    body: TransferCommunityRequest;
};
/** The input of `postChatCommunitiesCommunityIdReport` (POST /chat/communities/{community_id}/report). */
export type PostChatCommunitiesCommunityIdReportOperationInput = {
    /** Community ID */
    communityId: string;
    /** New Community Report */
    body: CommunityReportRequest;
};
/** The input of `getChatCommunitiesCommunityIdStats` (GET /chat/communities/{community_id}/stats). */
export type GetChatCommunitiesCommunityIdStatsOperationInput = {
    /** Community ID */
    communityId: string;
};
/** The input of `postChatMeChannelIdLeave` (POST /chat/me/{channel_id}/leave). */
export type PostChatMeChannelIdLeaveOperationInput = {
    /** Channel ID */
    channelId: string;
};
/** The input of `postChatMeUserId` (POST /chat/me/{user_id}). */
export type PostChatMeUserIdOperationInput = {
    /** User ID */
    userId: string;
};
/** The input of `postChatMessages` (POST /chat/messages). */
export type PostChatMessagesOperationInput = {
    /** Message to be created */
    body: SendMessageRequest;
};
/** The input of `patchChatMessages` (PATCH /chat/messages). */
export type PatchChatMessagesOperationInput = {
    /** Message to be edited */
    body: EditMessageRequest;
};
/** The input of `deleteChatMessagesMessageId` (DELETE /chat/messages/{message_id}). */
export type DeleteChatMessagesMessageIdOperationInput = {
    /** Message ID */
    messageId: string;
};
/** The input of `putChatMessagesMessageIdReactionsEmoji` (PUT /chat/messages/{message_id}/reactions/{emoji}). */
export type PutChatMessagesMessageIdReactionsEmojiOperationInput = {
    /** Message ID */
    messageId: string;
    /** A standard emoji's character, URL-encoded, or the id of an emoji the caller owns */
    emoji: string;
};
/** The input of `deleteChatMessagesMessageIdReactionsEmoji` (DELETE /chat/messages/{message_id}/reactions/{emoji}). */
export type DeleteChatMessagesMessageIdReactionsEmojiOperationInput = {
    /** Message ID */
    messageId: string;
    /** A standard emoji's character, URL-encoded, or an emoji's id */
    emoji: string;
};
/** The input of `postChatMessagesMessageIdReport` (POST /chat/messages/{message_id}/report). */
export type PostChatMessagesMessageIdReportOperationInput = {
    /** Message ID */
    messageId: string;
    /** New Message Report */
    body: MessageReportRequest;
};
/** The input of `postEnvironmentsRewardsClaims` (POST /environments/rewards/claims). */
export type PostEnvironmentsRewardsClaimsOperationInput = {
    /** Grant */
    body: ServerClaimRewardRequest;
};
/** The input of `postEnvironmentsRewardsClaimsClaimIdConfirm` (POST /environments/rewards/claims/{claim_id}/confirm). */
export type PostEnvironmentsRewardsClaimsClaimIdConfirmOperationInput = {
    /** Claim ID */
    claimId: string;
};
/** The input of `getGamesSessions` (GET /games/{game_id}/sessions). */
export type GetGamesSessionsOperationInput = {
    /** Cursor from the previous page */
    cursor?: string;
    /** Page size, at most 50 */
    limit?: number;
};
/** The input of `postGamesSessions` (POST /games/{game_id}/sessions). */
export type PostGamesSessionsOperationInput = {
    /** Session to create */
    body: CreateRequest;
};
/** The input of `getGamesSessionsSessionId` (GET /games/{game_id}/sessions/{session_id}). */
export type GetGamesSessionsSessionIdOperationInput = {
    /** Session ID */
    sessionId: string;
};
/** The input of `patchGamesSessionsSessionId` (PATCH /games/{game_id}/sessions/{session_id}). */
export type PatchGamesSessionsSessionIdOperationInput = {
    /** Session ID */
    sessionId: string;
    /** Fields to change */
    body: UpdateRequest;
};
/** The input of `postGamesSessionsSessionIdChats` (POST /games/{game_id}/sessions/{session_id}/chats). */
export type PostGamesSessionsSessionIdChatsOperationInput = {
    /** Session ID */
    sessionId: string;
    /** Member or game-defined global chat */
    body: DeclareChatRequest;
};
/** The input of `postGamesSessionsSessionIdInvites` (POST /games/{game_id}/sessions/{session_id}/invites). */
export type PostGamesSessionsSessionIdInvitesOperationInput = {
    /** Session ID */
    sessionId: string;
    /** Friend to invite */
    body: InviteRequest;
};
/** The input of `postGamesSessionsSessionIdMembers` (POST /games/{game_id}/sessions/{session_id}/members). */
export type PostGamesSessionsSessionIdMembersOperationInput = {
    /** Session ID */
    sessionId: string;
    /** Join request */
    body: JoinRequest;
};
/** The input of `deleteGamesSessionsSessionIdMembersMe` (DELETE /games/{game_id}/sessions/{session_id}/members/me). */
export type DeleteGamesSessionsSessionIdMembersMeOperationInput = {
    /** Session ID */
    sessionId: string;
};
/** The input of `deleteGamesSessionsSessionIdMembersUserId` (DELETE /games/{game_id}/sessions/{session_id}/members/{user_id}). */
export type DeleteGamesSessionsSessionIdMembersUserIdOperationInput = {
    /** Session ID */
    sessionId: string;
    /** Guest's user ID */
    userId: string;
};
/** The input of `postHooksName` (POST /hooks/{name}). */
export type PostHooksNameOperationInput = {
    /** Hook name: alpha, player-beta, roblox or early-developer */
    name: string;
};
/** The input of `postIntegrationsRewardsClaims` (POST /integrations/rewards/claims). */
export type PostIntegrationsRewardsClaimsOperationInput = {
    /** Grant */
    body: ServerClaimRewardRequest;
};
/** The input of `postIntegrationsRewardsClaimsClaimIdConfirm` (POST /integrations/rewards/claims/{claim_id}/confirm). */
export type PostIntegrationsRewardsClaimsClaimIdConfirmOperationInput = {
    /** Claim ID */
    claimId: string;
};
/** The input of `getInvitesCode` (GET /invites/{code}). */
export type GetInvitesCodeOperationInput = {
    /** Invite Code */
    code: string;
};
/** The input of `postInvitesCode` (POST /invites/{code}). */
export type PostInvitesCodeOperationInput = {
    /** Invite Code */
    code: string;
};
/** The input of `deleteInvitesCode` (DELETE /invites/{code}). */
export type DeleteInvitesCodeOperationInput = {
    /** Invite Code */
    code: string;
};
/** The input of `postLegalAccept` (POST /legal/accept). */
export type PostLegalAcceptOperationInput = {
    /** Document type and the version being accepted */
    body: AcceptRequest;
};
/** The input of `getLegalType` (GET /legal/{type}). */
export type GetLegalTypeOperationInput = {
    /** Document type */
    type: "user_eula" | "dev_eula" | "privacy_policy";
};
/** The input of `getLegalTypePdf` (GET /legal/{type}/pdf). */
export type GetLegalTypePdfOperationInput = {
    /** Document type */
    type: "user_eula" | "dev_eula" | "privacy_policy";
};
/** The input of `getMotd` (GET /motd). */
export type GetMotdOperationInput = {
    /** Public Environment ID. Send this or integration_id. */
    environmentId?: string;
    /** Deprecated name for environment_id. */
    integrationId?: string;
};
/** The input of `getPermissionsDefinitions` (GET /permissions/definitions). */
export type GetPermissionsDefinitionsOperationInput = {
    /** Resource scope */
    scope: "community" | "studio" | "app";
};
/** The input of `getPermissionsResourceIdRoles` (GET /permissions/{resource_id}/roles). */
export type GetPermissionsResourceIdRolesOperationInput = {
    /** Resource ID (community, studio, or app) */
    resourceId: string;
    /** Resource scope */
    scope: "community" | "studio" | "app";
};
/** The input of `postPermissionsResourceIdRoles` (POST /permissions/{resource_id}/roles). */
export type PostPermissionsResourceIdRolesOperationInput = {
    /** Resource ID (community, studio, or app) */
    resourceId: string;
    /** Resource scope */
    scope: "community" | "studio" | "app";
    /** Role to create */
    body: CreateRoleRequest;
};
/** The input of `patchPermissionsResourceIdRolesRoleId` (PATCH /permissions/{resource_id}/roles/{role_id}). */
export type PatchPermissionsResourceIdRolesRoleIdOperationInput = {
    /** Resource ID (community, studio, or app) */
    resourceId: string;
    /** Role ID */
    roleId: string;
    /** Resource scope */
    scope: "community" | "studio" | "app";
    /** Fields to update */
    body: UpdateRoleRequest;
};
/** The input of `deletePermissionsResourceIdRolesRoleId` (DELETE /permissions/{resource_id}/roles/{role_id}). */
export type DeletePermissionsResourceIdRolesRoleIdOperationInput = {
    /** Resource ID (community, studio, or app) */
    resourceId: string;
    /** Role ID */
    roleId: string;
    /** Resource scope */
    scope: "community" | "studio" | "app";
};
/** The input of `postPermissionsResourceIdRolesRoleIdMembersUserId` (POST /permissions/{resource_id}/roles/{role_id}/members/{user_id}). */
export type PostPermissionsResourceIdRolesRoleIdMembersUserIdOperationInput = {
    /** Resource ID (community, studio, or app) */
    resourceId: string;
    /** Role ID */
    roleId: string;
    /** Member user ID */
    userId: string;
    /** Resource scope */
    scope: "community" | "studio" | "app";
};
/** The input of `deletePermissionsResourceIdRolesRoleIdMembersUserId` (DELETE /permissions/{resource_id}/roles/{role_id}/members/{user_id}). */
export type DeletePermissionsResourceIdRolesRoleIdMembersUserIdOperationInput = {
    /** Resource ID (community, studio, or app) */
    resourceId: string;
    /** Role ID */
    roleId: string;
    /** Member user ID */
    userId: string;
    /** Resource scope */
    scope: "community" | "studio" | "app";
};
/** The input of `getPublicStudiosSlug` (GET /public/studios/{slug}). */
export type GetPublicStudiosSlugOperationInput = {
    /** Studio Slug */
    slug: string;
};
/** The input of `getPublicUsersUsername` (GET /public/users/{username}). */
export type GetPublicUsersUsernameOperationInput = {
    /** Username */
    username: string;
};
/** The input of `postSdkAnalyticsEvents` (POST /sdk/analytics/events). */
export type PostSdkAnalyticsEventsOperationInput = {
    /** A batch of 1 to 100 events from one game and SDK */
    body: IngestAnalyticsRequest;
};
/** The input of `postSdkTelemetryErrors` (POST /sdk/telemetry/errors). */
export type PostSdkTelemetryErrorsOperationInput = {
    /** One privacy-bounded SDK error report */
    body: ReportTelemetryErrorRequest;
};
/** The input of `getSearch` (GET /search). */
export type GetSearchOperationInput = {
    /** Query string */
    query: string;
    /** Search mode */
    mode: "suggest" | "match";
    /** Types suggest(apps, studios, tags, communities, users), match(username) */
    types: string;
    /** Number of results per type (default 5, max 20) this is ignored on match */
    limit?: string;
};
/** The input of `getStoreSearch` (GET /store/search). */
export type GetStoreSearchOperationInput = {
    /** Query string */
    query: string;
    /** Search mode */
    mode: "suggest";
    /** Types suggest(apps, studios, tags) */
    types: string;
    /** Number of results per type (default 5, max 20) this is ignored on match */
    limit?: string;
};
/** The input of `postSubscriptionsMePurchases` (POST /subscriptions/me/purchases). */
export type PostSubscriptionsMePurchasesOperationInput = {
    /** The purchaseRevision last read */
    body: ReservePurchaseRequest;
};
/** The input of `postSubscriptionsMePurchasesPurchaseIntentIdPay` (POST /subscriptions/me/purchases/{purchase_intent_id}/pay). */
export type PostSubscriptionsMePurchasesPurchaseIntentIdPayOperationInput = {
    /** Purchase ID */
    purchaseIntentId: string;
};
/** The input of `getUsernameTaken` (GET /username-taken). */
export type GetUsernameTakenOperationInput = {
    /** Username or email */
    query: string;
};
/** The input of `patchUsersMe` (PATCH /users/me). */
export type PatchUsersMeOperationInput = {
    /** User updates to make */
    body: UpdateUserRequest;
};
/** The input of `postUsersMeAgeGateChallengeSendEmail` (POST /users/me/age-gate/challenge/send-email). */
export type PostUsersMeAgeGateChallengeSendEmailOperationInput = {
    /** Optional email/locale override */
    body?: SendChallengeEmailRequest;
};
/** The input of `postUsersMeAgeGateCheck` (POST /users/me/age-gate/check). */
export type PostUsersMeAgeGateCheckOperationInput = {
    /** Date of birth and jurisdiction, unless already stored */
    body: AgeCheckRequest;
};
/** The input of `postUsersMeAgeGateEnableFeature` (POST /users/me/age-gate/enable-feature). */
export type PostUsersMeAgeGateEnableFeatureOperationInput = {
    /** The permission the refusal named */
    body: EnableFeatureRequest;
};
/** The input of `postUsersMeAgeGateParentLinkInvite` (POST /users/me/age-gate/parent-link/invite). */
export type PostUsersMeAgeGateParentLinkInviteOperationInput = {
    /** Parent email, optional player name/locale */
    body: ParentLinkInviteRequest;
};
/** The input of `postUsersMeAgeGateRequestAccess` (POST /users/me/age-gate/request-access). */
export type PostUsersMeAgeGateRequestAccessOperationInput = {
    /** The parent's email and the email's locale */
    body: RequestAccessRequest;
};
/** The input of `postUsersMeAgeGateVerificationAccessAgeVerification` (POST /users/me/age-gate/verification/access-age-verification). */
export type PostUsersMeAgeGateVerificationAccessAgeVerificationOperationInput = {
    /** Verification hints */
    body: AccessAgeVerificationRequest;
};
/** The input of `postUsersMeAgeGateVerificationAgeAppeal` (POST /users/me/age-gate/verification/age-appeal). */
export type PostUsersMeAgeGateVerificationAgeAppealOperationInput = {
    /** Appeal details */
    body: AgeAppealRequest;
};
/** The input of `postUsersMeAgeGateVerificationAgeKey` (POST /users/me/age-gate/verification/age-key). */
export type PostUsersMeAgeGateVerificationAgeKeyOperationInput = {
    /** Verification hints */
    body: AgeKeyVerificationRequest;
};
/** The input of `postUsersMeAgeGateVerificationConnectId` (POST /users/me/age-gate/verification/connect-id). */
export type PostUsersMeAgeGateVerificationConnectIdOperationInput = {
    /** Verification hints */
    body: ConnectIDVerificationRequest;
};
/** The input of `postUsersMeAgeGateVerificationCreditCard` (POST /users/me/age-gate/verification/credit-card). */
export type PostUsersMeAgeGateVerificationCreditCardOperationInput = {
    /** Verification hints */
    body: CreditCardVerificationRequest;
};
/** The input of `postUsersMeAgeGateVerificationCustom` (POST /users/me/age-gate/verification/custom). */
export type PostUsersMeAgeGateVerificationCustomOperationInput = {
    /** scenarioId plus verification hints */
    body: CustomAgeVerificationRequest;
};
/** The input of `postUsersMeAgeGateVerificationFacialAgeEstimation` (POST /users/me/age-gate/verification/facial-age-estimation). */
export type PostUsersMeAgeGateVerificationFacialAgeEstimationOperationInput = {
    /** Verification hints, including facialAgeEstimation thresholds */
    body: FacialAgeEstimationRequest;
};
/** The input of `postUsersMeAgeGateVerificationId` (POST /users/me/age-gate/verification/id). */
export type PostUsersMeAgeGateVerificationIdOperationInput = {
    /** Verification hints */
    body: IDVerificationRequest;
};
/** The input of `postUsersMeAgeGateVerificationJurisdictionAppeal` (POST /users/me/age-gate/verification/jurisdiction-appeal). */
export type PostUsersMeAgeGateVerificationJurisdictionAppealOperationInput = {
    /** The jurisdiction being claimed */
    body: JurisdictionAppealRequest;
};
/** The input of `postUsersMeAgeGateVerificationTrustedAdult` (POST /users/me/age-gate/verification/trusted-adult). */
export type PostUsersMeAgeGateVerificationTrustedAdultOperationInput = {
    /** The trusted adult's email */
    body: TrustedAdultVerificationRequest;
};
/** The input of `postUsersMeBanAppeal` (POST /users/me/ban/appeal). */
export type PostUsersMeBanAppealOperationInput = {
    /** the appeal */
    body: AccountBanAppealRequest;
};
/** The input of `postUsersMeBlockUserId` (POST /users/me/block/{user_id}). */
export type PostUsersMeBlockUserIdOperationInput = {
    /** User ID */
    userId: string;
};
/** The input of `postUsersMeFeedback` (POST /users/me/feedback). */
export type PostUsersMeFeedbackOperationInput = {
    /** User feedback */
    body: UserFeedbackRequest;
};
/** The input of `getUsersMeFollows` (GET /users/me/follows). */
export type GetUsersMeFollowsOperationInput = {
    /** Page size (default 24, max 100) */
    limit?: number;
    /** Items to skip */
    offset?: number;
};
/** The input of `postUsersMeFriendsRequestsUserId` (POST /users/me/friends/requests/{user_id}). */
export type PostUsersMeFriendsRequestsUserIdOperationInput = {
    /** User ID */
    userId: string;
};
/** The input of `deleteUsersMeFriendsRelationshipId` (DELETE /users/me/friends/{relationship_id}). */
export type DeleteUsersMeFriendsRelationshipIdOperationInput = {
    /** Relationship ID */
    relationshipId: string;
};
/** The input of `postUsersMeFriendsRelationshipIdRequestsAccept` (POST /users/me/friends/{relationship_id}/requests/accept). */
export type PostUsersMeFriendsRelationshipIdRequestsAcceptOperationInput = {
    /** Relationship ID */
    relationshipId: string;
};
/** The input of `postUsersMeFriendsRelationshipIdRequestsDecline` (POST /users/me/friends/{relationship_id}/requests/decline). */
export type PostUsersMeFriendsRelationshipIdRequestsDeclineOperationInput = {
    /** Relationship ID */
    relationshipId: string;
};
/** The input of `patchUsersMeFriendsRelationshipIdSettings` (PATCH /users/me/friends/{relationship_id}/settings). */
export type PatchUsersMeFriendsRelationshipIdSettingsOperationInput = {
    /** Relationship ID */
    relationshipId: string;
    /** Friend Options */
    body: FriendOptions;
};
/** The input of `deleteUsersMeGameCredentials` (DELETE /users/me/game-credentials). */
export type DeleteUsersMeGameCredentialsOperationInput = {
    /** Launch integration ID */
    integrationId: string;
};
/** The input of `deleteUsersMeGameCredentialsCredentialId` (DELETE /users/me/game-credentials/{credential_id}). */
export type DeleteUsersMeGameCredentialsCredentialIdOperationInput = {
    /** Credential ID */
    credentialId: string;
};
/** The input of `getUsersMeGames` (GET /users/me/games). */
export type GetUsersMeGamesOperationInput = {
    /** Search the game name */
    q?: string;
    /** Tag ID; repeat for several */
    tag?: Array<string>;
    /** Platform code, e.g. windows */
    platform?: string;
    /** Order */
    sort?: "recent" | "name";
    /** Page size (default 24, max 100) */
    limit?: number;
    /** Items to skip */
    offset?: number;
};
/** The input of `postUsersMeImages` (POST /users/me/images). */
export type PostUsersMeImagesOperationInput = {
    /** Image to be uploaded */
    body: CreateUserImageRequest;
};
/** The input of `postUsersMeImagesComplete` (POST /users/me/images/complete). */
export type PostUsersMeImagesCompleteOperationInput = {
    /** Image ID to mark complete */
    body: CompleteUserImageRequest;
};
/** The input of `deleteUsersMeImagesImageType` (DELETE /users/me/images/{image_type}). */
export type DeleteUsersMeImagesImageTypeOperationInput = {
    /** Image to clear */
    imageType: "profile" | "background";
};
/** The input of `patchUsersMeInterests` (PATCH /users/me/interests). */
export type PatchUsersMeInterestsOperationInput = {
    /** interests to set */
    body: Interests;
};
/** The input of `postUsersMePassword` (POST /users/me/password). */
export type PostUsersMePasswordOperationInput = {
    /** change password request */
    body: ChangePasswordRequest;
};
/** The input of `postUsersMePresenceAvailability` (POST /users/me/presence/availability). */
export type PostUsersMePresenceAvailabilityOperationInput = {
    /** Availability */
    body: Availability;
};
/** The input of `postUsersMePresenceStatus` (POST /users/me/presence/status). */
export type PostUsersMePresenceStatusOperationInput = {
    /** Status */
    body: SetStatusRequest;
};
/** The input of `patchUsersMeProfile` (PATCH /users/me/profile). */
export type PatchUsersMeProfileOperationInput = {
    /** Profile updates */
    body: UpdateUserProfileRequest;
};
/** The input of `postUsersMeReport` (POST /users/me/report). */
export type PostUsersMeReportOperationInput = {
    /** New User Report */
    body: ReportRequest;
};
/** The input of `postUsersMeRewardsClaims` (POST /users/me/rewards/claims). */
export type PostUsersMeRewardsClaimsOperationInput = {
    /** Claim */
    body: ClaimRewardRequest;
};
/** The input of `deleteUsersMeSessionsSessionId` (DELETE /users/me/sessions/{session_id}). */
export type DeleteUsersMeSessionsSessionIdOperationInput = {
    /** Session ID */
    sessionId: string;
};
/** The input of `postUsersMeSignInMethodsPassword` (POST /users/me/sign-in-methods/password). */
export type PostUsersMeSignInMethodsPasswordOperationInput = {
    /** email and password */
    body: SetUpPasswordRequest;
};
/** The input of `postUsersMeSignInMethodsSsoProvider` (POST /users/me/sign-in-methods/sso/{provider}). */
export type PostUsersMeSignInMethodsSsoProviderOperationInput = {
    /** google or apple */
    provider: string;
};
/** The input of `deleteUsersMeSignInMethodsSsoProvider` (DELETE /users/me/sign-in-methods/sso/{provider}). */
export type DeleteUsersMeSignInMethodsSsoProviderOperationInput = {
    /** google or apple */
    provider: string;
};
/** The input of `postUsersMeUnblockUserId` (POST /users/me/unblock/{user_id}). */
export type PostUsersMeUnblockUserIdOperationInput = {
    /** User ID */
    userId: string;
};
/** The input of `getUsersMeWishlist` (GET /users/me/wishlist). */
export type GetUsersMeWishlistOperationInput = {
    /** Page size (default 24, max 100) */
    limit?: number;
    /** Items to skip */
    offset?: number;
};
/** The input of `getWs` (GET /ws). */
export type GetWsOperationInput = {
    /** Launch integration ID whose stored web origins may open this socket */
    integrationId?: string;
};
/** The media types a request body is encoded as. */
export type RestRequestContentType = "application/json" | "application/x-www-form-urlencoded";
/** What sends the requests: the hand-written REST client, or a test double. */
export type RestApiTransport = {
    /** Sends one request and resolves to its decoded body, or null when it has none. */
    request<T>(path: string, init?: {
        method?: string;
        body?: unknown;
        contentType?: RestRequestContentType;
    }): Promise<T | null>;
    /** The absolute URL for a path, for operations a browser navigates to rather than fetches. */
    url(path: string): string;
};
/** Typed operations layered over the hand-written REST transport. */
export declare class RestApi {
    private readonly transport;
    private readonly environmentId;
    /**
     * @param environmentId The environment id from Studio. The operations on a
     * game's own routes, such as `postGamesSessions`, read the game from it.
     */
    constructor(transport: RestApiTransport, environmentId?: string);
    private appId;
    /**
     * Get a jurisdiction's age-gate requirements
     *
     * Unauthenticated and pre-signup: what a jurisdiction requires before any Haiven account exists to check it against (whether the age gate should even display, the digital consent/civil/minimum ages, approved age-collection methods).
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 503 k-ID unavailable or not configured: internal_error.
     */
    getAgeGateRequirements(input: GetAgeGateRequirementsOperationInput): Promise<AgeGateRequirementsResponse | null>;
    /**
     * Announcements
     *
     * Published platform announcements, newest first. Drafts and posts scheduled for later are never listed. `category` narrows the list to news or patch notes.
     *
     * Tags: announcements.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getAnnouncements(input?: GetAnnouncementsOperationInput): Promise<AnnouncementPage | null>;
    /**
     * Unread announcement count
     *
     * How many announcements published since the caller signed up they have not opened, for a badge.
     *
     * Tags: announcements.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getAnnouncementsUnread(): Promise<UnreadCount | null>;
    /**
     * Announcement
     *
     * One published announcement, for a page or a shared link. Answers 404 for a draft, a post scheduled for later or an unknown id. Viewing it does not mark it read.
     *
     * Tags: announcements.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getAnnouncementsAnnouncementId(input: GetAnnouncementsAnnouncementIdOperationInput): Promise<Announcement | null>;
    /**
     * Mark an announcement read
     *
     * Records that the caller opened a published announcement, so it stops counting as unread. Other posts are not affected. Marking a post read again changes nothing. Answers 404 for a draft, a post scheduled for later or an unknown id.
     *
     * Tags: announcements.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postAnnouncementsAnnouncementIdRead(input: PostAnnouncementsAnnouncementIdReadOperationInput): Promise<null>;
    /**
     * Browse and search the store
     *
     * The store catalog: published apps, filtered and sorted. Every filter is optional; `tag` may repeat and matches apps carrying every tag given. `released` is whether the game is out: a `day` release that has passed. `sort` defaults to `relevance` with `q` and `new` without; `new` is newest to go live first. Public.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 500 Internal Server Error: internal_error.
     */
    getApps(input?: GetAppsOperationInput): Promise<AppPage | null>;
    /**
     * Get all tags in the database
     *
     * returns all tags in the database
     *
     * Tags: apps.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getAppsTags(): Promise<Array<Tag> | null>;
    /**
     * An app's store page
     *
     * An app's store page, by its UUID or its App ID. Public. Published and archived apps have pages. A draft app has a page only by its UUID and only while that UUID is operator-allowlisted; it remains absent from lists, shelves and search. A rejected app has no page. A signed-in caller also learns whether it is on their wishlist and whether they follow it. The read counts as a page view.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 a bearer was sent and refused: unauthorized. 403 the bearer is a game credential or the account is consent-locked: forbidden. 404 no app with a page has this id: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getAppsAppId(input: GetAppsAppIdOperationInput): Promise<StoreApp | null>;
    /**
     * Store page community snapshot
     *
     * Returns the live communities about a published game for its store page: the official community first, then players' communities by member count. Any app that is not published is a 404.
     *
     * Tags: app.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_app_id, invalid_limit. 404 Not Found: resource_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    getAppsAppIdCommunities(input: GetAppsAppIdCommunitiesOperationInput): Promise<AppCommunitiesResponse | null>;
    /**
     * Follow a game
     *
     * Follows the app for its news. Answers 204 whether or not the caller already followed it.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 no published or archived app has this id: resource_not_found. 500 Internal Server Error: internal_error.
     */
    putAppsAppIdFollow(input: PutAppsAppIdFollowOperationInput): Promise<null>;
    /**
     * Unfollow a game
     *
     * Stops following the app. Answers 204 whether or not the caller followed it.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    deleteAppsAppIdFollow(input: DeleteAppsAppIdFollowOperationInput): Promise<null>;
    /**
     * Report App
     *
     * Reports a published game to Haiven, by its UUID or its App ID. The caller can report the same game once per hour. An allowlisted draft can be reported by its UUID, not by its App ID. **NOTE:** The game's studio is not notified.
     *
     * Tags: apps.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_app_id, failed_to_decode_json, report_reason_invalid, report_limit_reached. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postAppsAppIdReport(input: PostAppsAppIdReportOperationInput): Promise<null>;
    /**
     * Put a game on my wishlist
     *
     * Adds the app to the caller's wishlist. Answers 204 whether or not it was already there.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 no published or archived app has this id: resource_not_found. 500 Internal Server Error: internal_error.
     */
    putAppsAppIdWishlist(input: PutAppsAppIdWishlistOperationInput): Promise<null>;
    /**
     * Take a game off my wishlist
     *
     * Removes the app from the caller's wishlist. Answers 204 whether or not it was there.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    deleteAppsAppIdWishlist(input: DeleteAppsAppIdWishlistOperationInput): Promise<null>;
    /**
     * Appeal a ban
     *
     * Takes the appealTicket from a sign-in's 403 account_banned and the person's message, and files the ban's one appeal. An admin answers it, and the answer is emailed. A permanent ban can be appealed until the account's deletion date. A temporary one can be appealed for 184 days after it was placed, or until it ends if that is later, but not past the account's deletion date. Once it has ended, the person appeals signed in, with POST /users/me/ban/appeal. The same appeal sent again with the ticket within 15 minutes, by a client that lost the first answer, answers 204 without filing it twice. A missing, unknown or expired ticket answers token_expired_or_not_found, and a blank message or one over 2,000 characters bad_request. A ban already appealed answers ban_already_appealed, and one that has been lifted, or can no longer be appealed, answers ban_appeal_closed.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, token_expired_or_not_found, bad_request. 409 Conflict: ban_already_appealed, ban_appeal_closed. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postAuthBanAppeal(input: PostAuthBanAppealOperationInput): Promise<null>;
    /**
     * Complete Cognito SSO federation
     *
     * Redeems the authorization code Cognito returned, verifies the ID token and resolves the identity. Requires the state to match the federation_state cookie set at the initiate step (Swagger 2.0 has no cookie parameter location to declare it here). Redirects the browser to the completion URL with a one-use code, whether the sign-in succeeded or failed. The client that started the sign-in redeems the code at POST /auth/sso/result; nothing else about the outcome is put in the URL. Only without a completion URL configured is a failure answered here with the JSON error. A link a signed-in account started from settings always redirects to the completion URL with link=<provider>, successful or not, so the window it ran in can close: its outcome is sent to the account's sockets as account.identity.linked or account.identity.link.failed. A sign-in whose email is an existing account's is never linked automatically.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 Conflict: email_registered_with_password, email_registered_with_sso, identity_already_linked, provider_already_linked. 503 Service Unavailable: federation_unavailable.
     */
    getAuthCallbackUrl(input: GetAuthCallbackOperationInput): string;
    /**
     * Respond to an auth challenge
     *
     * Answers a Cognito auth challenge returned by login, using the session from that response. Returns tokens, or the next challenge if the flow is not finished. A login that was linking an SSO sign-in sends its continuation token here too: the link is made once the challenge is cleared, as login does.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, username_required, challenge_session_required, challenge_unsupported, challenge_field_required, continuation_invalid. 401 Unauthorized: unauthorized. 403 Forbidden: account_disabled, account_banned. 409 Conflict: identity_already_linked, provider_already_linked. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    postAuthChallenge(input: PostAuthChallengeOperationInput): Promise<LoginResponse | null>;
    /**
     * Confirm forgot password request
     *
     * Completes a user forgot password flow, then ends every session the account has
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_json, username_or_email_required, confirmation_code_required, new_password_required, token_expired_or_not_found, password_invalid. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postAuthConfirmForgotPassword(input: PostAuthConfirmForgotPasswordOperationInput): Promise<null>;
    /**
     * Forgot password request
     *
     * Starts a user forgot password flow
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, username_or_email_required. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postAuthForgotPassword(input: PostAuthForgotPasswordOperationInput): Promise<null>;
    /**
     * Create a game login handoff code
     *
     * Binds the current access token to an integration, exact callback, account, and S256 challenge in a one-use code that expires within 60 seconds and never outlives the token.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     */
    postAuthHandoff(input: PostAuthHandoffOperationInput): Promise<CreateHandoffResponse | null>;
    /**
     * Validate a game login handoff entry
     *
     * Validates an integration, completion mode, exact redirect allowlist entry, state, and PKCE challenge before login and returns trusted integration metadata.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 503 Service Unavailable: internal_error.
     */
    getAuthHandoffConfig(input?: GetAuthHandoffConfigOperationInput): Promise<HandoffEntry | null>;
    /**
     * Read the current handoff credential
     *
     * Returns the bearer a game receives for the configured integration: the caller's own access token and its expiry, or, where the deployment opts in, a new revocable game credential. A game credential is durable, with no fixed expiry, so its expiresAt is null; a web bearer has one. Clients must accept both. It never returns a refresh credential.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 503 Service Unavailable: internal_error.
     */
    getAuthHandoffCredential(input?: GetAuthHandoffCredentialOperationInput): Promise<HandoffCredential | null>;
    /**
     * Exchange a game login handoff code
     *
     * Atomically consumes a one-use code after validating its integration, exact callback, expiry, and S256 verifier. Returns the bearer bound at creation and no refresh credential.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     */
    postAuthHandoffExchange(input: PostAuthHandoffExchangeOperationInput): Promise<ExchangeHandoffResponse | null>;
    /**
     * Login user
     *
     * Signs a user in with their username or email and password. With the continuation token of an SSO sign-in that ended in link_required, the provider is linked to the account before the session is issued. A wrong password leaves the token usable. An unknown or expired token, or one for another account, answers continuation_invalid, and a refused link signs nobody in.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, username_or_email_required, continuation_invalid. 401 Unauthorized: unauthorized. 403 Forbidden: user_unverified, account_disabled, account_banned. 409 Conflict: identity_already_linked, provider_already_linked. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    postAuthLogin(input: PostAuthLoginOperationInput): Promise<LoginResponse | null>;
    /**
     * Logout user
     *
     * Ends the single session the presented refresh token belongs to, and signs the account out of every game it has connected so far, whichever browser approved it. Other browser sessions the user has open are left signed in; use the session endpoints to see or end those.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 500 Internal Server Error: internal_error, logout_failed.
     */
    postAuthLogout(input?: PostAuthLogoutOperationInput): Promise<null>;
    /**
     * Email a code that re-enables a disabled account
     *
     * Takes the reenableTicket from a sign-in's 403 account_disabled and emails a six-digit code to the account. The code lasts 15 minutes and replaces any earlier one. The ticket lasts 30 minutes from the sign-in that issued it, and a password reset ends it. A missing, unknown or expired ticket, or an account that can no longer be re-enabled, answers token_expired_or_not_found. One code can be sent a minute, and five a day.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, token_expired_or_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postAuthReenable(input: PostAuthReenableOperationInput): Promise<null>;
    /**
     * Re-enable a disabled account
     *
     * Takes the reenableTicket from a sign-in's 403 account_disabled and the code POST /auth/reenable emailed, and re-enables the account. Sign in again afterwards. A wrong or expired code, a missing or expired ticket, more than five attempts with one ticket or ten a day, or an account that can no longer be re-enabled all answer token_expired_or_not_found. The same ticket sent again within 15 minutes of the confirm that re-enabled the account answers 204, for a client that lost the first answer.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, token_expired_or_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postAuthReenableConfirm(input: PostAuthReenableConfirmOperationInput): Promise<null>;
    /**
     * Refresh user session
     *
     * Refresh user, using their refresh cookie
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized, failed_to_decode_json. 403 Forbidden: account_disabled, account_banned. 503 Service Unavailable: auth_unavailable.
     */
    postAuthRefresh(input?: PostAuthRefreshOperationInput): Promise<LoginResponse | null>;
    /**
     * Create a new account
     *
     * Creates the account for an email already verified via validate-email/confirm. A password signup is also signed in: the response carries the tokens POST /auth/login returns and sets the refresh cookie.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, email_required, email_invalid, password_required, password_invalid, username_invalid, date_of_birth_required, date_of_birth_invalid, jurisdiction_required, jurisdiction_invalid. 403 Forbidden: forbidden. 409 Conflict: email_exists, user_exists, email_registered_with_sso, email_registered_with_password, identity_already_linked, jurisdiction_mismatch. 500 Internal Server Error: internal_error, user_creation_failed. 503 Age assurance (k-ID) unavailable: age_assurance_unavailable.
     */
    postAuthSignup(input: PostAuthSignupOperationInput): Promise<SignupResponse | null>;
    /**
     * Confirm signup email verification code
     *
     * Confirms the 6-digit token sent by validate-email, unblocking account creation for that email. Secret must be the value validate-email/resend-code returned for this email.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, confirmation_code_required. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postAuthSignupConfirm(input: PostAuthSignupConfirmOperationInput): Promise<null>;
    /**
     * Resend signup email verification code
     *
     * Emails a new token for the in-flight verification, replacing the old one without extending its expiry; starts a new verification if none is in flight (expired, or deleted after too many wrong tokens). Secret must be the value validate-email/resend-code returned for this email.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, username_required. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postAuthSignupResendCode(input: PostAuthSignupResendCodeOperationInput): Promise<ResendConfirmationCodeResponse | null>;
    /**
     * Start signup email verification
     *
     * Checks the email is not already registered and emails it a 6-digit verification token, valid for 30 minutes. A new call replaces any verification in flight for the email, with a new token and secret. An email registered to an account that signs in only with SSO answers email_registered_with_sso: the player signs in with it and adds a password from settings.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, email_required, email_invalid. 409 Conflict: email_exists, email_registered_with_sso. 500 Internal Server Error: internal_error.
     */
    postAuthSignupValidateEmail(input: PostAuthSignupValidateEmailOperationInput): Promise<ValidateEmailResponse | null>;
    /**
     * Continue SSO federation after Cognito's sign-out
     *
     * Cognito's /logout returns the browser here after clearing Cognito's own session, for a sign-in or link that asked for the account chooser. This URL is the app client's registered sign-out URL. Redirects to Cognito's authorize endpoint for the sign-in the federation_state cookie names (Swagger 2.0 has no cookie parameter location to declare it here), without using the state up. A failure redirects to the completion URL with a code, as the callback does, and is only answered here without a completion URL configured.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: federation_state_invalid. 503 Service Unavailable: federation_unavailable.
     */
    getAuthSsoContinueUrl(): string;
    /**
     * Redeem an SSO sign-in's outcome
     *
     * The client calls this with the code the callback put in its URL and the verifier whose S256 hash started the sign-in. A code is redeemed once, within 5 minutes; an unknown, used or expired code, or the wrong verifier, answers federation_state_invalid. A failed sign-in answers with the error the callback hit: the same status, code and request id. Otherwise it answers how the sign-in ended, for a signup or link_required outcome the continuation token for the next step, and for a signed_in outcome the tokens, in the body and the refresh cookie as POST /auth/login answers them.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, federation_state_invalid, federation_provider_invalid. 401 Unauthorized: federation_exchange_failed, unauthorized. 403 Forbidden: account_disabled, account_banned. 409 Conflict: email_registered_with_password, email_registered_with_sso, identity_already_linked, provider_already_linked. 500 Internal Server Error: internal_error. 503 Service Unavailable: federation_unavailable, auth_unavailable.
     */
    postAuthSsoResult(input: PostAuthSsoResultOperationInput): Promise<FederatedResultResponse | null>;
    /**
     * Begin Cognito SSO federation
     *
     * Redirects to Cognito's hosted authorize endpoint for the named provider (google or apple), sending the browser straight to that provider. code_challenge is the S256 hash of a secret the client keeps: only the client presenting that secret can redeem the sign-in's outcome at POST /auth/sso/result. With prompt=select_account, and where Cognito's sign-out is configured, the browser first goes through Cognito's /logout to clear Cognito's own session, which returns it to GET /auth/sso/continue. Answers federation_unavailable when SSO is not configured for this environment. client=mobile and client=desktop return to the HTTPS mobile completion page (FEDERATION_MOBILE_COMPLETION_URL) instead of the web one; for desktop the page is given client=desktop, and client_state when sent, alongside the code, on success and failure alike. client_state is only accepted with client=desktop.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, unsupported_pkce, federation_provider_invalid. 503 Service Unavailable: federation_unavailable.
     */
    getAuthSsoProviderUrl(input: GetAuthSsoProviderOperationInput): string;
    /**
     * Avatar frame catalog
     *
     * Returns every equippable avatar frame and the URL of its image, so a client can render any frame reference a profile carries.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getAvatarFrames(): Promise<AvatarFramesResponse | null>;
    /**
     * List or look up catalog offers
     *
     * Without offerCode: the published catalogue, paged in offer code order; pass nextCursor back as after. With one or more offerCode (at most 50): every version of those codes that was ever published, unpaged, so an order for a retired version still resolves. Payments names an order by offerCode and catalogOfferVersion; a client joins the order to this list on that pair for its label and thumbnail.
     *
     * Tags: catalog.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getCatalogOffers(input?: GetCatalogOffersOperationInput): Promise<CatalogPage | null>;
    /**
     * Updates user last read
     *
     * Updates users last read for a channel
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_channel_id, invalid_message_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postChatChannelsChannelIdLastReadMessageId(input: PostChatChannelsChannelIdLastReadMessageIdOperationInput): Promise<null>;
    /**
     * Get channel messages
     *
     * Returns a paginated list of messages for the requested channel. **NOTE:** If a parentMessageId is not provided this will only return top level messages. A game credential reads only a session channel of its own app, and a child in that session also needs the age permission for the session's visibility, as on the socket.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_channel_id, invalid_before_message_id, invalid_parent_message_id, invalid_limit. 401 Unauthorized: unauthorized. 403 not_channel_member; an age code when the caller's age does not allow the channel's chat; or forbidden for a child in a game session without the age permission: forbidden, not_channel_member, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 auth_unavailable or age_assurance_unavailable: the caller's age permission could not be checked: auth_unavailable, age_assurance_unavailable.
     */
    getChatChannelsChannelIdMessages(input: GetChatChannelsChannelIdMessagesOperationInput): Promise<FetchMessagesResponse | null>;
    /**
     * Get users communities
     *
     * Returns an array of the users communities and their channels
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getChatCommunities(): Promise<Array<CommunitiesListResponse> | null>;
    /**
     * Create new chat community
     *
     * Creates and returns a new chat community owned by the caller. Visibility is required; a public community is open unless joinPolicy says invite_only, and private with open is 400. With `appId` it is a player's community about that game, which must be published, and its name cannot contain "official".
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_name, invalid_visibility, invalid_join_policy, app_not_published, official_name_reserved. 401 Unauthorized: unauthorized. 403 The caller's age does not allow communities: age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunities(input: PostChatCommunitiesOperationInput): Promise<CommunityResponse | null>;
    /**
     * Community Discovery
     *
     * Used to discover public accessible communities. The official community of a game that is not yet published is unlisted, like the game: it is joinable by id but left out here. A private community is never listed; an invite-only one is listed with joinPolicy invite_only and cannot be previewed or joined from here.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 The caller's age does not allow communities: age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    getChatCommunitiesDiscovery(input?: GetChatCommunitiesDiscoveryOperationInput): Promise<Array<PublicCommunitiesListResponse> | null>;
    /**
     * Community Discovery End Preview
     *
     * Used to end a preview of a public accessible community.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesDiscoveryCommunityIdEndPreview(input: PostChatCommunitiesDiscoveryCommunityIdEndPreviewOperationInput): Promise<null>;
    /**
     * Community Discovery Preview
     *
     * Used to preview a public, open community. An invite-only community is 403 and a private one is 404, the same as one that does not exist.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 The community is invite only, or the caller's age does not allow communities: community_invite_only, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesDiscoveryCommunityIdPreview(input: PostChatCommunitiesDiscoveryCommunityIdPreviewOperationInput): Promise<CommunitiesListResponse | null>;
    /**
     * Get community
     *
     * Returns the requested community if the calling user is a member
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityId(input: GetChatCommunitiesCommunityIdOperationInput): Promise<CommunitiesListResponse | null>;
    /**
     * Update chat community
     *
     * Updates and returns an existing chat community. The name and `appId` take community.edit. Visibility and join policy are the owner's alone: anyone else gets 403. Private without a join policy makes the community invite only, and private with open is 400. A game's official community stays public and open (409). `appId` links a player's community to a published game and null unlinks it; it is refused on a studio's community and on a game's official community. A player's community linked to a game cannot have "official" in its name.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_community_name, invalid_visibility, invalid_join_policy, invalid_app_id, app_not_published, official_name_reserved, bad_request. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 409 The community is a game's official community, which stays public and open: official_community_must_stay_public. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    patchChatCommunitiesCommunityId(input: PatchChatCommunitiesCommunityIdOperationInput): Promise<CommunityResponse | null>;
    /**
     * Delete chat community
     *
     * Deletes a chat community. Only its owner may delete it. An owner whose age does not allow communities may delete it only when no member could take it over; otherwise they transfer it. Members and previewers receive chat.community.deleted and stop receiving its events.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller does not own the community, or their age does not allow communities and a member could take it over: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteChatCommunitiesCommunityId(input: DeleteChatCommunitiesCommunityIdOperationInput): Promise<null>;
    /**
     * Get community channels
     *
     * Returns the channels of the community the caller can see, each with canSend. A caller with community.manage_channels also gets each channel's audience.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_community_member. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdChannels(input: GetChatCommunitiesCommunityIdChannelsOperationInput): Promise<Array<ChannelResponse> | null>;
    /**
     * Create a new channel
     *
     * Creates and Returns a new channel for the community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_channel_name. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdChannels(input: PostChatCommunitiesCommunityIdChannelsOperationInput): Promise<CreateChannelRow | null>;
    /**
     * Updates a channel
     *
     * Updates and Returns a existing channel
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_channel_name. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    patchChatCommunitiesCommunityIdChannelsChannelId(input: PatchChatCommunitiesCommunityIdChannelsChannelIdOperationInput): Promise<UpdateChannelRow | null>;
    /**
     * Set who can see and post in a channel
     *
     * Replaces the channel's view and send settings. Each is everyone, or listed: only the given roles and groups of the community, and the owner. The everyone role can't be listed. Needs community.manage_channels and sight of the channel; a manager who can't see it gets 404. Online members who gain or lose sight of the channel are sent chat.channel or chat.channel.removed.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_channel_id, invalid_channel_audience. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    putChatCommunitiesCommunityIdChannelsChannelIdAudience(input: PutChatCommunitiesCommunityIdChannelsChannelIdAudienceOperationInput): Promise<ChannelAudience | null>;
    /**
     * Get community groups
     *
     * Returns an array of groups for the community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_community_member. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdGroups(input: GetChatCommunitiesCommunityIdGroupsOperationInput): Promise<Array<GroupResponse> | null>;
    /**
     * Create community group
     *
     * Creates and returns a new group for the community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_group_name, invalid_emoji. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, emoji_not_owned, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdGroups(input: PostChatCommunitiesCommunityIdGroupsOperationInput): Promise<GroupResponse | null>;
    /**
     * Update community group
     *
     * Updates and returns a group for the community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_group_id, invalid_group_name, invalid_emoji. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, emoji_not_owned, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    patchChatCommunitiesCommunityIdGroupsGroupId(input: PatchChatCommunitiesCommunityIdGroupsGroupIdOperationInput): Promise<GroupResponse | null>;
    /**
     * Delete community group
     *
     * Deletes a community group
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteChatCommunitiesCommunityIdGroupsGroupId(input: DeleteChatCommunitiesCommunityIdGroupsGroupIdOperationInput): Promise<null>;
    /**
     * List community group members
     *
     * Returns a page of a community group's members, lowest user id first. Pass the `nextCursor` from a response back as `afterUserId` to get the following page; a null `nextCursor` is the end of the group.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id, invalid_member_id, invalid_limit. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_community_member. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdGroupsGroupIdMembers(input: GetChatCommunitiesCommunityIdGroupsGroupIdMembersOperationInput): Promise<CommunityGroupMembersPage | null>;
    /**
     * Add community group member
     *
     * Adds a user to a community group
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id, invalid_user_id. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdGroupsGroupIdMembersUserId(input: PostChatCommunitiesCommunityIdGroupsGroupIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Remove community group member
     *
     * Removes a user from a community group
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id, invalid_user_id. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteChatCommunitiesCommunityIdGroupsGroupIdMembersUserId(input: DeleteChatCommunitiesCommunityIdGroupsGroupIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Create community image
     *
     * Creates a community icon or cover image and returns a presigned upload URL. The image serves only once it is completed and has cleared review.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, image_fields_required, invalid_image_type, unsupported_content_type. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdImages(input: PostChatCommunitiesCommunityIdImagesOperationInput): Promise<CreateImageItemResponse | null>;
    /**
     * Mark community image complete
     *
     * Marks a community image as uploaded and promotes it once it has cleared review. Answers 202 while a verdict is pending and 422 when the image was rejected.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 409 Conflict: upload_missing, upload_content_type_mismatch. 422 Unprocessable Entity: media_rejected. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdImagesComplete(input: PostChatCommunitiesCommunityIdImagesCompleteOperationInput): Promise<Scanning | null>;
    /**
     * Clear community image
     *
     * Removes the community's icon or cover. Clearing an image the community does not have succeeds.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_image_type. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteChatCommunitiesCommunityIdImagesImageType(input: DeleteChatCommunitiesCommunityIdImagesImageTypeOperationInput): Promise<null>;
    /**
     * List community invites
     *
     * Returns a list of all invites for the following community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdInvites(input: GetChatCommunitiesCommunityIdInvitesOperationInput): Promise<Array<InviteResponse> | null>;
    /**
     * Creates new community invite
     *
     * This will create a new community invite with the provided details
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdInvites(input: PostChatCommunitiesCommunityIdInvitesOperationInput): Promise<InviteResponse | null>;
    /**
     * Join community
     *
     * Adds calling user as a member to the community. Only a public, open community can be joined here; the others are joined through an invite.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 The community is invite only, or the caller's age does not allow communities: community_invite_only, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 The community does not exist, is archived, or is private: resource_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdJoin(input: PostChatCommunitiesCommunityIdJoinOperationInput): Promise<null>;
    /**
     * List community join requests
     *
     * Returns a page of the community's pending join requests, oldest first, to its owner alone. Requesters the owner cannot interact with are left out. Pass the `nextCursor` from a response back as `afterRequestId` to get the following page; a null `nextCursor` is the end of the list.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, bad_request, invalid_limit. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdJoinRequests(input: GetChatCommunitiesCommunityIdJoinRequestsOperationInput): Promise<CommunityJoinRequestsPage | null>;
    /**
     * Request to join community
     *
     * Asks the owner of a public, invite-only community to let the caller in, and notifies them. An open community is joined instead (409), and a private one is 404, the same as one that does not exist. A player has one request per community. Asking again while it waits, or within 24 hours after the owner denied it, is 409 join_request_pending either way: the player is never told of a deny.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 The caller's age does not allow communities: age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 The community does not exist, is archived, or is private: resource_not_found. 409 The community is open, the caller is a member, or a request is pending: community_open, already_community_member, join_request_pending. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdJoinRequests(input: PostChatCommunitiesCommunityIdJoinRequestsOperationInput): Promise<null>;
    /**
     * Approve community join request
     *
     * Joins the requester to the community, as accepting an invite would. Only the owner may approve.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, bad_request. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 No pending request with this id in the community: request_not_found. 500 Internal Server Error: internal_error. 503 The requester's age check could not be made: age_assurance_unavailable.
     */
    postChatCommunitiesCommunityIdJoinRequestsRequestIdApprove(input: PostChatCommunitiesCommunityIdJoinRequestsRequestIdApproveOperationInput): Promise<null>;
    /**
     * Deny community join request
     *
     * Refuses the request without telling the requester, who may ask again 24 hours later. Only the owner may deny.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 No pending request with this id in the community: request_not_found. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdJoinRequestsRequestIdDeny(input: PostChatCommunitiesCommunityIdJoinRequestsRequestIdDenyOperationInput): Promise<null>;
    /**
     * Get community members
     *
     * Returns a page of the community's members, oldest membership first. Pass the `nextCursor` from a response back as `afterMemberId` to get the following page; a null `nextCursor` is the end of the roster. Members of the community and users currently previewing it may both read the roster.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_member_id, invalid_limit. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_community_member. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdMembers(input: GetChatCommunitiesCommunityIdMembersOperationInput): Promise<CommunityMembersPage | null>;
    /**
     * Remove community member
     *
     * Removes a current member from the community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_member_id, cannot_remove_owner. 401 Unauthorized: unauthorized. 403 The caller lacks the permission to remove someone else, or their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteChatCommunitiesCommunityIdMembersMemberId(input: DeleteChatCommunitiesCommunityIdMembersMemberIdOperationInput): Promise<null>;
    /**
     * Transfer chat community ownership
     *
     * Hands the community to another member, who becomes its owner with every owner right. Only the owner of a community they own directly may transfer it; one owned by a studio can't be. The new owner must be an active member whose account is in good standing, with no block between the two. The previous owner stays a member with the roles they already hold. Members receive chat.community.updated with the new ownerUserId.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_user_id, community_transfer_self_forbidden. 401 Unauthorized: unauthorized. 403 Not the owner, also when the community changed hands or was deleted during the request, or feature_disabled: transferring a community is switched off: forbidden, feature_disabled. 404 No member by that id who can take the community. A community deleted between the request's first two reads answers 404 too.: user_not_found. 409 The community is owned by a studio: community_owned_by_studio. 500 Internal Server Error: internal_error.
     */
    putChatCommunitiesCommunityIdOwner(input: PutChatCommunitiesCommunityIdOwnerOperationInput): Promise<CommunityResponse | null>;
    /**
     * Report Community
     *
     * Reports a community to Haiven, with the same reasons as a player or message. The caller can report the same community once per hour, and can't report one they own. **NOTE:** The community's owner is not notified. 503 `temporarily_unavailable` when deletions keep the report waiting longer than 5 seconds. Nothing was filed: retry shortly.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 Service Unavailable: temporarily_unavailable.
     */
    postChatCommunitiesCommunityIdReport(input: PostChatCommunitiesCommunityIdReportOperationInput): Promise<null>;
    /**
     * Get community stats
     *
     * Returns the community's activity summary: open reports, message rate and last activity. Restricted to callers holding community.view_insights, which is the owner unless a role has been granted it. messagesPerDay is the mean over the trailing seven days and previousMessagesPerDay the mean over the seven days before; lastActiveAt is null for a community with no visible messages.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getChatCommunitiesCommunityIdStats(input: GetChatCommunitiesCommunityIdStatsOperationInput): Promise<CommunityStatsResponse | null>;
    /**
     * List User DMs
     *
     * Returns a list of a users DMs **NOTE:** DMs with a blocked user are omitted, the friend carries a leftAt once they have left the dm, and a DM with someone no longer a friend is readOnly: its history is readable but sends are refused
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getChatMe(): Promise<Array<DMListing> | null>;
    /**
     * Leave DM
     *
     * Leaves a DM the user is a member of **NOTE:** The other member keeps the conversation and is notified over the websocket
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_channel_id. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    postChatMeChannelIdLeave(input: PostChatMeChannelIdLeaveOperationInput): Promise<null>;
    /**
     * Create new chat dm
     *
     * Creates and returns a new chat dm with the requested user **NOTE:** The two users must be friends, and a user cannot dm themselves A friend whose account is disabled, banned or locked by a failed parental consent answers user_not_found. Deleting an account ends its friendships, so a deleted friend answers not_friends.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_user_id, dm_self_forbidden. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_friends, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: user_not_found. 500 Internal Server Error: internal_error. 503 Service Unavailable: age_assurance_unavailable.
     */
    postChatMeUserId(input: PostChatMeUserIdOperationInput): Promise<DM | null>;
    /**
     * Create message
     *
     * Creates and returns a new message
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, content_required, invalid_channel_id, invalid_parent_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_channel_member, emoji_not_owned, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: auth_unavailable, age_assurance_unavailable.
     */
    postChatMessages(input: PostChatMessagesOperationInput): Promise<MessageSubmission | null>;
    /**
     * Edit message
     *
     * Edits and returns a message
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, content_required, invalid_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_message_author, emoji_not_owned, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: auth_unavailable, age_assurance_unavailable.
     */
    patchChatMessages(input: PatchChatMessagesOperationInput): Promise<MessageSubmission | null>;
    /**
     * Delete message
     *
     * Delete a message The user must be the message author or have the correct community permissions
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_message_id. 401 Unauthorized: unauthorized. 403 The caller is not the author and cannot moderate the channel, or their age does not allow communities: forbidden, not_message_author, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: message_not_found. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteChatMessagesMessageId(input: DeleteChatMessagesMessageIdOperationInput): Promise<MessageEvent | null>;
    /**
     * Add my reaction to a message
     *
     * Adds the caller's reaction with one emoji. The caller must be able to send in the message's channel. Adding the same reaction twice is not an error. A message holds up to 20 different emoji.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_channel_member, emoji_not_owned, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: message_not_found. 409 Conflict: reaction_limit_reached. 500 Internal Server Error: internal_error. 503 The age check could not be made: auth_unavailable, age_assurance_unavailable.
     */
    putChatMessagesMessageIdReactionsEmoji(input: PutChatMessagesMessageIdReactionsEmojiOperationInput): Promise<null>;
    /**
     * Remove my reaction from a message
     *
     * Removes the caller's reaction with one emoji. It succeeds whether or not the reaction existed.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    deleteChatMessagesMessageIdReactionsEmoji(input: DeleteChatMessagesMessageIdReactionsEmojiOperationInput): Promise<null>;
    /**
     * Report Message
     *
     * Reports a chat message to Haiven. The reported author and a snapshot of the message are resolved server-side, so only the reason and details are accepted from the caller. The caller must be a current member of the message's channel or, on a session channel, a former participant of that session reporting a message created during their participation. A game credential may report only a message in a session channel of its own app; any other message answers 403 message_not_accessible. A caller can report a given message only once. **NOTE:** The author of the reported message is not notified.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, report_reason_invalid, report_self_forbidden, report_limit_reached. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, message_not_accessible. 404 Not Found: message_not_found. 500 Internal Server Error: internal_error.
     */
    postChatMessagesMessageIdReport(input: PostChatMessagesMessageIdReportOperationInput): Promise<null>;
    /**
     * Grant a subscriber reward from a game server
     *
     * Records the game server's grant of one reward to a player against the player's current paid subscription period, as server_confirmed by the presented environment key. The rules are those of POST /users/me/rewards/claims. Through a registered sandbox environment the grant is a sandbox claim: it needs a player in the game's studio, has no subscription period, and can be made once until the reward is removed. To confirm a claim the player's client already made, use the confirm route instead: a second claim of the same reward is reward_already_claimed. A new sandbox claim returns 503 until every serving task can read both claim tables.
     *
     * Tags: integrations, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 A malformed claim, an unknown integrationId, or a rewardRef that is not an active reward of the integration: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 reward_not_eligible: forbidden. 409 reward_already_claimed or reward_claim_conflict: resource_already_exists. 500 Internal Server Error: internal_error. 503 internal_error: internal_error.
     */
    postEnvironmentsRewardsClaims(input: PostEnvironmentsRewardsClaimsOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Confirm a player's reward claim from a game server
     *
     * Upgrades a client_reported claim of the key's own integration to server_confirmed. Confirming twice returns the confirmed claim. A claim of another integration is reported as not found.
     *
     * Tags: integrations, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postEnvironmentsRewardsClaimsClaimIdConfirm(input: PostEnvironmentsRewardsClaimsClaimIdConfirmOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Get my access to a game
     *
     * Returns whether the authenticated player may launch the game with this App ID, and why. An itemless game answers basis free when its admin free marker is set or a studio-set zero price has taken effect. Listed access items take precedence. The owner or a current member of a studio that owns the game gets basis granted when a purchase, a held access item, or free access does not already supply a basis. A game that is missing answers 404, and so does any game but the credential's own for a game credential. An unpublished game answers its own game credential and the caller's studio; a web bearer outside the studio gets 404. 403 forbidden means the bearer is a web token where only a game credential is accepted. 401 means the bearer was refused (missing, invalid, expired, or no account behind it) and the player must sign in again; 503 auth_unavailable means the bearer verified but the account could not be read, and the client retries. 429 rate_limited carries Retry-After in seconds.
     *
     * Tags: games.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getGamesAccess(): Promise<GameAccessResponse | null>;
    /**
     * List sessions I can join
     *
     * Open public sessions, and friends sessions of a host who is the caller's friend, newest first, 50 a page. Sessions the caller's age group, a block or a signed-out account could not join are left out, and mixed-age sessions are never listed.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getGamesSessions(input?: GetGamesSessionsOperationInput): Promise<SessionList | null>;
    /**
     * Create a peer-to-peer session
     *
     * Opens a session with the caller as host, bound to the caller's game socket named by connectionId. The server decides the age group and the relay policy; public, child and mixed-age sessions are always relay-only. A repeated admissionId with the same body and resumeToken returns the first answer; with anything else it is 409 already_in_session. 409 connection_not_bound means connectionId is not a live game socket of this game and integration.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, game_access_required, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: session_not_found. 409 Conflict: connection_not_bound, already_in_session. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable, relay_unavailable.
     */
    postGamesSessions(input: PostGamesSessionsOperationInput): Promise<CreateResponse | null>;
    /**
     * Get a session's roster
     *
     * The session and its current members, for a current member only. The host SDK reads it every 30 seconds to reconcile its connections.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getGamesSessionsSessionId(input: GetGamesSessionsSessionIdOperationInput): Promise<Roster | null>;
    /**
     * Update a session
     *
     * The host locks or unlocks the session, changes its visibility within its relay policy, or replaces its metadata. A change to private generates a new joinCode and a change away from private clears it. Every member receives session.updated.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found. 409 Conflict: session_update_refused. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    patchGamesSessionsSessionId(input: PatchGamesSessionsSessionIdOperationInput): Promise<Roster | null>;
    /**
     * Declare a session chat
     *
     * With memberUserIds, creates a chat that only the listed players read and send on: a team, a two-player private chat or a small group. With {"kind":"global","key":"..."}, the host defines a global chat. Current and later participants join it. The key is unique in the session, and a session can have at most 16 game-defined global chats. chatChannelId on create, join and the roster identifies the automatic global chat. The roster lists additional game-defined global chats as globalChats. Any signed-in current participant may declare a member chat. For a global declaration, a current participant who is not the host gets 403 forbidden, and an outsider gets 404 session_not_found. A member list holds 2 to 16 current members, each once, the caller among them, and never changes. A global chat sends no memberUserIds. The 201 body and session.chat.declared carry kind, and a game-defined global chat also carries key. A member who blocked the declarer sees neither the declaration event nor the chat in memberChats. The declaration still succeeds. 404 resource_not_found answers a listed player who is not a current member or who is signed out, the same for both. 400 bad_request answers a seventeenth game-defined global chat. 409 resource_already_exists answers a global chat key the session already has. A child is listed whatever its parent allows. Sending, reading and receiving member-chat messages require the direct-message permission and a parental allowlist covering every other member. Global chats use the session's visibility rule.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found, resource_not_found. 409 Conflict: resource_already_exists. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    postGamesSessionsSessionIdChats(input: PostGamesSessionsSessionIdChatsOperationInput): Promise<DeclareChatResponse | null>;
    /**
     * Invite a friend to a session
     *
     * Sends the friend a Haiven notification with the game and the session. An invite lets the friend join a friends or private session. 404 resource_not_found answers a user who is not the caller's friend, is blocked, or fails the session's age rule.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found, resource_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    postGamesSessionsSessionIdInvites(input: PostGamesSessionsSessionIdInvitesOperationInput): Promise<null>;
    /**
     * Join a peer-to-peer session
     *
     * Admits the caller as a guest, bound to the caller's game socket named by connectionId. 404 session_not_found answers a missing session and every hidden refusal alike: age group, block, visibility and the mixed-age rule. 403 game_access_required comes after those checks, so it never reveals a hidden session; the SDK offers the store page.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, kicked_from_session, game_access_required, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: session_not_found. 409 Conflict: connection_not_bound, already_in_session, session_locked, session_full. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    postGamesSessionsSessionIdMembers(input: PostGamesSessionsSessionIdMembersOperationInput): Promise<JoinResponse | null>;
    /**
     * Leave a session
     *
     * Ends the caller's participation. The host's leave closes the session for every member.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    deleteGamesSessionsSessionIdMembersMe(input: DeleteGamesSessionsSessionIdMembersMeOperationInput): Promise<null>;
    /**
     * Kick a member
     *
     * The host ends a guest's participation. The guest cannot rejoin this session.
     *
     * Tags: sessions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: session_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    deleteGamesSessionsSessionIdMembersUserId(input: DeleteGamesSessionsSessionIdMembersUserIdOperationInput): Promise<null>;
    /**
     * k-ID webhook receiver
     *
     * Receives signed event callbacks from k-ID. Not part of the public API surface.
     *
     * Tags: webhooks.
     *
     * Error codes (open: an unlisted code is still possible): 401 Invalid or missing signature: unauthorized. 500 A database write or cache invalidation failed; retry expected: internal_error. 503 Webhook receiver not configured: internal_error.
     */
    postHooksKid(): Promise<null>;
    /**
     * Submit webhook form
     *
     * Accepts form submissions and stores them in the database
     *
     * Tags: webhooks.
     *
     * Error codes (open: an unlisted code is still possible): 400 player-beta and early-developer need an email: bad_request, failed_to_decode_json, invalid_form_request, unsupported_content_type, hook_name_required, email_required. 404 Unknown hook: resource_not_found. 409 already_on_waitlist: the email already joined this hook's waitlist: already_on_waitlist. 500 Internal Server Error: internal_error.
     */
    postHooksName(input: PostHooksNameOperationInput): Promise<WebhookResponse | null>;
    /**
     * Grant a subscriber reward from a game server
     *
     * Records the game server's grant of one reward to a player against the player's current paid subscription period, as server_confirmed by the presented environment key. The rules are those of POST /users/me/rewards/claims. Through a registered sandbox environment the grant is a sandbox claim: it needs a player in the game's studio, has no subscription period, and can be made once until the reward is removed. To confirm a claim the player's client already made, use the confirm route instead: a second claim of the same reward is reward_already_claimed. A new sandbox claim returns 503 until every serving task can read both claim tables. Use POST /environments/rewards/claims. The /integrations path is a deprecated alias, served through the v0.1.0 SDK general release after the 0.1.0-preview line. Retirement can be tested in the v0.2.0 previews after consumer migration and contract compatibility checks.
     *
     * Tags: integrations, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 A malformed claim, an unknown integrationId, or a rewardRef that is not an active reward of the integration: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 reward_not_eligible: forbidden. 409 reward_already_claimed or reward_claim_conflict: resource_already_exists. 500 Internal Server Error: internal_error. 503 internal_error: internal_error.
     * @deprecated Deprecated.
     */
    postIntegrationsRewardsClaims(input: PostIntegrationsRewardsClaimsOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Confirm a player's reward claim from a game server
     *
     * Upgrades a client_reported claim of the key's own integration to server_confirmed. Confirming twice returns the confirmed claim. A claim of another integration is reported as not found. Use POST /environments/rewards/claims/{claim_id}/confirm. The /integrations path is a deprecated alias, served through the v0.1.0 SDK general release after the 0.1.0-preview line. Retirement can be tested in the v0.2.0 previews after consumer migration and contract compatibility checks.
     *
     * Tags: integrations, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     * @deprecated Deprecated.
     */
    postIntegrationsRewardsClaimsClaimIdConfirm(input: PostIntegrationsRewardsClaimsClaimIdConfirmOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Get invite
     *
     * Returns the details for an invite so the frontend can preview it before the user accepts.
     *
     * Tags: invites.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getInvitesCode(input: GetInvitesCodeOperationInput): Promise<InviteResponse | null>;
    /**
     * Accept invite
     *
     * Accepts an invite and joins the user to the related studio or community
     *
     * Tags: invites.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_invite_code, dev_eula_required. 401 Unauthorized: unauthorized. 403 Forbidden: age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error. 503 Service Unavailable: age_assurance_unavailable.
     */
    postInvitesCode(input: PostInvitesCodeOperationInput): Promise<null>;
    /**
     * Delete invite
     *
     * Deletes an invite if it was created by the requesting user or the requesting user has the correct permissions. Deleting someone else's community invite also needs the caller's age to allow communities.
     *
     * Tags: invites.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deleteInvitesCode(input: DeleteInvitesCodeOperationInput): Promise<null>;
    /**
     * Accept a legal document
     *
     * Records the caller's agreement to the current version of a document. Accepting a version that is no longer current is refused rather than recorded.
     *
     * Tags: legal.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 409 Conflict: legal_version_stale. 500 Internal Server Error: internal_error.
     */
    postLegalAccept(input: PostLegalAcceptOperationInput): Promise<null>;
    /**
     * Get the current legal document
     *
     * Returns the current published document of a type, or 204 when none is published. Public: the signup page reads this before an account exists.
     *
     * Tags: legal.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 500 Internal Server Error: internal_error.
     */
    getLegalType(input: GetLegalTypeOperationInput): Promise<DocumentResponse | null>;
    /**
     * Permalink to the current legal document
     *
     * Redirects to the current published PDF, or 204 when none is published. The CDN URL is version-scoped, so this is the only link that stays valid across a version bump -- it is what the marketing site should point at.
     *
     * Tags: legal.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 500 Internal Server Error: internal_error.
     */
    getLegalTypePdf(input: GetLegalTypePdfOperationInput): Promise<null>;
    /**
     * The current Message of the Day, before sign-in
     *
     * Returns the active platform Message of the Day for a game whose player has not linked a Haiven account yet, so the game can show it next to its sign-in prompt. Send the public Environment ID used by the login handoff. An unknown ID returns 400. Answers 204 when no message is active. A signed-in SDK connection receives the same message as the `motd` WebSocket event.
     *
     * Tags: motd.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    getMotd(input?: GetMotdOperationInput): Promise<Motd | null>;
    /**
     * OnLoad notifications for the current user
     *
     * Returns the full notification list and the unread subset for the authenticated user. Intended to be called by clients on connect/boot to seed local state before subscribing for live updates over the websocket.
     *
     * Tags: notifications.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getNotifications(): Promise<OnLoadResponse | null>;
    /**
     * List unread notifications for the current user
     *
     * Tags: notifications.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getNotificationsUnread(): Promise<Array<Notification> | null>;
    /**
     * List available permission definitions for a scope
     *
     * Returns the definitions of permissions that can be assigned to a scope
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized.
     */
    getPermissionsDefinitions(input: GetPermissionsDefinitionsOperationInput): Promise<Array<Definition> | null>;
    /**
     * List roles for a resource
     *
     * Returns all roles defined for the given community, studio, or app
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getPermissionsResourceIdRoles(input: GetPermissionsResourceIdRolesOperationInput): Promise<Array<Role> | null>;
    /**
     * Create a role for a resource
     *
     * Creates a new role with the given permissions for a community, studio, or app
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or, for a community's roles, their age does not allow communities: forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postPermissionsResourceIdRoles(input: PostPermissionsResourceIdRolesOperationInput): Promise<Role | null>;
    /**
     * Update a role
     *
     * Updates the name, color, icon and/or permissions of an existing role. The everyone role takes only permissions, color and icon.
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or, for a community's roles, their age does not allow communities: forbidden, role_not_owned, role_not_in_scope, system_role_forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    patchPermissionsResourceIdRolesRoleId(input: PatchPermissionsResourceIdRolesRoleIdOperationInput): Promise<Role | null>;
    /**
     * Delete a role
     *
     * Deletes a role from the given community, studio, or app
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or, for a community's roles, their age does not allow communities: forbidden, role_not_owned, role_not_in_scope, system_role_forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deletePermissionsResourceIdRolesRoleId(input: DeletePermissionsResourceIdRolesRoleIdOperationInput): Promise<null>;
    /**
     * Assign a role to a member
     *
     * Assigns an existing role to a member of the given community, studio, or app scope.
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or, for a community's roles, their age does not allow communities: forbidden, role_not_owned, role_not_in_scope, system_role_forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postPermissionsResourceIdRolesRoleIdMembersUserId(input: PostPermissionsResourceIdRolesRoleIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Revoke a role from a member
     *
     * Removes a role from a member of the given community, studio, or app scope.
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller lacks the permission, or, for a community's roles, their age does not allow communities: forbidden, role_not_owned, role_not_in_scope, system_role_forbidden, age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    deletePermissionsResourceIdRolesRoleIdMembersUserId(input: DeletePermissionsResourceIdRolesRoleIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Get the offline snapshot keys
     *
     * Returns the key set that verifies signed offline snapshots: a JWS with typ haiven-offline-keys+jwt, signed by a root key built into the SDK, over the public signing keys. keySet is null when both offline snapshots are off. Caches may keep the answer for an hour (Cache-Control: public, max-age=3600). The route takes no credential. 429 rate_limited carries Retry-After in seconds.
     *
     * Tags: public.
     *
     * Error codes (open: an unlisted code is still possible): 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    getPublicOfflineKeys(): Promise<KeysResponse | null>;
    /**
     * Gets Public studio profile
     *
     * Returns a publice studio profile using the provided studio slug
     *
     * Tags: public.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getPublicStudiosSlug(input: GetPublicStudiosSlugOperationInput): Promise<StudioProfileResponse | null>;
    /**
     * Gets public user profile
     *
     * Returns a public user profile using the provided username. Authentication is optional: an anonymous caller sees profiles set to public, and a signed-in caller also sees the profiles of friends who allow it, along with the user's presence. A profile the caller may not see answers 200 with identity fields only.
     *
     * Tags: public.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: username_required. 401 Unauthorized: unauthorized. 404 Not Found: user_not_found. 500 Internal Server Error: internal_error.
     */
    getPublicUsersUsername(input: GetPublicUsersUsernameOperationInput): Promise<PublicUserProfileResponse | null>;
    /**
     * Ingest SDK analytics events
     *
     * Accepts a batch of SDK analytics events. A current valid event is stored exactly once, keyed by its eventId, so a batch can be retried after a failure. An account under the minor floor keeps only Essential game.launch and sdk.health events, with no player, no session and no host properties beyond sdk.health status. Every other valid event for that account, and every legacy player-action type, is counted in accepted and not stored, including on retry. Invalid events are refused one by one and listed in rejected. Every other event is stored, except a discard described above. A 400 means the whole batch can never succeed: an empty or oversized batch, an unknown integrationId, or an unsupported context value. A bearer token is optional. When present it must be valid, and it attributes the events to its account; the body never names a player. A game credential is accepted for its own integrationId only; another one answers 403 forbidden.
     *
     * Tags: analytics.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postSdkAnalyticsEvents(input: PostSdkAnalyticsEventsOperationInput): Promise<IngestAnalyticsResponse | null>;
    /**
     * Report an SDK error
     *
     * Accepts one bounded, retry-safe SDK error report. Stack traces and arbitrary metadata are not accepted. Message is optional. Each annotation requires provenance and context, and neither should contain secrets. A stored report answers accepted true the first time and duplicate true on retry. A report from an account under the minor floor is not stored: it answers accepted true and duplicate false on every attempt, including a retry. Annotations identify their provenance as user or agent. A bearer token is optional; when present it must be valid and attributes the report to its account. A game credential is accepted for its own runtime.integrationId only; another one answers 403 forbidden.
     *
     * Tags: telemetry.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postSdkTelemetryErrors(input: PostSdkTelemetryErrorsOperationInput): Promise<ReportTelemetryErrorResponse | null>;
    /**
     * Protected Search
     *
     * Used to search all publicly accessible and private objects. Users and username need the caller's age to allow friend discovery, and communities to allow communities; otherwise that type is left out, as for a signed-out caller. This is designed to be fast and return quickly as a result it will always return a 200. The client should inspect the response body to determine a success state.
     *
     * Tags: search.
     */
    getSearch(input: GetSearchOperationInput): Promise<SearchMatchResponse | null>;
    /**
     * The store front
     *
     * Everything the store page shows in one call: the featured hero and the shelves under it. Public.
     *
     * Tags: store.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getStore(): Promise<StoreFront | null>;
    /**
     * Store Search
     *
     * Used to search all publicly accessible objects. This is designed to be fast and return quickly as a result it will always return a 200. The client should inspect the response body to determine a success state.
     *
     * Tags: search.
     */
    getStoreSearch(input: GetStoreSearchOperationInput): Promise<SearchMatchResponse | null>;
    /**
     * Get my subscription
     *
     * returns the caller's subscription status, access end, the purchaseRevision a new purchase must quote, and any open purchase
     *
     * Tags: subscriptions.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getSubscriptionsMe(): Promise<SubscriptionState | null>;
    /**
     * Reserve a subscription period for Credits
     *
     * reserves the next period and authorizes its funding; the client then buys fundingOfferCode in payments if it lacks the Credits, and pays before acceptBefore
     *
     * Tags: subscriptions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json. 401 Unauthorized: unauthorized. 409 Conflict: stale_purchase_revision, purchase_in_progress. 500 Internal Server Error: internal_error. 503 Service Unavailable: purchase_unavailable.
     */
    postSubscriptionsMePurchases(input: PostSubscriptionsMePurchasesOperationInput): Promise<Purchase | null>;
    /**
     * Pay a reserved subscription period with Credits
     *
     * sends the one spend of the reservation to payments and returns at once; the outcome arrives from payments. A repeated call sends nothing and returns the current state. After acceptBefore the reservation is cancelled and 409 accept_before_expired is returned.
     *
     * Tags: subscriptions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 409 Conflict: accept_before_expired. 500 Internal Server Error: internal_error. 503 Service Unavailable: purchase_unavailable.
     */
    postSubscriptionsMePurchasesPurchaseIntentIdPay(input: PostSubscriptionsMePurchasesPurchaseIntentIdPayOperationInput): Promise<Purchase | null>;
    /**
     * Username Taken
     *
     * Used during signup to check if a user name is taken, and at sign-in to check whether the username or email entered belongs to an account. An email matches only an account with a username and password sign-in. Where logins restore a missing account record, a password user left in Cognito without one also matches, so the player can sign in and have it restored.
     *
     * Tags: search.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     */
    getUsernameTaken(input: GetUsernameTakenOperationInput): Promise<SearchMatchResponse | null>;
    /**
     * Get current users session
     *
     * returns the current users session for the frontend
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMe(): Promise<CurrentUserSessionResponse | null>;
    /**
     * Updates a user
     *
     * Updates only the user's display name. The email cannot be changed here, and an email field is ignored.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    patchUsersMe(input: PatchUsersMeOperationInput): Promise<CurrentUserSessionResponse | null>;
    /**
     * Get the caller's age-gate status
     *
     * Returns Haiven's stored age classification plus, when a k-id session or pending consent challenge is linked, live detail fetched from k-id (session-level consent state, challenge url/OTP). lockedFeatures lists the features the age gate refuses the caller now, each with the code a refused request carries, so a client can show a lock before a request is refused. It is empty when nothing is locked and absent when it could not be worked out. Never includes k-id's own permission lists or identifiers.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeAgeGate(): Promise<AgeGateStatus | null>;
    /**
     * Generate a fresh OTP for the caller's pending consent challenge
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 404 No pending challenge: resource_not_found. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateChallengeGenerateOtp(): Promise<GenerateOTPResponse | null>;
    /**
     * Request a new parental consent after a failed one
     *
     * For an account a failed parental consent locked: once the wait shown as consentRetryAt in GET /users/me/age-gate is over, starts a new consent challenge from the stored date of birth and jurisdiction. The lock stays until the new consent passes. While it waits for the parent, the challenge can be sent again with send-email or generate-otp, and another retry answers age_gate_nothing_to_retry. A retry that needs no consent lifts the lock at once.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 409 Nothing to retry, a retry is already waiting for the parent, the wait is not over, or no stored jurisdiction: age_gate_nothing_to_retry, age_gate_retry_not_yet, age_gate_jurisdiction_unknown. 503 k-ID unavailable or not configured: age_assurance_unavailable.
     */
    postUsersMeAgeGateChallengeRetry(): Promise<AgeCheckResponse | null>;
    /**
     * (Re)send the caller's pending consent challenge by email
     *
     * Sends or resends the caller's own pending VPC consent challenge to a parent/guardian email. Resolves the challenge server-side from the caller's session -- a request cannot name someone else's challenge.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 No pending challenge: resource_not_found. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateChallengeSendEmail(input?: PostUsersMeAgeGateChallengeSendEmailOperationInput): Promise<null>;
    /**
     * Run the age gate for an existing account
     *
     * For an account with no age band yet (created before age assurance, or reset by k-ID's Session.Delete): runs the same k-ID age gate signup runs and stores the result the same way, including a parental-consent challenge for a Digital Minor. A date of birth or jurisdiction already stored is reused and may be omitted; a different one is refused.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, date_of_birth_required, date_of_birth_invalid, jurisdiction_required, jurisdiction_invalid. 401 Unauthorized: unauthorized. 409 Already classified, or conflicts with stored details: age_gate_already_classified, age_gate_details_on_file. 503 k-ID unavailable or not configured: age_assurance_unavailable.
     */
    postUsersMeAgeGateCheck(input: PostUsersMeAgeGateCheckOperationInput): Promise<AgeCheckResponse | null>;
    /**
     * Enable a feature the player may turn on themselves
     *
     * Turns on the feature a player_opt_in_required refusal named, at the player's request. k-ID turns it on at once (status unlocked). status none means it is not a feature of the caller's that waits on their own say, including a name that is not a feature at all.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Malformed body, or k-ID rejected the request: failed_to_decode_json, age_gate_vendor_rejected. 401 Unauthorized: unauthorized. 404 No k-ID session linked: age_gate_no_active_session. 503 k-ID unavailable or not configured: age_assurance_unavailable.
     */
    postUsersMeAgeGateEnableFeature(input: PostUsersMeAgeGateEnableFeatureOperationInput): Promise<AgeGateUpgradeResponse | null>;
    /**
     * Cancel the caller's pending Verified Parent Linking invite
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 404 No pending invite: resource_not_found. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateParentLinkCancel(): Promise<ParentLinkCancelResponse | null>;
    /**
     * Send a Verified Parent Linking (VPL) invite
     *
     * Non-blocking, opt-in: the caller keeps full access while this resolves. Distinct from the VPC consent gate. Requires an active session and that k-id has enabled VPL for this organization.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 No active session: resource_not_found. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateParentLinkInvite(input: PostUsersMeAgeGateParentLinkInviteOperationInput): Promise<ParentLinkInviteResponse | null>;
    /**
     * Get the status of the caller's most recent Verified Parent Linking invite
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 404 No tracked invite: resource_not_found. 503 k-ID unavailable or not configured: internal_error.
     */
    getUsersMeAgeGateParentLinkStatus(): Promise<ParentLinkStatus | null>;
    /**
     * Ask a parent to approve the caller's locked features
     *
     * Asks k-ID for a parent's approval of the caller's features that wait on one, and has k-ID email the request to parentEmail. status challenge carries the request's url and one-time password, for a parent who is with the player; none means nothing waits on a parent; unlocked means k-ID turned the features on without asking. The result arrives as agegate.updated with reason permissions_changed. The features are chosen server-side.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Missing or malformed parentEmail, or k-ID rejected the request: bad_request, failed_to_decode_json, email_invalid, age_gate_vendor_rejected. 401 Unauthorized: unauthorized. 404 No k-ID session linked: age_gate_no_active_session. 503 k-ID unavailable or not configured: age_assurance_unavailable.
     */
    postUsersMeAgeGateRequestAccess(input: PostUsersMeAgeGateRequestAccessOperationInput): Promise<AgeGateUpgradeResponse | null>;
    /**
     * Unlock the caller's features that wait on their own verified age
     *
     * Asks k-ID to turn on the caller's features that are locked until the player proves their age. k-ID turns them on at once when the player's age is already proven (status unlocked), or answers with a check to complete at challenge.url (status challenge). status none means k-ID turned nothing on and asked for no check: nothing is waiting on the player's age, or the age the player has already proven is below what the features need, so they stay locked and lockedFeatures still lists them. The features are chosen server-side; the request names none.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 k-ID rejected the request: age_gate_vendor_rejected. 401 Unauthorized: unauthorized. 404 No k-ID session linked: age_gate_no_active_session. 503 k-ID unavailable or not configured: age_assurance_unavailable.
     */
    postUsersMeAgeGateUpgrade(): Promise<AgeGateUpgradeResponse | null>;
    /**
     * Perform access age verification
     *
     * Runs k-ID's general-purpose verification waterfall for the caller's own account. jurisdiction is always the account's own stored country_code, never accepted from the request.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationAccessAgeVerification(input: PostUsersMeAgeGateVerificationAccessAgeVerificationOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform an age appeal
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationAgeAppeal(input: PostUsersMeAgeGateVerificationAgeAppealOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform AgeKey verification
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationAgeKey(input: PostUsersMeAgeGateVerificationAgeKeyOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform ConnectID verification
     *
     * Only available for Australia -- enforced by k-ID, not by this endpoint.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationConnectId(input: PostUsersMeAgeGateVerificationConnectIdOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform credit card verification
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationCreditCard(input: PostUsersMeAgeGateVerificationCreditCardOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform a custom (k-ID-dashboard-configured) age verification scenario
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Missing scenarioId: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationCustom(input: PostUsersMeAgeGateVerificationCustomOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform facial age estimation
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationFacialAgeEstimation(input: PostUsersMeAgeGateVerificationFacialAgeEstimationOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform ID document verification
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationId(input: PostUsersMeAgeGateVerificationIdOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Appeal the account's stored jurisdiction
     *
     * claimedJurisdiction is the one field on this whole surface that legitimately comes from the caller rather than the account's own stored value -- asserting a different jurisdiction is the entire point of an appeal.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Missing claimedJurisdiction: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationJurisdictionAppeal(input: PostUsersMeAgeGateVerificationJurisdictionAppealOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Perform trusted adult verification
     *
     * subjectEmail is required for this endpoint, unlike every sibling verification endpoint.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 400 Missing subjectEmail: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateVerificationTrustedAdult(input: PostUsersMeAgeGateVerificationTrustedAdultOperationInput): Promise<VerificationHandleResponse | null>;
    /**
     * Generate the hosted age gate widget URL
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateWidgetsAgeGate(): Promise<WidgetURLResponse | null>;
    /**
     * Generate the hosted data-notices widget URL
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateWidgetsDirectNotices(): Promise<WidgetURLResponse | null>;
    /**
     * Generate the hosted end-to-end (age gate + VPC) widget URL
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 409 No stored jurisdiction on this account: resource_already_exists. 503 k-ID unavailable or not configured: internal_error.
     */
    postUsersMeAgeGateWidgetsE2e(): Promise<WidgetURLResponse | null>;
    /**
     * Read the caller's latest ban
     *
     * Returns the latest ban on the account and its appeal, or a null ban when there is none. A ban in force refuses the session, so a ban read here has ended, or an approved appeal ended it. appealable says whether it can still be appealed, until appealDeadline, with POST /users/me/ban/appeal and the ban's id. appealResolution is approved or rejected once an admin has answered the appeal.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeBan(): Promise<AccountBanResponse | null>;
    /**
     * Appeal the caller's latest ban
     *
     * Files the one appeal of the latest ban on the account, once it has ended: while it is in force, the refused sign-in's appealTicket and POST /auth/ban-appeal file it. An admin answers it, and the answer is emailed. banId is the id GET /users/me/ban returned. When it is no longer the latest ban, because a newer one replaced it or a lift left an earlier ban as the latest, it answers ban_changed, and the client reads the ban again before appealing. A missing banId, or a blank message or one over 2,000 characters, answers bad_request. A ban already appealed answers ban_already_appealed, and no ban, or one that can no longer be appealed, answers ban_appeal_closed.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, bad_request. 401 Unauthorized: unauthorized. 409 Conflict: ban_changed, ban_already_appealed, ban_appeal_closed. 500 Internal Server Error: internal_error.
     */
    postUsersMeBanAppeal(input: PostUsersMeBanAppealOperationInput): Promise<null>;
    /**
     * List My blocked users
     *
     * Returns the users the calling user has blocked, newest first, with each one's username, display name, profile image and avatar frame.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMeBlock(): Promise<Array<BlockedUser> | null>;
    /**
     * Block User
     *
     * Blocks the user for the calling user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postUsersMeBlockUserId(input: PostUsersMeBlockUserIdOperationInput): Promise<UserBlock | null>;
    /**
     * The caller's latest data export
     *
     * The account's latest export, from the export button or support, or null when it has none. downloadable is the newest archive that can still be downloaded, the one /download links, or null when there is none: while a newer request is queued, building or failed it is an older export, so show its date. nextAllowedAt is when the 24 hours since the last request from the button end, or null when they have. A request still answers 409 `data_export_pending` while that export is queued or building, which `export` doesn't show when support queued one since.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 feature_disabled: data exports are switched off: feature_disabled. 500 Internal Server Error: internal_error.
     */
    getUsersMeDataExport(): Promise<DataExportStatusResponse | null>;
    /**
     * Request a copy of the caller's data
     *
     * Queues an export of everything the account holds. It is built in the next daily run, at 04:00 UTC, and kept for 7 days. The account is emailed at once that it is coming, and again when it is ready. One export can be requested every 24 hours, counted from the last request: 429 `data_export_too_soon` says when in `nextAllowedAt` and `Retry-After`. Support can queue one sooner. 409 `data_export_pending` while the last one is still being built.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 feature_disabled: data exports are switched off: feature_disabled. 409 Conflict: data_export_pending. 429 Too Many Requests: data_export_too_soon, rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: data_export_unavailable.
     */
    postUsersMeDataExport(): Promise<DataExportStatusResponse | null>;
    /**
     * Download the caller's newest ready data export
     *
     * A link that downloads the ZIP archive of the account's newest ready export for 5 minutes, also while a later request is queued or has failed. Ask again for a new link while the export is ready; downloading doesn't affect when the next export can be requested. 409 `data_export_not_ready` when no export is ready: none was built, or the last one built has expired.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 feature_disabled: data exports are switched off: feature_disabled. 409 Conflict: data_export_not_ready. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: data_export_unavailable.
     */
    getUsersMeDataExportDownload(): Promise<DataExportDownloadResponse | null>;
    /**
     * Disable the caller's account
     *
     * Disables the account and signs it out everywhere. Signing in before deleteAfter leads to re-enabling it; after deleteAfter its profile is deleted. Financial and safety records are kept, as the Privacy Policy describes. Messages in communities and direct messages stay, shown as from a deleted user, unless they are deleted while the account is active. An account that owns communities directly is refused with 409 account_owns_communities, which lists them: each must be deleted or transferred to another member first. Communities owned through a studio don't count. Each studio the account owns goes to a member who can manage its members, or with no such member is frozen and deleted with the account; GET /users/me/disable/preview says which.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 feature_disabled: disabling an account is switched off: feature_disabled. 409 Conflict: account_owns_communities. 500 Internal Server Error: internal_error.
     */
    putUsersMeDisable(): Promise<DisableAccountResponse | null>;
    /**
     * Preview disabling the caller's account
     *
     * Says what disabling the account now would do to each studio it owns. A studio goes to newOwner: the member who joined first among those whose roles let them manage members, and whose account is in good standing. When newOwner is null, the studio is frozen until the account is re-enabled, its published games and its communities are archived, and it is deleted with the account. A studio the disable would leave as it is isn't listed. The disable picks the new owner again when it runs.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 feature_disabled: disabling an account is switched off: feature_disabled. 500 Internal Server Error: internal_error.
     */
    getUsersMeDisablePreview(): Promise<DisablePreviewResponse | null>;
    /**
     * List the emoji I own
     *
     * Returns the emoji packs the user owns. Standard emoji are not listed.
     *
     * Tags: emoji.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeEmoji(): Promise<ListResponse | null>;
    /**
     * Get my entitlements
     *
     * Returns the authenticated account's active item, subscription and founder entitlements, read in one statement. Every record carries source: haiven for what Haiven gave the player, game for an item a game defined or lists for access. A web bearer gets the whole account and projectionVersion. A game credential gets Haiven's records and its own game's, never another game's, and no projectionVersion. A credential through the game's Sandbox ID gets item records from the game's sandbox inventory instead: only what that game's Sandbox ID granted, so no Haiven item; subscription and founder records are the player's own. A game's answer carries revision, the first 16 hex characters of the SHA-256 of its records ordered by code, which is also the ETag, with Cache-Control: private, no-cache. A request whose If-None-Match names it answers 304 with no body. snapshot, the signed offline copy of the records, is present while the deployment's offline entitlements snapshot is on. The response never contains payment-provider, billing, ledger, or source-operation identifiers. 401 means the bearer was refused and the player must sign in again; 503 auth_unavailable means the bearer verified but the account could not be read, and the client retries. 429 rate_limited carries Retry-After in seconds.
     *
     * Tags: users, entitlements.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getUsersMeEntitlements(): Promise<AccountEntitlementsResponse | null>;
    /**
     * Feedback for the current user
     *
     * Processes feedback from the current user about the Haiven platform. **NOTE:** The total request body can be no larger than 40MB and all screenshots cannot exceed 30MB Feedback with the child_safety category is emailed to the moderation inbox instead of support, or to support when no moderation inbox is set.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    postUsersMeFeedback(input: PostUsersMeFeedbackOperationInput): Promise<null>;
    /**
     * The games I follow
     *
     * The games the caller follows as store cards, newest follow first.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeFollows(input?: GetUsersMeFollowsOperationInput): Promise<AppPage | null>;
    /**
     * List My Friends
     *
     * Returns all friends for the current user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMeFriends(): Promise<Array<FriendListing> | null>;
    /**
     * List My Friend Requests
     *
     * Returns all friend requests targeting the current user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMeFriendsRequests(): Promise<Array<FriendRequest> | null>;
    /**
     * List Pending Friend Requests
     *
     * Returns all pending friend requests the current user has sent to others
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMeFriendsRequestsPending(): Promise<Array<FriendRequest> | null>;
    /**
     * Create Friend Request
     *
     * Creates a new friend request for the target user. If the target already has a pending request to the caller it is accepted instead, so the returned status may be `accepted` rather than `pending`. A request the target previously declined may be re-sent once an hour; refusals until then answer 429 with a Retry-After header.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 403 The caller's age does not allow friend requests: age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 Not Found: user_not_found. 409 Conflict: resource_already_exists. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postUsersMeFriendsRequestsUserId(input: PostUsersMeFriendsRequestsUserIdOperationInput): Promise<UserRelationship | null>;
    /**
     * Remove Friend
     *
     * Removes a users friend using the provided relationship ID. A declined request is not removable — it holds the sender's re-request cooldown — and answers 404 like any relationship that is not the caller's.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    deleteUsersMeFriendsRelationshipId(input: DeleteUsersMeFriendsRelationshipIdOperationInput): Promise<RemovedFriend | null>;
    /**
     * Accept Friend Request
     *
     * Accepts a friend request from the calling user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 403 The caller's age does not allow friend requests: age_verification_required, parental_consent_required, child_lite_access_available, own_age_verification_required, player_opt_in_required, jurisdiction_prohibited. 404 No such request, or the sender's age no longer allows it: request_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 The age check could not be made: age_assurance_unavailable.
     */
    postUsersMeFriendsRelationshipIdRequestsAccept(input: PostUsersMeFriendsRelationshipIdRequestsAcceptOperationInput): Promise<UserRelationship | null>;
    /**
     * Decline Friend Request
     *
     * Declines a friend request from the calling user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    postUsersMeFriendsRelationshipIdRequestsDecline(input: PostUsersMeFriendsRelationshipIdRequestsDeclineOperationInput): Promise<null>;
    /**
     * Set Friend Settings
     *
     * Sets a users friend settings using the provided relationship ID
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchUsersMeFriendsRelationshipIdSettings(input: PatchUsersMeFriendsRelationshipIdSettingsOperationInput): Promise<UserFriendSetting | null>;
    /**
     * List my connected games
     *
     * Deprecated: a game credential issued now is stateless and has no record, so it is never listed. Lists only credentials issued before then: every live one plus at most 100 issued in the last 30 days, newest first, each with its finite expiresAt. The list empties as those expire; the route goes with them. A game credential cannot call this route.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     * @deprecated Deprecated.
     */
    getUsersMeGameCredentials(): Promise<GameCredentialsResponse | null>;
    /**
     * Sign out of all games by integration (deprecated)
     *
     * Deprecated, because disconnecting one game now signs out of all of them: use POST /users/me/game-credentials/sign-out. This signs the caller out of all games, as that route does, whichever integration it names.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     * @deprecated Deprecated.
     */
    deleteUsersMeGameCredentials(input: DeleteUsersMeGameCredentialsOperationInput): Promise<null>;
    /**
     * Sign out of all games
     *
     * Ends every game credential the caller has been issued so far, on every device, and closes the game sockets they opened. It advances the account's game logout watermark, as website logout does, without ending the web session. A game can get a new credential through the login handoff afterwards. A game credential cannot call this route.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     */
    postUsersMeGameCredentialsSignOut(): Promise<null>;
    /**
     * Sign out of all games by a legacy credential (deprecated)
     *
     * Deprecated, because one credential can no longer be revoked alone: use POST /users/me/game-credentials/sign-out. When credential_id is one of the caller's credentials issued before game credentials became stateless, this signs the caller out of all games, as that route does. Any other ID is not found. A game can get a new credential through the login handoff while the caller's web session is active.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: internal_error.
     * @deprecated Deprecated.
     */
    deleteUsersMeGameCredentialsCredentialId(input: DeleteUsersMeGameCredentialsCredentialIdOperationInput): Promise<null>;
    /**
     * My game library
     *
     * The games the caller holds, as store cards: every game with a store page that they hold an unrevoked grant for, bought or given. A game with no access items needs no grant, so a free one is not listed. Filters match the catalog's: `tag` may repeat and matches games carrying every tag given. `sort` is `recent` (newest to join the library first, the default) or `name`.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeGames(input?: GetUsersMeGamesOperationInput): Promise<AppPage | null>;
    /**
     * Create user image
     *
     * Creates a user profile or background image and returns a pre-signed upload URL
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, image_fields_required, invalid_image_type, unsupported_content_type. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    postUsersMeImages(input: PostUsersMeImagesOperationInput): Promise<CreateImageItemResponse | null>;
    /**
     * Mark user image complete
     *
     * Marks a user image as successfully uploaded to S3
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 409 Conflict: upload_missing, upload_content_type_mismatch. 500 Internal Server Error: internal_error.
     */
    postUsersMeImagesComplete(input: PostUsersMeImagesCompleteOperationInput): Promise<Scanning | null>;
    /**
     * Clear user image
     *
     * Removes the caller's profile or background image, along with an upload of it still in review. A client shows its default avatar for a profile without an image. Clearing an image the user does not have succeeds.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_image_type. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    deleteUsersMeImagesImageType(input: DeleteUsersMeImagesImageTypeOperationInput): Promise<null>;
    /**
     * User Interests
     *
     * Returns the requesting user's tailored-experience interests, defaulting to all false if never set
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeInterests(): Promise<Interests | null>;
    /**
     * Update user Interests
     *
     * Replaces the requesting user's tailored-experience interests
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    patchUsersMeInterests(input: PatchUsersMeInterestsOperationInput): Promise<Interests | null>;
    /**
     * Get my inventory
     *
     * Returns the items the authenticated account holds, read in one statement: each durable item once with quantity 1, and each consumable whose balance is above zero. Every record carries source: haiven for what Haiven gave the player, game for an item a game defined or lists for access. A web bearer gets every item with its kind. For a game item, appId identifies the game that defined it or, if none did, a game that lists it for access. gameId is a deprecated alias of that appId and carries the same number, served through the v0.1.0 SDK general release after the 0.1.0-preview line. Retirement can be tested in the v0.2.0 previews after consumer migration and contract compatibility checks. A game credential gets Haiven's items and its own game's items, with consumeAccess on each consumable, and neither id. A credential through the game's Sandbox ID gets the game's sandbox inventory instead: only what that game's Sandbox ID granted, kept apart from the player's live items on every deployment, so no Haiven item. A game's answer carries revision, the first 16 hex characters of the SHA-256 of its records ordered by ref, which is also the ETag, with Cache-Control: private, no-cache. A request whose If-None-Match names it answers 304 with no body. snapshot, the signed offline copy of the records, is present while the deployment's offline inventory snapshot is on. 401 means the bearer was refused and the player must sign in again; 503 auth_unavailable means the bearer verified but the account could not be read, and the client retries. 429 rate_limited carries Retry-After in seconds.
     *
     * Tags: users, inventory.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getUsersMeInventory(): Promise<InventoryResponse | null>;
    /**
     * Get User Invites
     *
     * Returns all active invites targeted at the current user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 500 Internal Server Error: internal_error.
     */
    getUsersMeInvites(): Promise<Array<InviteResponse> | null>;
    /**
     * Update Marketing Opt In
     *
     * Updates the authenticated user's marketing opt-in preference.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    putUsersMeMarketingOptIn(): Promise<null>;
    /**
     * Change current user password
     *
     * Allows current user only to change their password. Every other session the user has is ended; the one making the request stays signed in. Every game the account has connected is signed out.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_json, previous_password_required, new_password_required, passwords_match. 401 Unauthorized: unauthorized. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postUsersMePassword(input: PostUsersMePasswordOperationInput): Promise<null>;
    /**
     * Get My Presence
     *
     * Returns the current users unmasked presence and status
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMePresence(): Promise<PresenceMessage | null>;
    /**
     * Set User Presence
     *
     * Sets the current users presence
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 500 Internal Server Error: internal_error.
     */
    postUsersMePresenceAvailability(input: PostUsersMePresenceAvailabilityOperationInput): Promise<Availability | null>;
    /**
     * Clear User Presence
     *
     * Clears the current users presence
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    postUsersMePresenceAvailabilityClear(): Promise<null>;
    /**
     * Set User Status
     *
     * Sets the current users status
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 403 Forbidden: emoji_not_owned. 500 Internal Server Error: internal_error.
     */
    postUsersMePresenceStatus(input: PostUsersMePresenceStatusOperationInput): Promise<Status | null>;
    /**
     * Clear User Status
     *
     * Clears the current users status
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    postUsersMePresenceStatusClear(): Promise<null>;
    /**
     * Users Profile
     *
     * Returns the current users profile
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getUsersMeProfile(): Promise<UserProfileResponse | null>;
    /**
     * Update users profile
     *
     * Updates the current users profile. An absent field is left alone; an empty bio or headline clears it. Avatar frames are selected after server-side ownership validation.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, bio_too_long, headline_too_long, invalid_visibility, avatar_frame_invalid. 401 Unauthorized: unauthorized. 403 Avatar frame is not owned: avatar_frame_not_owned. 500 Internal Server Error: internal_error.
     */
    patchUsersMeProfile(input: PatchUsersMeProfileOperationInput): Promise<UpdateUserProfileResponse | null>;
    /**
     * Get user referral
     *
     * Returns the current users referral code. If the user doesn't already have a referral code one will be created and returned.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeReferrals(): Promise<ReferralResponse | null>;
    /**
     * List My blocked users
     *
     * Reports the user for the calling user Only the calling user can be provided as the reporter if another userID is provided the API will override it.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, report_reason_invalid, report_self_forbidden, report_limit_reached. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postUsersMeReport(input: PostUsersMeReportOperationInput): Promise<null>;
    /**
     * Claim a subscriber reward
     *
     * Records the authenticated player's claim of one reward of one game against their current paid subscription period, as client_reported. A reward is claimed once per player, game and period. A claim has no effect on the refund of the purchase that paid for the period: a refund reverses only what that purchase granted, and a claimed reward stays with the player. A registered sandbox keeps claims apart from live rewards. An eligible member of the owning studio can claim the sandbox reward once until the reward is removed, independently of live claims and subscription periods. Retrying with the same claimId returns the recorded claim with 200; the same claimId for a different claim is reward_claim_conflict. A new sandbox claim returns 503 until every serving task can read both claim tables. A sandbox claim already recorded is returned. Once the studio has defined any reward for the integration in the Studio Dashboard, rewardRef must name one of its active rewards, or the claim is a 400; an integration without defined rewards accepts any rewardRef.
     *
     * Tags: users, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 A malformed claim, an unknown integrationId, or a rewardRef that is not an active reward of the integration: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 reward_not_eligible: forbidden. 409 reward_already_claimed or reward_claim_conflict: resource_already_exists. 500 Internal Server Error: internal_error. 503 internal_error: internal_error.
     */
    postUsersMeRewardsClaims(input: PostUsersMeRewardsClaimsOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Get my subscriber-reward eligibility
     *
     * Returns whether the authenticated account may receive subscriber rewards, and the statuses games may see, read from the same versioned entitlement projection as GET /users/me/entitlements. A status such as founder does not make an account eligible; statuses report it separately. statuses[].code is an open vocabulary: a client keeps working when a code it does not know appears. A game branches on eligible or basis, never on a subscription product code. The route is on the game credential route list: it takes a game credential, and a web bearer only where the deployment allows one on game routes (development and sandbox); elsewhere a web bearer answers 403 forbidden. projectionVersion is left out of the answer to a game credential. To a game credential of a registered sandbox environment the answer has sandbox true, and a player outside the game's studio is not eligible.
     *
     * Tags: users, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getUsersMeRewardsEligibility(): Promise<RewardEligibilityResponse | null>;
    /**
     * List active sessions
     *
     * Lists the caller's active sessions, newest first, with the device and address each was opened from. Sessions opened before session tracking existed appear once they next refresh.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeSessions(): Promise<ListSessionsResponse | null>;
    /**
     * End all sessions
     *
     * Ends every session the caller has, including the one making the request. The caller's refresh cookie is cleared with them.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    deleteUsersMeSessions(): Promise<null>;
    /**
     * End one session
     *
     * Ends a single session by id, revoking its refresh token, and signs the account out of every game it has connected so far. A session id that is not the caller's reports as not found. Ending the session the request was made from also clears the caller's refresh cookie.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    deleteUsersMeSessionsSessionId(input: DeleteUsersMeSessionsSessionIdOperationInput): Promise<null>;
    /**
     * User Settings
     *
     * Returns the requesting users settings
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeSettings(): Promise<UserSettingsData | null>;
    /**
     * Update user Settings
     *
     * Update the current users settings NOTE: till settings are implemented fully this just returns status ok
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    patchUsersMeSettings(): Promise<null>;
    /**
     * List the caller's sign-in methods
     *
     * Whether the account has a username and password sign-in, and the Google and Apple identities linked to it with the email each provider gave, oldest first.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    getUsersMeSignInMethods(): Promise<SignInMethodsResponse | null>;
    /**
     * Add a password sign-in
     *
     * Gives an account that signs in only with SSO a username and password sign-in, under its existing Haiven username. The email is the account's own, or a different address verified first with validate-email and confirm, which then becomes the account's. An account that already has a password answers password_already_set.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, email_required, email_invalid, password_required, password_invalid. 401 Unauthorized: unauthorized. 403 Forbidden: email_not_verified. 409 Conflict: password_already_set, email_exists. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    postUsersMeSignInMethodsPassword(input: PostUsersMeSignInMethodsPasswordOperationInput): Promise<null>;
    /**
     * Begin linking an SSO provider
     *
     * Starts Cognito federation for the named provider (google or apple) to link it to the caller's account, and returns the URL to send the browser to. The response sets the federation_state cookie the callback checks, so it must be requested from the browser that follows the URL. Open the popup the flow runs in before calling this, or the browser blocks it. The callback links the identity whatever its email, sends the outcome to the account's sockets as account.identity.linked or account.identity.link.failed (with the error code, such as identity_already_linked), and redirects the popup to the completion URL with link=<provider> either way. An account that already has an identity from the provider answers provider_already_linked here.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: federation_provider_invalid. 401 Unauthorized: unauthorized. 409 Conflict: provider_already_linked. 500 Internal Server Error: internal_error. 503 Service Unavailable: federation_unavailable.
     */
    postUsersMeSignInMethodsSsoProvider(input: PostUsersMeSignInMethodsSsoProviderOperationInput): Promise<StartFederatedLinkResponse | null>;
    /**
     * Unlink an SSO provider
     *
     * Removes the caller's Google or Apple identity. It deletes the identity's Cognito user, which ends every session signed in through it, including the caller's own if they signed in with this provider. An account without a password must keep at least one identity, so removing the last one answers last_sign_in_method; an account with no identity from the provider answers resource_not_found.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: federation_provider_invalid. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 409 Conflict: last_sign_in_method. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
     */
    deleteUsersMeSignInMethodsSsoProvider(input: DeleteUsersMeSignInMethodsSsoProviderOperationInput): Promise<null>;
    /**
     * Unblock User
     *
     * Unblocks the user for the calling user
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    postUsersMeUnblockUserId(input: PostUsersMeUnblockUserIdOperationInput): Promise<null>;
    /**
     * My wishlist
     *
     * The caller's wishlist as store cards, newest addition first.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getUsersMeWishlist(input?: GetUsersMeWishlistOperationInput): Promise<AppPage | null>;
    /**
     * Establish WebSocket Connection
     *
     * Upgrade the connection to a WebSocket hub. Clients should connect using `wss://haiven.gg/v0/ws` and a documented surface-major subprotocol. A page on another origin also sends `integration_id`, the public launch integration id whose stored web origins include that page. Same-host and empty Origin need no integration id. Listed origins are exact; a wildcard is ignored.
     *
     * Tags: websocket.
     */
    getWs(input?: GetWsOperationInput): Promise<null>;
}
