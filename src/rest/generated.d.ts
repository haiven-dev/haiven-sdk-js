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
/** Part of AccessInsights. */
export type AccessCounts = {
    "owners"?: number;
    "purchased"?: number;
};
/** Part of AppInsights. */
export type AccessInsights = {
    /** ByCountry lists each country with at least 10 Owners, "" when unknown, most owners first, whose buyers and other owners are each none or at least 10; OtherCountries sums the rest. */
    "byCountry"?: Array<CountryAccess>;
    /** Free is whether the game is marked free, in which case nobody needs a grant and Owners is 0. */
    "free"?: boolean;
    "otherCountries"?: AccessCounts;
    /** Owners is players with an unrevoked grant of one of the game's access items; Purchased how many of those bought it. */
    "owners"?: number;
    "purchased"?: number;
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
/** Part of IssuedServerKeyResponse, ServerKeyResponse. */
export type ActorResponse = {
    /** ID is the user's id; it is omitted for an operator. */
    "id"?: string;
    "type"?: ActorType;
};
/** Part of ActorResponse. */
export type ActorType = "user" | "operator";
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
/** Part of AgeCheckResponse, AgeGateStatus. */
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
    /** ConsentRetryAt is set while a failed parental consent locks the account: when POST /users/me/age-gate/challenge/retry becomes possible. */
    "consentRetryAt"?: string;
    "countryCode"?: string;
    "dateOfBirth"?: string;
    /** PendingChallenge is populated only while the stored state is pending with a challenge linked (the account is mid-consent), and a live GET /challenge/get has succeeded. */
    "pendingChallenge"?: AgeGateChallengeInfo;
    /** Session is populated only when a session_ref is linked and a live GET /session/get succeeded. */
    "session"?: SessionInfo;
    "verifiedAt"?: string;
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
/** Returned by POST /studios/{studio_id}/apps, GET /studios/{studio_id}/apps/{app_id}, PUT /studios/{studio_id}/apps/{app_id}/official-community. */
export type App = {
    "autoPublish"?: boolean;
    "createdAt"?: string;
    "id"?: string;
    "isEarlyAccess"?: boolean;
    "longDescription"?: string;
    "name"?: string;
    "officialCommunityId"?: string;
    "publicId"?: number;
    "publishedAt"?: string;
    "publishers"?: Array<string>;
    "releaseDate"?: string;
    "releaseKind"?: string;
    "shortDescription"?: string;
    "status"?: string;
    "steamId"?: number;
    "updatedAt"?: string;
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
/** Returned by GET /studios/apps/steam/import. */
export type AppImport = {
    "headerImage"?: string;
    "longDescription"?: string;
    "name"?: string;
    "publisher"?: Array<string>;
    "releaseDate"?: string;
    "screenShots"?: Array<ScreenShot>;
    "shortDescription"?: string;
    "steamId"?: number;
    "videos"?: Array<Movie>;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/insights. */
export type AppInsights = {
    /** Access is who holds the game today, whatever the window. */
    "access"?: AccessInsights;
    /** Days is the window the daily series and the view and play counts cover, ending today. */
    "days"?: number;
    "follows"?: MarkInsights;
    /** Play is what the game's SDK reported from production builds in the window, across every integration registered to the app. */
    "play"?: PlayInsights;
    "views"?: ViewInsights;
    "wishlist"?: WishlistInsights;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/media. Part of StoreApp. */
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
/** Returned by GET /studios/{studio_id}/apps/{app_id}/review-key. */
export type AppReviewKeyStatus = {
    "hasKey"?: boolean;
    "redemptionUrl"?: string;
    "updatedAt"?: string;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/review. */
export type AppReviewStatus = {
    "decidedAt"?: string;
    "hasReviewer"?: boolean;
    "keyRequestNote"?: string;
    "keyRequestedAt"?: string;
    "rejectionReason"?: string;
    "startedAt"?: string;
    "status"?: "draft" | "requires_review" | "in_review" | "approved" | "rejected" | "published" | "archived";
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
/** Returned by GET /studios/{studio_id}/apps/{app_id}/builds. Part of GetBuildPlatformsByIDResponse. */
export type Build = {
    "appId"?: string;
    "branch"?: string;
    "changelog"?: string;
    "createdAt"?: string;
    "id"?: number;
    "releaseType"?: string;
    "status"?: string;
    "updatedAt"?: string;
    "version"?: string;
};
/** Part of GetBuildPlatformsByIDResponse. */
export type BuildPlatformResponse = {
    "createdAt"?: string;
    "id"?: string;
    "isDisabled"?: boolean;
    "platformCode"?: string;
    "updatedAt"?: string;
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
/** Returned by POST /chat/communities, PATCH /chat/communities/{community_id}, POST /studios/{studio_id}/apps/{app_id}/community, and 1 more. */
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
/** Sent by POST /studios/{studio_id}/apps/{app_id}/media/complete. */
export type CompleteAppMediaRequest = {
    "mediaIDs"?: Array<string>;
    /** Uploads lists the videos sent in parts. Each is assembled and then promoted with MediaIDs, whether or not its id is listed there too. */
    "uploads"?: Array<CompletedUpload>;
    "videoThumbnails"?: Array<string>;
};
/** Sent by POST /chat/communities/{community_id}/images/complete. */
export type CompleteCommunityImageRequest = {
    "imageId"?: string;
};
/** Sent by POST /studios/{studio_id}/images/complete. */
export type CompleteStudioImageRequest = {
    "imageId"?: string;
};
/** Sent by POST /users/me/images/complete. */
export type CompleteUserImageRequest = {
    "imageId"?: string;
};
/** Part of CompleteAppMediaRequest. */
export type CompletedUpload = {
    "mediaId"?: string;
    "parts"?: Array<UploadedPart>;
    "uploadId"?: string;
};
/** Sent by POST /auth/confirm-forgot-password. */
export type ConfirmForgotPasswordRequest = {
    "confirmationCode"?: string;
    "newPassword"?: string;
    /** Username allows the username or email */
    "username"?: string;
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
/** Part of AccessInsights. */
export type CountryAccess = {
    "country"?: string;
    "owners"?: number;
    "purchased"?: number;
};
/** Part of MarkInsights, WishlistInsights. */
export type CountryMarks = {
    "count"?: number;
    "country"?: string;
};
/** Part of PlayInsights. */
export type CountryPlay = {
    "country"?: string;
    "players"?: number;
};
/** Part of ViewInsights. */
export type CountryViews = {
    /** Country is an ISO 3166-1 alpha-2 code, or "" for unknown. */
    "country"?: string;
    "signedIn"?: number;
    "views"?: number;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/media. */
export type CreateAppMedia = {
    "error"?: string;
    "media"?: CreateAppMediaResponse;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/media. */
export type CreateAppMediaRequest = {
    "heroImage"?: CreateStoreArtMedia;
    "landscape"?: CreateStoreArtMedia;
    "portrait"?: CreateStoreArtMedia;
    "screenshots"?: Array<CreateScreenshotMedia>;
    "square"?: CreateStoreArtMedia;
    "videos"?: Array<CreateVideoMedia>;
};
/** Part of CreateAppMedia. */
export type CreateAppMediaResponse = {
    "heroImage"?: StoreArtItemResponse;
    "landscape"?: StoreArtItemResponse;
    "portrait"?: StoreArtItemResponse;
    "screenshots"?: Array<ScreenshotItemResponse>;
    "square"?: StoreArtItemResponse;
    "videos"?: Array<VideoItemResponse>;
};
/** Sent by POST /studios/{studio_id}/apps. */
export type CreateAppRequest = {
    "name"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/builds/{build_id}/platforms. */
export type CreateBuildPlatformRequest = {
    "fileNames"?: Array<string>;
    "platformCode"?: string;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/builds/{build_id}/platforms. */
export type CreateBuildPlatformResponse = {
    "fileUrls"?: Array<PresignedUpload>;
    "id"?: string;
    "platformCode"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/builds. */
export type CreateBuildRequest = {
    "changelog"?: string;
    "releaseType"?: string;
    "version"?: string;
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
/** Returned by POST /studios/{studio_id}/apps/{app_id}/external-links, POST /studios/{studio_id}/external-links. */
export type CreateExternalLinkRow = {
    "id"?: string;
    "label"?: string;
    "link"?: string;
    "linkType"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/external-links, POST /studios/{studio_id}/external-links. */
export type CreateExternalLinks = {
    "label"?: string;
    "link"?: string;
    "type"?: "store" | " website" | " x" | " youtube" | " twitch" | " discord" | " steam" | " instagram" | " tiktok" | " linkedin" | " facebook";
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
    "codeChallengeMethod"?: string;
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
/** Returned by POST /chat/communities/{community_id}/images, POST /studios/{studio_id}/images, POST /users/me/images. */
export type CreateImageItemResponse = {
    "contentDisposition"?: string;
    "contentType"?: string;
    "fileName"?: string;
    "id"?: string;
    "presignedUrl"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/items. */
export type CreateItemRequest = {
    /** AssetRef is the item's image, at most 256 characters. It may be left empty. */
    "assetRef"?: string;
    /** Consumable defaults to false. It cannot be changed later. */
    "consumable"?: boolean;
    /** ConsumeAccess defaults to server. client needs a consumable item. */
    "consumeAccess"?: "client" | "server";
    /** DisplayName is the item's name, 1 to 128 characters. */
    "displayName": string;
    /** GrantAccess defaults to server. */
    "grantAccess"?: "client" | "server";
    /** Ref is game_item/ followed by lowercase letters, digits and underscores, at most 128 characters. Refs are unique across all games and cannot change. */
    "ref": string;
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
    "chatChannelId"?: string;
    "joinCode"?: string | null;
    "participationId"?: string;
    "relayPolicy"?: string;
    "sessionId"?: string;
    "state"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards. */
export type CreateRewardRequest = {
    /** Active defaults to true. */
    "active"?: boolean;
    /** DisplayName is what the Studio Dashboard shows, 1 to 128 characters. */
    "displayName"?: string;
    /** RewardRef is the identifier the game claims the reward with, 1 to 128 characters. It cannot be changed later. */
    "rewardRef"?: string;
};
/** Sent by POST /permissions/{resource_id}/roles. */
export type CreateRoleRequest = {
    "color"?: string;
    /** Icon is one of the role editor's icons (listed in docs/features/permissions.md), or null or "" for none. */
    "icon"?: string | null;
    "name"?: string;
    "permissions"?: Array<Permission>;
};
/** Part of CreateAppMediaRequest. */
export type CreateScreenshotMedia = {
    "contentType"?: string;
    "displayOrder"?: number;
    "fileExt"?: string;
    "id"?: string;
};
/** Part of CreateAppMediaRequest. */
export type CreateStoreArtMedia = {
    "contentType"?: string;
    "fileExt"?: string;
    "id"?: string;
};
/** Sent by POST /studios/{studio_id}/images. */
export type CreateStudioImageRequest = {
    "contentType"?: string;
    "fileExt"?: string;
    "imageType"?: "profile" | "background";
};
/** Sent by POST /studios/{studio_id}/invites. */
export type CreateStudioInviteRequest = {
    "assignedRoles"?: Array<string>;
    "expiresAt"?: string;
    "targetUserId"?: string;
    "usesAllowed"?: number;
};
/** Sent by POST /studios. */
export type CreateStudioRequest = {
    "about"?: string;
    "email"?: string;
    "name"?: string;
    "websiteUrl"?: string;
};
/** Returned by POST /studios. */
export type CreateStudioRow = {
    "about"?: string;
    "email"?: string;
    "id"?: string;
    "name"?: string;
    "ownerUserId"?: string;
    "slug"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/requirements. */
export type CreateSystemRequirementsRequest = {
    "graphics"?: string;
    "memory"?: string;
    "notes"?: string;
    "osCode"?: string;
    "osDescription"?: string;
    "processor"?: string;
    "reqType"?: string;
    "storage"?: string;
};
/** Sent by POST /users/me/images. */
export type CreateUserImageRequest = {
    "contentType"?: string;
    "fileExt"?: string;
    "imageType"?: "profile" | "background";
};
/** Part of CreateAppMediaRequest. */
export type CreateVideoMedia = {
    "contentType"?: string;
    "displayOrder"?: number;
    "fileExt"?: string;
    /** FileSize in bytes asks for a multipart upload. Without it the video gets one presigned PUT, as before. */
    "fileSize"?: number;
    "id"?: string;
    "thumbnailContentType"?: string;
    "thumbnailFileExt"?: string;
    "videoTitle"?: string;
};
/** Sent by POST /users/me/age-gate/verification/credit-card. */
export type CreditCardVerificationRequest = {
    "criteria"?: VerificationCriteria;
    "options"?: VerificationOptions;
    "subjectEmail"?: string;
};
/** Returned by GET /users/me, PATCH /users/me. */
export type CurrentUserSessionResponse = {
    /** ConsentRetryAt is set while a failed parental consent locks the account: when POST /users/me/age-gate/challenge/retry becomes possible. Absent otherwise. */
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
/** Part of MarkInsights, WishlistInsights. */
export type DailyCount = {
    "count"?: number;
    /** Day is a UTC calendar date. */
    "day"?: string;
};
/** Part of ViewInsights. */
export type DailyViews = {
    "day"?: string;
    "signedIn"?: number;
    /** UniqueViewers is the distinct signed-in players that day. */
    "uniqueViewers"?: number;
    "views"?: number;
};
/** Returned by GET /permissions/definitions. */
export type Definition = {
    "description"?: string;
    "permission"?: Permission;
    "scope"?: "community" | "studio" | "app";
};
export type DemoTemplateErrorResponse = {
    "code"?: ErrorCode;
    "message"?: string;
    "reason"?: ErrorReason;
    "requestId"?: string;
    "status"?: number;
};
/** Returned by GET /studios. */
export type DeveloperStudioResponse = {
    "id"?: string;
    "name"?: string;
    "ownerUserId"?: string;
    "profileImageUrl"?: string;
    "slug"?: string;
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
/** Part of InstallRequest, InstalledIntegration, IntegrationResponse, and 2 more. */
export type Environment = "sandbox" | "staging" | "production";
/** A stable snake_case error discriminator. Clients switch on it and never parse the human-readable message beside it. The listed values are the vocabulary registered for the REST surface at generation time; other surfaces publish a different partition. The set is open: the server may register a new code at any time, so a client must accept, preserve and forward a value it does not recognise rather than discard the value or reject the response. The values are published under x-extensible-enum rather than enum for that reason — a generator that does not understand the extension emits a plain string, which stays open, whereas enum yields a sealed type that breaks on a code minted after the client shipped. */
export type ErrorCode = string;
/** Part of DemoTemplateErrorResponse. */
export type ErrorReason = "idempotency_conflict" | "template_environment_mismatch" | "template_not_found" | "template_release_unavailable" | "template_digest_mismatch" | "template_already_installed" | "template_release_older" | "template_not_in_release";
export type ErrorResponse = {
    "code"?: ErrorCode;
    "message"?: string;
    /** Reason says which of the code's causes this response had. Only invalid_handoff_request sets it, and it is absent otherwise. Branch on code; use reason to name the fix, and accept a value you do not know. */
    "reason"?: string;
    "requestId"?: string;
    "status"?: number;
};
/** Part of EventsResponse. */
export type EventResponse = {
    "analyticsSessionId"?: string;
    "environment"?: string;
    "eventId"?: string;
    "occurredAt"?: string;
    "platform"?: string;
    /** Properties are the event's own properties, as the game sent them. */
    "properties"?: {};
    "receivedAt"?: string;
    "sdkName"?: string;
    "sdkVersion"?: string;
    /** SignedIn is whether a signed-in player sent the event. */
    "signedIn"?: boolean;
    "type"?: "game.launch" | "session.start" | "session.end" | "playtime" | "sdk.health" | "sdk.error";
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/events. */
export type EventsResponse = {
    "events"?: Array<EventResponse>;
    /** NextAfterEventID is the afterEventId of the next page, null on the last page. */
    "nextAfterEventId"?: string | null;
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
/** Part of InstallResponse, InstalledTemplateResponse, SyncResponse. */
export type GeneratedSettings = {
    "missing"?: Array<string>;
    "path"?: string;
    "schemaVersion"?: number;
    "values"?: Record<string, unknown>;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/builds/{build_id}. */
export type GetBuildPlatformsByIDResponse = {
    "build"?: Build;
    "platforms"?: Array<BuildPlatformResponse>;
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
    "instructions"?: string;
    "instructionsId"?: string;
    "integrationId"?: string;
    "redirectUri"?: string;
};
/** Part of SDKHealthResponse. */
export type HealthReportResponse = {
    "eventId"?: string;
    "occurredAt"?: string;
    "properties"?: {};
    "receivedAt"?: string;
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
    /** Accepted counts events stored for the first time plus legacy player-action events accepted only to discard during the compatibility window. */
    "accepted"?: number;
    /** Duplicate counts events already stored by an earlier attempt. */
    "duplicate"?: number;
    "rejected"?: Array<AnalyticsRejection>;
};
export type InstallRequest = {
    "appName"?: string;
    "environment"?: Environment;
    "manifestDigest"?: string;
    "sdkRelease"?: string;
};
export type InstallResponse = {
    "app"?: InstalledApp;
    "community"?: InstalledCommunity;
    "integration"?: InstalledIntegration;
    "rewards"?: Array<InstalledReward>;
    "settings"?: GeneratedSettings;
    "template"?: InstalledTemplate;
};
/** Part of InstallResponse, InstalledTemplateResponse. */
export type InstalledApp = {
    "id"?: string;
    "name"?: string;
    "status"?: string;
};
/** Part of InstallResponse, InstalledTemplateResponse. */
export type InstalledCommunity = {
    "channelId"?: string;
    "id"?: string;
};
/** Part of InstallResponse, InstalledTemplateResponse. */
export type InstalledIntegration = {
    "displayName"?: string;
    "environment"?: Environment;
    "id"?: string;
    "loginConfigured"?: boolean;
    "redirectUris"?: Array<string>;
};
/** Part of InstallResponse, InstalledTemplateResponse. */
export type InstalledReward = {
    "active"?: boolean;
    "displayName"?: string;
    "id"?: string;
    "rewardRef"?: string;
};
/** Part of InstallResponse, InstalledTemplateResponse, SyncResponse. */
export type InstalledTemplate = {
    "id"?: string;
    "manifestDigest"?: string;
    "sdkRelease"?: string;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/demo-template. */
export type InstalledTemplateResponse = {
    "app"?: InstalledApp;
    "community"?: InstalledCommunity;
    "installedAt"?: string;
    "integration"?: InstalledIntegration;
    "pinnedRelease"?: string;
    "rewards"?: Array<InstalledReward>;
    "settings"?: GeneratedSettings;
    "syncedAt"?: string;
    "template"?: InstalledTemplate;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/health. */
export type IntegrationHealthResponse = {
    /** SDKs is one entry per platform, SDK and SDK version seen in the retained events or game connections, most recently seen first. */
    "sdks"?: Array<SDKHealthResponse>;
    "serverKeys"?: Array<ServerKeyUseResponse>;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/integrations, PUT /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/redirect-uris, PUT /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/web-origins. Part of IntegrationsResponse. */
export type IntegrationResponse = {
    "appId"?: string;
    "createdAt"?: string;
    "displayName"?: string;
    "environment"?: Environment;
    "id"?: string;
    /** LoginConfigured is true when players can sign in through this integration: the operator configured the login handoff for the id, or the studio set redirect URIs for an integration of this deployment's environment. */
    "loginConfigured"?: boolean;
    /** OperatorManaged is true when GAME_AUTH_INTEGRATIONS names the id. A studio cannot replace that id's redirect URIs or web origins. */
    "operatorManaged"?: boolean;
    /** RedirectURIs are the redirect URIs the studio lets the login handoff complete to. Operator config for the id, when there is any, is not listed. */
    "redirectUris"?: Array<string>;
    /** WebOrigins are the browser origins that may open this integration's WebSocket. Operator config for the id, when there is any, is not listed. Empty, never null. */
    "webOrigins"?: Array<string>;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/setup. */
export type IntegrationSetupResponse = {
    /** APIBaseURL is the Haiven API base URL for the integration's environment, null when Haiven has not configured one. */
    "apiBaseUrl"?: string | null;
    "appId"?: string;
    "displayName"?: string;
    "environment"?: Environment;
    /** IntegrationID is the launch integration id the game build carries. */
    "integrationId"?: string;
    "login"?: LoginSetupResponse;
    /** ServerKeyHeader is the header a game server sends its key in. */
    "serverKeyHeader"?: string;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/integrations. */
export type IntegrationsResponse = {
    "integrations"?: Array<IntegrationResponse>;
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
/** Returned by GET /chat/communities/{community_id}/invites, POST /chat/communities/{community_id}/invites, GET /invites/{code}, and 3 more. */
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
/** Sent by POST /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/server-keys. */
export type IssueServerKeyRequest = {
    /** Label says which server or environment holds the key, 1 to 128 characters. */
    "label"?: string;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/server-keys. */
export type IssuedServerKeyResponse = {
    "createdAt"?: string;
    "createdBy"?: ActorResponse;
    "id"?: string;
    "integrationId"?: string;
    /** Key is the secret the game server sends as X-Haiven-Integration-Key. */
    "key"?: string;
    "label"?: string;
    /** LastUsedAt is when the key last authenticated, to the minute; null if never. */
    "lastUsedAt"?: string | null;
    /** Prefix is the key's first eight characters, to tell keys apart. */
    "prefix"?: string;
    "revokedAt"?: string | null;
    "revokedBy"?: ActorResponse | null;
};
export type ItemQuantityRequest = {
    /** Quantity is how many to grant or spend, 1 to 1000000. A grant of a durable item takes 1. */
    "quantity": number;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/items, PATCH /studios/{studio_id}/apps/{app_id}/items/{item_id}. Part of ItemsResponse. */
export type ItemResponse = {
    /** AssetRef is the item's image; empty when none was set. */
    "assetRef"?: string;
    /** Consumable is whether the item has a balance the game spends. It never changes. */
    "consumable"?: boolean;
    /** ConsumeAccess is who may spend the item: the game client, or only the game server. Only a consumable item can be client. */
    "consumeAccess"?: "client" | "server";
    "createdAt"?: string;
    "displayName"?: string;
    /** GrantAccess is who may grant the item: the game client, or only the game server. */
    "grantAccess"?: "client" | "server";
    "id"?: string;
    /** Kind is game_item for every item a studio defines. */
    "kind"?: string;
    /** Ref is the identifier the game grants and spends the item by. It never changes. */
    "ref"?: string;
    "updatedAt"?: string;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/items. */
export type ItemsResponse = {
    "items"?: Array<ItemResponse>;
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
/** Returned by GET /studios/{studio_id}/apps/{app_id}/external-links, GET /studios/{studio_id}/external-links. Part of StudioProfileResponse. */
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
/** Returned by GET /studios/{studio_id}/members. */
export type ListStudioMemberResponse = {
    "avatarFrame"?: string;
    "displayName"?: string;
    "isOwner"?: boolean;
    "joinedAt"?: string;
    "profileImageUrl"?: string;
    "roles"?: Array<StudioRoleSummary>;
    "userId"?: string;
    "username"?: string;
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
/** Part of IntegrationSetupResponse. */
export type LoginSetupResponse = {
    /** AllowedRedirectURIs are the redirect URIs a login may complete to. */
    "allowedRedirectUris"?: Array<string>;
    /** AllowedWebOrigins are the web origins a browser login may start from. */
    "allowedWebOrigins"?: Array<string>;
    /** Configured is false until players can sign in through the integration: the operator configures the login handoff for it, or the studio sets its redirect URIs. The other fields are then empty. */
    "configured"?: boolean;
    /** DefaultInstructionsID is the login instructions shown when a game names none. */
    "defaultInstructionsId"?: string | null;
    /** InstructionsIDs are the login instructions a game may name, sorted. */
    "instructionsIds"?: Array<string>;
};
/** Part of MarkInsights, WishlistInsights. */
export type MarkCounts = {
    "count"?: number;
};
/** Part of AppInsights. */
export type MarkInsights = {
    /** ByCountry lists each country with at least 10 of Total, "" when unknown, most first; OtherCountries sums the rest. */
    "byCountry"?: Array<CountryMarks>;
    "daily"?: Array<DailyCount>;
    "otherCountries"?: MarkCounts;
    "total"?: number;
};
/** Sent by PATCH /studios/{studio_id}/apps/{app_id}/media/order. */
export type MediaOrderUpdate = {
    "displayOrder"?: number;
    "id"?: string;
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
/** Part of AppImport. */
export type Movie = {
    "dash_av1"?: string;
    "dash_h264"?: string;
    "highlight"?: boolean;
    "hls_h264"?: string;
    "id"?: number;
    "name"?: string;
    "thumbnail"?: string;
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
/** Sent by POST /studios/{studio_id}/apps/{app_id}/community. */
export type OfficialCommunityRequest = {
    "name"?: string;
};
/** Returned by GET /notifications. */
export type OnLoadResponse = {
    "notifications"?: Array<Notification>;
    "unread"?: Array<Notification>;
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
export type Permission = "community.edit" | "community.manage_roles" | "community.manage_groups" | "community.manage_members" | "community.manage_channels" | "community.invite_members" | "community.manage_messages" | "community.view_insights" | "channel.send_message" | "studio.edit" | "studio.manage_app" | "studio.manage_roles" | "studio.manage_members" | "studio.invite_members" | "app.edit" | "app.upload_build" | "app.view_sdk" | "app.manage_integrations" | "app.manage_server_keys" | "app.manage_rewards" | "app.manage_items" | "app.manage_roles";
/** Returned by GET /studios/{studio_id}/apps/{app_id}/requirements, POST /studios/{studio_id}/apps/{app_id}/requirements, PATCH /studios/{studio_id}/apps/{app_id}/requirements. */
export type PlatformRequirement = {
    "appId"?: string;
    "createdAt"?: string;
    "graphics"?: string;
    "id"?: string;
    "memory"?: string;
    "notes"?: string;
    "osCode"?: string;
    "osDescription"?: string;
    "processor"?: string;
    "reqType"?: string;
    "storage"?: string;
    "updatedAt"?: string;
};
/** Part of PlayInsights. */
export type PlayCounts = {
    "players"?: number;
};
/** Part of AppInsights. */
export type PlayInsights = {
    "activePlayers7d"?: number;
    /** ByCountry lists each country with at least 10 Players, "" when unknown, most players first; OtherCountries sums the rest. Playtime is not split by country. */
    "byCountry"?: Array<CountryPlay>;
    "launches"?: number;
    "otherCountries"?: PlayCounts;
    /** Players is distinct signed-in players with a launch, session or playtime event in the window; ActivePlayers7d the same over the last seven days, or the window when it is shorter. */
    "players"?: number;
    /** PlaytimeSeconds sums the playtime events, which is telemetry, never authoritative playtime. */
    "playtimeSeconds"?: number;
    "sessions"?: number;
};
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
/** Part of CreateBuildPlatformResponse. */
export type PresignedUpload = {
    "fileName"?: string;
    "presignedUploadUrl"?: string;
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
/** Returned by GET /studios/{studio_id}/referrals, GET /users/me/referrals. */
export type ReferralResponse = {
    "code"?: string;
};
/** Sent by POST /auth/logout, POST /auth/refresh. */
export type RefreshRequest = {
    "refreshToken"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/integrations. */
export type RegisterAppIntegrationRequest = {
    "displayName"?: string;
    "environment"?: Environment;
    "id"?: string;
};
/** Part of AnalyticsRejection. */
export type RejectReason = "invalid_event_id" | "unknown_type" | "invalid_occurred_at" | "invalid_analytics_session_id" | "invalid_properties";
/** Returned by DELETE /users/me/friends/{relationship_id}. */
export type RemovedFriend = {
    "friendId"?: string;
};
/** Sent by POST /studios/{studio_id}/apps/{app_id}/media/parts. */
export type RenewAppMediaPartsRequest = {
    "mediaId"?: string;
    "partNumbers"?: Array<number>;
    "uploadId"?: string;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/media/parts. */
export type RenewAppMediaPartsResponse = {
    /** PartURLs has one URL per requested part number, in the same order. */
    "partUrls"?: Array<string>;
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
    "accepted"?: boolean;
    "duplicate"?: boolean;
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
/** Returned by POST /integrations/rewards/claims, POST /integrations/rewards/claims/{claim_id}/confirm, POST /users/me/rewards/claims. */
export type RewardClaimResponse = {
    "claimId"?: string;
    "claimedAt"?: string;
    /** Confirmation is client_reported when only the player's client vouched for the claim, server_confirmed once the game's server did. */
    "confirmation"?: Confirmation;
    /** ConfirmedAt is when the game's server confirmed the claim, or null. */
    "confirmedAt"?: string;
    "integrationId"?: string;
    "rewardRef"?: string;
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
    /** Statuses are the recognitions the player holds that games may see, such as founder. Empty, never null, when there are none. A status does not make an account eligible. */
    "statuses"?: Array<PlayerStatus>;
    /** SubscriptionValidTo is when the qualifying subscription ends; null when it has no end or there is none. */
    "subscriptionValidTo"?: string;
};
/** Returned by POST /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards, PATCH /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards/{reward_id}. Part of RewardsResponse. */
export type RewardResponse = {
    /** Active is whether players can claim the reward now. */
    "active"?: boolean;
    "createdAt"?: string;
    "createdBy"?: string;
    "displayName"?: string;
    "id"?: string;
    "integrationId"?: string;
    /** RewardRef is the identifier the game claims the reward with. It never changes. */
    "rewardRef"?: string;
    "updatedAt"?: string;
    "updatedBy"?: string;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards. */
export type RewardsResponse = {
    "rewards"?: Array<RewardResponse>;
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
    "chatChannelId"?: string;
    "hostUserId"?: string;
    "joinCode"?: string | null;
    "joinPayload"?: string | null;
    "maxMembers"?: number;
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
/** Part of IntegrationHealthResponse. */
export type SDKHealthResponse = {
    /** Events24h and Sessions24h count what Haiven received in the last 24 hours. */
    "events24h"?: number;
    /** LastConnectedAt is when a game session last authenticated over the realtime socket with this build, accurate to the minute; null when none did within the retention. */
    "lastConnectedAt"?: string | null;
    /** LastSeenAt is when Haiven last received an event from this build, or last recorded one of its game sessions authenticating over the realtime socket. */
    "lastSeenAt"?: string;
    /** LatestHealth is null when this build sent no sdk.health event. */
    "latestHealth"?: HealthReportResponse | null;
    /** Platform, SDKName and SDKVersion are empty for a game connection whose auth frame did not declare them. Platform is also empty when the frame declared a value outside the analytics platforms, and SDKName and SDKVersion both are when it declared either over 64 characters. A bare token declares none. */
    "platform"?: string;
    "sdkName"?: string;
    "sdkVersion"?: string;
    "sessions24h"?: number;
};
/** Returned by POST /chat/communities/{community_id}/images/complete, POST /studios/{studio_id}/images/complete, POST /users/me/images/complete. */
export type Scanning = {
    "status"?: "scanning";
};
/** Part of AppImport. */
export type ScreenShot = {
    "id"?: number;
    "path_full"?: string;
    "path_thumbnail"?: string;
};
/** Part of AppMedia. */
export type ScreenshotItem = {
    "displayOrder"?: number;
    "fullPath"?: string;
    "id"?: string;
};
/** Part of CreateAppMediaResponse. */
export type ScreenshotItemResponse = {
    "contentDisposition"?: string;
    "contentType"?: string;
    "displayOrder"?: number;
    "fileName"?: string;
    "id"?: string;
    "presignedUrl"?: string;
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
/** Sent by POST /integrations/rewards/claims. */
export type ServerClaimRewardRequest = {
    "claimId"?: string;
    "rewardRef"?: string;
    "status"?: string;
    "userId"?: string;
};
/** Part of ServerKeysResponse. */
export type ServerKeyResponse = {
    "createdAt"?: string;
    "createdBy"?: ActorResponse;
    "id"?: string;
    "integrationId"?: string;
    "label"?: string;
    /** LastUsedAt is when the key last authenticated, to the minute; null if never. */
    "lastUsedAt"?: string | null;
    /** Prefix is the key's first eight characters, to tell keys apart. */
    "prefix"?: string;
    "revokedAt"?: string | null;
    "revokedBy"?: ActorResponse | null;
};
/** Part of IntegrationHealthResponse. */
export type ServerKeyUseResponse = {
    "id"?: string;
    "label"?: string;
    /** LastUsedAt is accurate to the minute; null if the key never authenticated. */
    "lastUsedAt"?: string | null;
    "prefix"?: string;
};
/** Returned by GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/server-keys. */
export type ServerKeysResponse = {
    "keys"?: Array<ServerKeyResponse>;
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
/** Sent by PUT /studios/{studio_id}/apps/{app_id}/official-community. */
export type SetAppOfficialCommunityRequest = {
    "communityId"?: string;
};
/** Sent by PUT /studios/{studio_id}/apps/{app_id}/review-key. */
export type SetAppReviewKeyRequest = {
    "redemptionKey"?: string;
    "redemptionUrl"?: string;
};
/** Sent by PUT /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/redirect-uris. */
export type SetRedirectURIsRequest = {
    /** RedirectURIs are exact URIs, at most 10: HTTPS, or HTTP to localhost or 127.0.0.1 for a game's loopback callback. An empty list removes them all. */
    "redirectUris"?: Array<string>;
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
/** Sent by PUT /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/web-origins. */
export type SetWebOriginsRequest = {
    /** WebOrigins are exact origins, at most 10: HTTPS with a host, or HTTP to localhost or 127.0.0.1 with an optional port. No userinfo, path, query, fragment, or wildcard. An empty list removes them all. */
    "webOrigins"?: Array<string>;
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
    /** PendingChallenge is set only when k-ID answered signup with a challenge instead of a session -- most often CHALLENGE_PARENTAL_CONSENT, a minor whose account needs a parent's consent before it unlocks. Type says which, since each needs a different screen: a parental-consent challenge is the parent's to complete, any other kind (e.g. CHALLENGE_AGE_GATE_AGE_ASSURANCE) the player's own. Surfacing it here lets the client drive the challenge immediately instead of waiting for GET /users/me/age-gate. */
    "pendingChallenge"?: SignupChallengeInfo;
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
/** Part of CreateAppMediaResponse. */
export type StoreArtItemResponse = {
    "contentDisposition"?: string;
    "contentType"?: string;
    "fileName"?: string;
    "id"?: string;
    "presignedUrl"?: string;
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
/** Returned by GET /studios/{studio_id}/apps/{app_id}/header. */
export type StudioAppHeader = {
    "heroImageUrl"?: string;
    "name"?: string;
    /** PublicID is the game's App ID, the number players and games use for it. */
    "publicId"?: number;
    "rating"?: number;
    "status"?: string;
    "totalPlayers"?: number;
    "totalReviews"?: number;
    "updatedAt"?: string;
    "version"?: string;
};
/** Returned by GET /studios/{studio_id}/apps. */
export type StudioAppResponse = {
    "autoPublish"?: boolean;
    "createdAt"?: string;
    "id"?: string;
    "isEarlyAccess"?: boolean;
    "longDescription"?: string;
    "name"?: string;
    "publicId"?: number;
    "publishedAt"?: string;
    "publishers"?: Array<string>;
    "releaseDate"?: string;
    "releaseKind"?: "tba" | "coming_soon" | "year" | "month" | "day";
    "sdkEnabled"?: boolean;
    "shortDescription"?: string;
    "status"?: string;
    "steamId"?: number;
    "templateId"?: string | null;
    "updatedAt"?: string;
};
/** Sent by POST /studios/{studio_id}/community. */
export type StudioCommunityRequest = {
    "joinPolicy"?: "open" | "invite_only";
    "name"?: string;
    /** Visibility is required. JoinPolicy defaults to open for public and invite_only for private. */
    "visibility": "public" | "private";
};
/** Part of StudioProfileResponse. */
export type StudioMemberResponse = {
    "avatarFrame"?: string;
    "displayName"?: string;
    "profileImageUrl"?: string;
    "username"?: string;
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
/** Returned by GET /studios/{studio_id}. */
export type StudioResponse = {
    "about"?: string;
    "backgroundImageUrl"?: string;
    "createdAt"?: string;
    "email"?: string;
    "id"?: string;
    "name"?: string;
    "ownerUserId"?: string;
    "profileImageUrl"?: string;
    "slug"?: string;
    "updatedAt"?: string;
    "websiteUrl"?: string;
};
/** Part of ListStudioMemberResponse. */
export type StudioRoleSummary = {
    "color"?: string;
    "id"?: string;
    "name"?: string;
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
/** Part of SyncReport. */
export type SyncItem = {
    "kind"?: "redirect_uri" | "channel" | "reward";
    "reason"?: "removed_by_studio" | "redirect_uri_limit" | "inactive";
    "ref"?: string;
};
/** Part of SyncResponse. */
export type SyncReport = {
    "created"?: Array<SyncItem>;
    "dropped"?: Array<SyncItem>;
    "kept"?: Array<SyncItem>;
    "skipped"?: Array<SyncItem>;
};
export type SyncRequest = {
    "manifestDigest"?: string;
    "sdkRelease"?: string;
};
export type SyncResponse = {
    "report"?: SyncReport;
    "settings"?: GeneratedSettings;
    "template"?: InstalledTemplate;
};
/** Part of StoreApp. */
export type SystemRequirements = {
    "minimum"?: Requirements;
    "recommended"?: Requirements;
};
/** Returned by GET /apps/tags, GET /studios/{studio_id}/apps/{app_id}/tags. Part of FeaturedApp, StoreApp, StoreCard. */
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
export type TemplateAppReviewErrorResponse = {
    "code"?: ErrorCode;
    "message"?: string;
    "reason"?: "template_app_not_reviewable";
    "requestId"?: string;
    "status"?: number;
};
/** Returned by GET /studios/{studio_id}/demo-templates. */
export type TemplateList = {
    "sdkRelease"?: string;
    "templates"?: Array<TemplateSummary>;
};
/** Part of TemplateList. */
export type TemplateSummary = {
    "appDefaultName"?: string;
    "displayName"?: string;
    "engine"?: string;
    "id"?: string;
    "installedAppId"?: string | null;
    "manifestDigest"?: string;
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
/** Sent by PATCH /studios/{studio_id}/apps/{app_id}. */
export type UpdateAppRequest = {
    /** AutoPublish takes the app live on its release day once it is approved. It needs a day release; leaving the day kind clears it. */
    "autoPublish"?: boolean;
    "isEarlyAccess"?: boolean;
    "longDescription"?: string;
    "name"?: string;
    "publishers"?: Array<string>;
    "releaseDate"?: string;
    /** ReleaseKind and ReleaseDate change together. tba and coming_soon carry no date; year and month are estimates and keep the first of their period, in UTC; day is the launch date. A date sent on its own is a day. */
    "releaseKind"?: "tba" | "coming_soon" | "year" | "month" | "day";
    "shortDescription"?: string;
    "steamId"?: number;
};
/** Returned by PATCH /studios/{studio_id}/apps/{app_id}. */
export type UpdateAppRow = {
    "autoPublish"?: boolean;
    "isEarlyAccess"?: boolean;
    "longDescription"?: string;
    "name"?: string;
    "publicId"?: number;
    "publishers"?: Array<string>;
    "releaseDate"?: string;
    "releaseKind"?: string;
    "shortDescription"?: string;
    "status"?: string;
    "steamId"?: number;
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
/** Returned by PATCH /studios/{studio_id}/apps/{app_id}/external-links, PATCH /studios/{studio_id}/external-links. */
export type UpdateExternalLinkRow = {
    "id"?: string;
    "label"?: string;
    "link"?: string;
    "linkType"?: string;
};
/** Sent by PATCH /studios/{studio_id}/apps/{app_id}/external-links, PATCH /studios/{studio_id}/external-links. */
export type UpdateExternalLinks = {
    "id"?: string;
    "label"?: string;
    "link"?: string;
    "type"?: "store" | " website" | " x" | " youtube" | " twitch" | " discord";
};
/** Sent by PATCH /studios/{studio_id}/apps/{app_id}/items/{item_id}. */
export type UpdateItemRequest = {
    "assetRef"?: string;
    "consumeAccess"?: "client" | "server";
    "displayName"?: string;
    "grantAccess"?: "client" | "server";
};
/** Sent by PATCH /games/{game_id}/sessions/{session_id}. */
export type UpdateRequest = {
    "locked"?: boolean | null;
    "metadata"?: Record<string, string>;
    "visibility"?: "public" | "friends" | "private" | null | null;
};
/** Sent by PATCH /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards/{reward_id}. */
export type UpdateRewardRequest = {
    "active"?: boolean;
    "displayName"?: string;
};
/** Sent by PATCH /permissions/{resource_id}/roles/{role_id}. */
export type UpdateRoleRequest = {
    "color"?: string;
    /** Icon replaces the role's icon; "" removes it, and null or absent leaves it as it is. */
    "icon"?: string | null;
    "name"?: string;
    "permissions"?: Array<Permission>;
};
/** Sent by PATCH /studios/{studio_id}. */
export type UpdateStudioRequest = {
    "about"?: string;
    "email"?: string;
    "websiteUrl"?: string;
};
/** Returned by PATCH /studios/{studio_id}. */
export type UpdateStudioRow = {
    "about"?: string;
    "email"?: string;
    "name"?: string;
};
/** Sent by PATCH /studios/{studio_id}/apps/{app_id}/requirements. */
export type UpdateSystemRequirementsRequest = {
    "graphics"?: string;
    "id"?: string;
    "memory"?: string;
    "notes"?: string;
    "osDescription"?: string;
    "processor"?: string;
    "storage"?: string;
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
/** Part of CompletedUpload. */
export type UploadedPart = {
    "etag"?: string;
    "partNumber"?: number;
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
/** Part of CreateAppMediaResponse. */
export type VideoItemResponse = {
    "contentDisposition"?: string;
    "contentType"?: string;
    "displayOrder"?: number;
    "fileName"?: string;
    "id"?: string;
    "partSize"?: number;
    "partUrls"?: Array<string>;
    "presignedUrl"?: string;
    "thumbnailContentDisposition"?: string;
    "thumbnailContentType"?: string;
    "thumbnailID"?: string;
    "thumbnailPresignedUrl"?: string;
    "uploadId"?: string;
};
/** Part of ViewInsights. */
export type ViewCounts = {
    "signedIn"?: number;
    "views"?: number;
};
/** Part of AppInsights. */
export type ViewInsights = {
    /** ByCountry is the window's views by the viewer's country, most viewed first, for each country with at least 10 distinct signed-in viewers; OtherCountries sums the rest. A signed-in viewer's country is their jurisdiction; an anonymous viewer's is their IP address's, or "" when unknown. */
    "byCountry"?: Array<CountryViews>;
    "daily"?: Array<DailyViews>;
    "otherCountries"?: ViewCounts;
    /** SignedIn is the views by a signed-in player. */
    "signedIn"?: number;
    "total"?: number;
    /** UniqueViewers is how many distinct signed-in players viewed the page in the window. It is not the sum of the days'. */
    "uniqueViewers"?: number;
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
/** Part of AppInsights. */
export type WishlistInsights = {
    /** ByCountry lists each country with at least 10 of Total, "" when unknown, most first; OtherCountries sums the rest. */
    "byCountry"?: Array<CountryMarks>;
    "daily"?: Array<DailyCount>;
    "otherCountries"?: MarkCounts;
    "purchased"?: number;
    "total"?: number;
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
    /** App ID */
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
    /** App ID */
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
    /** public integration identifier */
    integrationId: string;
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
    /** public integration identifier */
    integrationId: string;
};
/** The input of `postAuthHandoffExchange` (POST /auth/handoff/exchange). */
export type PostAuthHandoffExchangeOperationInput = {
    body: {
        /** one-use handoff code */
        "code": string;
        /** PKCE verifier */
        "code_verifier": string;
        /** public integration identifier */
        "integration_id": string;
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
    /** The game's public launch integration id */
    integrationId: string;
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
/** The input of `postStudios` (POST /studios). */
export type PostStudiosOperationInput = {
    /** New studio to be created */
    body: CreateStudioRequest;
};
/** The input of `getStudiosAppsSteamImport` (GET /studios/apps/steam/import). */
export type GetStudiosAppsSteamImportOperationInput = {
    /** Steam ID */
    steamID: number;
};
/** The input of `getStudiosStudioId` (GET /studios/{studio_id}). */
export type GetStudiosStudioIdOperationInput = {
    /** Studio ID */
    studioId: string;
};
/** The input of `patchStudiosStudioId` (PATCH /studios/{studio_id}). */
export type PatchStudiosStudioIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** Updates to studio */
    body: UpdateStudioRequest;
};
/** The input of `getStudiosStudioIdApps` (GET /studios/{studio_id}/apps). */
export type GetStudiosStudioIdAppsOperationInput = {
    /** Studio ID */
    studioId: string;
};
/** The input of `postStudiosStudioIdApps` (POST /studios/{studio_id}/apps). */
export type PostStudiosStudioIdAppsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** New app to be created */
    body: CreateAppRequest;
};
/** The input of `getStudiosStudioIdAppsAppId` (GET /studios/{studio_id}/apps/{app_id}). */
export type GetStudiosStudioIdAppsAppIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `patchStudiosStudioIdAppsAppId` (PATCH /studios/{studio_id}/apps/{app_id}). */
export type PatchStudiosStudioIdAppsAppIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Updates to app */
    body: UpdateAppRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdBuilds` (GET /studios/{studio_id}/apps/{app_id}/builds). */
export type GetStudiosStudioIdAppsAppIdBuildsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdBuilds` (POST /studios/{studio_id}/apps/{app_id}/builds). */
export type PostStudiosStudioIdAppsAppIdBuildsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Build to create */
    body: CreateBuildRequest;
};
/** The input of `deleteStudiosStudioIdAppsAppIdBuilds` (DELETE /studios/{studio_id}/apps/{app_id}/builds). */
export type DeleteStudiosStudioIdAppsAppIdBuildsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Array of build ids to delete */
    body: Array<number>;
};
/** The input of `getStudiosStudioIdAppsAppIdBuildsBuildId` (GET /studios/{studio_id}/apps/{app_id}/builds/{build_id}). */
export type GetStudiosStudioIdAppsAppIdBuildsBuildIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Build ID */
    buildId: string;
    /** Filter by Platform Code */
    platformCode?: string;
};
/** The input of `postStudiosStudioIdAppsAppIdBuildsBuildIdPlatforms` (POST /studios/{studio_id}/apps/{app_id}/builds/{build_id}/platforms). */
export type PostStudiosStudioIdAppsAppIdBuildsBuildIdPlatformsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Build ID */
    buildId: string;
    /** Array of build platforms to be add to the build */
    body: Array<CreateBuildPlatformRequest>;
};
/** The input of `postStudiosStudioIdAppsAppIdCommunity` (POST /studios/{studio_id}/apps/{app_id}/community). */
export type PostStudiosStudioIdAppsAppIdCommunityOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** The community's name */
    body: OfficialCommunityRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdDemoTemplate` (GET /studios/{studio_id}/apps/{app_id}/demo-template). */
export type GetStudiosStudioIdAppsAppIdDemoTemplateOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `getStudiosStudioIdAppsAppIdExternalLinks` (GET /studios/{studio_id}/apps/{app_id}/external-links). */
export type GetStudiosStudioIdAppsAppIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdExternalLinks` (POST /studios/{studio_id}/apps/{app_id}/external-links). */
export type PostStudiosStudioIdAppsAppIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** External links to be added to app */
    body: Array<CreateExternalLinks>;
};
/** The input of `patchStudiosStudioIdAppsAppIdExternalLinks` (PATCH /studios/{studio_id}/apps/{app_id}/external-links). */
export type PatchStudiosStudioIdAppsAppIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** External links to be updated */
    body: Array<UpdateExternalLinks>;
};
/** The input of `deleteStudiosStudioIdAppsAppIdExternalLinks` (DELETE /studios/{studio_id}/apps/{app_id}/external-links). */
export type DeleteStudiosStudioIdAppsAppIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** External links to be deleted */
    body: Array<string>;
};
/** The input of `getStudiosStudioIdAppsAppIdHeader` (GET /studios/{studio_id}/apps/{app_id}/header). */
export type GetStudiosStudioIdAppsAppIdHeaderOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `getStudiosStudioIdAppsAppIdInsights` (GET /studios/{studio_id}/apps/{app_id}/insights). */
export type GetStudiosStudioIdAppsAppIdInsightsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Window in days (default 30, max 90) */
    days?: number;
};
/** The input of `getStudiosStudioIdAppsAppIdIntegrations` (GET /studios/{studio_id}/apps/{app_id}/integrations). */
export type GetStudiosStudioIdAppsAppIdIntegrationsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdIntegrations` (POST /studios/{studio_id}/apps/{app_id}/integrations). */
export type PostStudiosStudioIdAppsAppIdIntegrationsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Integration */
    body: RegisterAppIntegrationRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdEvents` (GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/events). */
export type GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdEventsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Continue after this event */
    afterEventId?: string;
    /** Only events of this type */
    type?: "game.launch" | "session.start" | "session.end" | "playtime" | "sdk.health" | "sdk.error";
    /** Events per page, 1 to 200 */
    limit?: number;
};
/** The input of `getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdHealth` (GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/health). */
export type GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdHealthOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
};
/** The input of `putStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRedirectUris` (PUT /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/redirect-uris). */
export type PutStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRedirectUrisOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Redirect URIs */
    body: SetRedirectURIsRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewards` (GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards). */
export type GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewards` (POST /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards). */
export type PostStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Reward */
    body: CreateRewardRequest;
};
/** The input of `patchStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardId` (PATCH /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards/{reward_id}). */
export type PatchStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Reward ID */
    rewardId: string;
    /** Changes */
    body: UpdateRewardRequest;
};
/** The input of `deleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardId` (DELETE /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/rewards/{reward_id}). */
export type DeleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Reward ID */
    rewardId: string;
};
/** The input of `getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeys` (GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/server-keys). */
export type GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeys` (POST /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/server-keys). */
export type PostStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Key */
    body: IssueServerKeyRequest;
};
/** The input of `deleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysKeyId` (DELETE /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/server-keys/{key_id}). */
export type DeleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysKeyIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Key ID */
    keyId: string;
};
/** The input of `getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdSetup` (GET /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/setup). */
export type GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdSetupOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
};
/** The input of `putStudiosStudioIdAppsAppIdIntegrationsIntegrationIdWebOrigins` (PUT /studios/{studio_id}/apps/{app_id}/integrations/{integration_id}/web-origins). */
export type PutStudiosStudioIdAppsAppIdIntegrationsIntegrationIdWebOriginsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Launch integration ID */
    integrationId: string;
    /** Web origins */
    body: SetWebOriginsRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdItems` (GET /studios/{studio_id}/apps/{app_id}/items). */
export type GetStudiosStudioIdAppsAppIdItemsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdItems` (POST /studios/{studio_id}/apps/{app_id}/items). */
export type PostStudiosStudioIdAppsAppIdItemsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Item */
    body: CreateItemRequest;
};
/** The input of `patchStudiosStudioIdAppsAppIdItemsItemId` (PATCH /studios/{studio_id}/apps/{app_id}/items/{item_id}). */
export type PatchStudiosStudioIdAppsAppIdItemsItemIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Item ID */
    itemId: string;
    /** Changes */
    body: UpdateItemRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdMedia` (GET /studios/{studio_id}/apps/{app_id}/media). */
export type GetStudiosStudioIdAppsAppIdMediaOperationInput = {
    /** App ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdMedia` (POST /studios/{studio_id}/apps/{app_id}/media). */
export type PostStudiosStudioIdAppsAppIdMediaOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Media to be added to app */
    body: CreateAppMediaRequest;
};
/** The input of `deleteStudiosStudioIdAppsAppIdMedia` (DELETE /studios/{studio_id}/apps/{app_id}/media). */
export type DeleteStudiosStudioIdAppsAppIdMediaOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Array of media uuids to be deleted */
    body: Array<string>;
};
/** The input of `postStudiosStudioIdAppsAppIdMediaComplete` (POST /studios/{studio_id}/apps/{app_id}/media/complete). */
export type PostStudiosStudioIdAppsAppIdMediaCompleteOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Media to be marked a complete */
    body: CompleteAppMediaRequest;
};
/** The input of `patchStudiosStudioIdAppsAppIdMediaOrder` (PATCH /studios/{studio_id}/apps/{app_id}/media/order). */
export type PatchStudiosStudioIdAppsAppIdMediaOrderOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Array of media uuids and orders to be updated */
    body: Array<MediaOrderUpdate>;
};
/** The input of `postStudiosStudioIdAppsAppIdMediaParts` (POST /studios/{studio_id}/apps/{app_id}/media/parts). */
export type PostStudiosStudioIdAppsAppIdMediaPartsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Upload and the parts still to send */
    body: RenewAppMediaPartsRequest;
};
/** The input of `putStudiosStudioIdAppsAppIdOfficialCommunity` (PUT /studios/{studio_id}/apps/{app_id}/official-community). */
export type PutStudiosStudioIdAppsAppIdOfficialCommunityOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Community to bind */
    body: SetAppOfficialCommunityRequest;
};
/** The input of `getStudiosStudioIdAppsAppIdRequirements` (GET /studios/{studio_id}/apps/{app_id}/requirements). */
export type GetStudiosStudioIdAppsAppIdRequirementsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdRequirements` (POST /studios/{studio_id}/apps/{app_id}/requirements). */
export type PostStudiosStudioIdAppsAppIdRequirementsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** array of system requirements to be created */
    body: Array<CreateSystemRequirementsRequest>;
};
/** The input of `patchStudiosStudioIdAppsAppIdRequirements` (PATCH /studios/{studio_id}/apps/{app_id}/requirements). */
export type PatchStudiosStudioIdAppsAppIdRequirementsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** array of system requirements to be updated */
    body: Array<UpdateSystemRequirementsRequest>;
};
/** The input of `getStudiosStudioIdAppsAppIdReview` (GET /studios/{studio_id}/apps/{app_id}/review). */
export type GetStudiosStudioIdAppsAppIdReviewOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `getStudiosStudioIdAppsAppIdReviewKey` (GET /studios/{studio_id}/apps/{app_id}/review-key). */
export type GetStudiosStudioIdAppsAppIdReviewKeyOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `putStudiosStudioIdAppsAppIdReviewKey` (PUT /studios/{studio_id}/apps/{app_id}/review-key). */
export type PutStudiosStudioIdAppsAppIdReviewKeyOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Review key and the storefront it redeems at */
    body: SetAppReviewKeyRequest;
};
/** The input of `postStudiosStudioIdAppsAppIdReviewArchive` (POST /studios/{studio_id}/apps/{app_id}/review/archive). */
export type PostStudiosStudioIdAppsAppIdReviewArchiveOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdReviewPublish` (POST /studios/{studio_id}/apps/{app_id}/review/publish). */
export type PostStudiosStudioIdAppsAppIdReviewPublishOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdReviewSubmit` (POST /studios/{studio_id}/apps/{app_id}/review/submit). */
export type PostStudiosStudioIdAppsAppIdReviewSubmitOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdReviewWithdraw` (POST /studios/{studio_id}/apps/{app_id}/review/withdraw). */
export type PostStudiosStudioIdAppsAppIdReviewWithdrawOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `getStudiosStudioIdAppsAppIdTags` (GET /studios/{studio_id}/apps/{app_id}/tags). */
export type GetStudiosStudioIdAppsAppIdTagsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
};
/** The input of `postStudiosStudioIdAppsAppIdTags` (POST /studios/{studio_id}/apps/{app_id}/tags). */
export type PostStudiosStudioIdAppsAppIdTagsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Array of tag uuids to be added to the app */
    body: Array<string>;
};
/** The input of `deleteStudiosStudioIdAppsAppIdTags` (DELETE /studios/{studio_id}/apps/{app_id}/tags). */
export type DeleteStudiosStudioIdAppsAppIdTagsOperationInput = {
    /** Studio ID */
    studioId: string;
    /** App ID */
    appId: string;
    /** Array of tag uuids to be remove from the app */
    body: Array<string>;
};
/** The input of `postStudiosStudioIdCommunity` (POST /studios/{studio_id}/community). */
export type PostStudiosStudioIdCommunityOperationInput = {
    /** Studio ID */
    studioId: string;
    /** The community's name and who can find and join it */
    body: StudioCommunityRequest;
};
/** The input of `getStudiosStudioIdDemoTemplates` (GET /studios/{studio_id}/demo-templates). */
export type GetStudiosStudioIdDemoTemplatesOperationInput = {
    /** Studio ID */
    studioId: string;
};
/** The input of `getStudiosStudioIdExternalLinks` (GET /studios/{studio_id}/external-links). */
export type GetStudiosStudioIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
};
/** The input of `postStudiosStudioIdExternalLinks` (POST /studios/{studio_id}/external-links). */
export type PostStudiosStudioIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** External links to be added to studio */
    body: Array<CreateExternalLinks>;
};
/** The input of `patchStudiosStudioIdExternalLinks` (PATCH /studios/{studio_id}/external-links). */
export type PatchStudiosStudioIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** External links to be updated */
    body: Array<UpdateExternalLinks>;
};
/** The input of `deleteStudiosStudioIdExternalLinks` (DELETE /studios/{studio_id}/external-links). */
export type DeleteStudiosStudioIdExternalLinksOperationInput = {
    /** Studio ID */
    studioId: string;
    /** External links to be deleted */
    body: Array<string>;
};
/** The input of `postStudiosStudioIdImages` (POST /studios/{studio_id}/images). */
export type PostStudiosStudioIdImagesOperationInput = {
    /** Studio ID */
    studioId: string;
    /** Image to be uploaded */
    body: CreateStudioImageRequest;
};
/** The input of `postStudiosStudioIdImagesComplete` (POST /studios/{studio_id}/images/complete). */
export type PostStudiosStudioIdImagesCompleteOperationInput = {
    /** Studio ID */
    studioId: string;
    /** Image ID to mark complete */
    body: CompleteStudioImageRequest;
};
/** The input of `getStudiosStudioIdInvites` (GET /studios/{studio_id}/invites). */
export type GetStudiosStudioIdInvitesOperationInput = {
    /** Studio ID */
    studioId: string;
};
/** The input of `postStudiosStudioIdInvites` (POST /studios/{studio_id}/invites). */
export type PostStudiosStudioIdInvitesOperationInput = {
    /** Studio ID */
    studioId: string;
    /** New studio invite to be created */
    body: CreateStudioInviteRequest;
};
/** The input of `getStudiosStudioIdMembers` (GET /studios/{studio_id}/members). */
export type GetStudiosStudioIdMembersOperationInput = {
    /** Studio ID */
    studioId: string;
};
/** The input of `deleteStudiosStudioIdMembersMemberId` (DELETE /studios/{studio_id}/members/{member_id}). */
export type DeleteStudiosStudioIdMembersMemberIdOperationInput = {
    /** Studio ID */
    studioId: string;
    /** Member ID */
    memberId: string;
};
/** The input of `getStudiosStudioIdReferrals` (GET /studios/{studio_id}/referrals). */
export type GetStudiosStudioIdReferralsOperationInput = {
    /** Studio ID */
    studioId: string;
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
/** The input of `postUsersMeAgeGateParentLinkInvite` (POST /users/me/age-gate/parent-link/invite). */
export type PostUsersMeAgeGateParentLinkInviteOperationInput = {
    /** Parent email, optional player name/locale */
    body: ParentLinkInviteRequest;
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
     * An app's store page, by its UUID. Public. Published and archived apps have pages. A draft app has a page only while its UUID is operator-allowlisted; it remains absent from lists, shelves and search. A rejected app has no page. A signed-in caller also learns whether it is on their wishlist and whether they follow it. The read counts as a page view.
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
     * Reports a published game to Haiven. The caller can report the same game once per hour. **NOTE:** The game's studio is not notified.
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
     * Complete Cognito SSO federation
     *
     * Redeems the authorization code Cognito returned, verifies the ID token and resolves the identity. Requires the state to match the federation_state cookie set at the initiate step (Swagger 2.0 has no cookie parameter location to declare it here). Redirects the browser to the completion URL with a one-use code, whether the sign-in succeeded or failed. The client that started the sign-in redeems the code at POST /auth/sso/result; nothing else about the outcome is put in the URL. Only without a completion URL configured is a failure answered here with the JSON error. A link a signed-in account started from settings always redirects to the completion URL with link=<provider>, successful or not, so the window it ran in can close: its outcome is sent to the account's sockets as account.identity.linked or account.identity.link.failed. A sign-in whose email is an existing account's is never linked automatically.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 409 Conflict: email_registered_with_password, email_registered_with_sso, identity_already_linked, provider_already_linked. 503 Service Unavailable: internal_error.
     */
    getAuthCallbackUrl(input: GetAuthCallbackOperationInput): string;
    /**
     * Respond to an auth challenge
     *
     * Answers a Cognito auth challenge returned by login, using the session from that response. Returns tokens, or the next challenge if the flow is not finished. A login that was linking an SSO sign-in sends its continuation token here too: the link is made once the challenge is cleared, as login does.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, username_required, challenge_session_required, challenge_unsupported, challenge_field_required, continuation_invalid. 401 Unauthorized: unauthorized. 409 Conflict: identity_already_linked, provider_already_linked. 500 Internal Server Error: internal_error.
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
    getAuthHandoffConfig(input: GetAuthHandoffConfigOperationInput): Promise<HandoffEntry | null>;
    /**
     * Read the current handoff credential
     *
     * Returns the bearer a game receives for the configured integration: the caller's own access token and its expiry, or, where the deployment opts in, a new revocable game credential. A game credential is durable, with no fixed expiry, so its expiresAt is null; a web bearer has one. Clients must accept both. It never returns a refresh credential.
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 503 Service Unavailable: internal_error.
     */
    getAuthHandoffCredential(input: GetAuthHandoffCredentialOperationInput): Promise<HandoffCredential | null>;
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, username_or_email_required, continuation_invalid. 401 Unauthorized: unauthorized. 409 Conflict: identity_already_linked, provider_already_linked. 500 Internal Server Error: internal_error.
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
     * Refresh user session
     *
     * Refresh user, using their refresh cookie
     *
     * Tags: auth.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized, failed_to_decode_json. 503 Service Unavailable: internal_error.
     */
    postAuthRefresh(input?: PostAuthRefreshOperationInput): Promise<LoginResponse | null>;
    /**
     * Create a new account
     *
     * Creates the account for an email already verified via validate-email/confirm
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, federation_state_invalid, federation_provider_invalid. 401 Unauthorized: federation_exchange_failed, unauthorized. 409 Conflict: email_registered_with_password, email_registered_with_sso, identity_already_linked, provider_already_linked. 500 Internal Server Error: internal_error. 503 Service Unavailable: federation_unavailable, auth_unavailable.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_channel_id, invalid_before_message_id, invalid_parent_message_id, invalid_limit. 401 Unauthorized: unauthorized. 403 not_channel_member, or forbidden for a child in a game session without the age permission: forbidden, not_channel_member. 500 Internal Server Error: internal_error. 503 auth_unavailable: a child's age permission could not be checked: auth_unavailable.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_name, invalid_visibility, invalid_join_policy, app_not_published, official_name_reserved. 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    postChatCommunities(input: PostChatCommunitiesOperationInput): Promise<CommunityResponse | null>;
    /**
     * Community Discovery
     *
     * Used to discover public accessible communities. The official community of a game that is not yet published is unlisted, like the game: it is joinable by id but left out here. A private community is never listed; an invite-only one is listed with joinPolicy invite_only and cannot be previewed or joined from here.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 The community is invite only: community_invite_only. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_community_name, invalid_visibility, invalid_join_policy, invalid_app_id, app_not_published, official_name_reserved, bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 409 The community is a game's official community, which stays public and open: official_community_must_stay_public. 500 Internal Server Error: internal_error.
     */
    patchChatCommunitiesCommunityId(input: PatchChatCommunitiesCommunityIdOperationInput): Promise<CommunityResponse | null>;
    /**
     * Delete chat community
     *
     * Deletes a chat community. Only its owner may delete it. Members and previewers receive chat.community.deleted and stop receiving its events.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_channel_name. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdChannels(input: PostChatCommunitiesCommunityIdChannelsOperationInput): Promise<CreateChannelRow | null>;
    /**
     * Updates a channel
     *
     * Updates and Returns a existing channel
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_channel_name. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchChatCommunitiesCommunityIdChannelsChannelId(input: PatchChatCommunitiesCommunityIdChannelsChannelIdOperationInput): Promise<UpdateChannelRow | null>;
    /**
     * Set who can see and post in a channel
     *
     * Replaces the channel's view and send settings. Each is everyone, or listed: only the given roles and groups of the community, and the owner. The everyone role can't be listed. Needs community.manage_channels and sight of the channel; a manager who can't see it gets 404. Online members who gain or lose sight of the channel are sent chat.channel or chat.channel.removed.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_channel_id, invalid_channel_audience. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_group_name, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, emoji_not_owned. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdGroups(input: PostChatCommunitiesCommunityIdGroupsOperationInput): Promise<GroupResponse | null>;
    /**
     * Update community group
     *
     * Updates and returns a group for the community
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, invalid_group_id, invalid_group_name, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, emoji_not_owned. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchChatCommunitiesCommunityIdGroupsGroupId(input: PatchChatCommunitiesCommunityIdGroupsGroupIdOperationInput): Promise<GroupResponse | null>;
    /**
     * Delete community group
     *
     * Deletes a community group
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id, invalid_user_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdGroupsGroupIdMembersUserId(input: PostChatCommunitiesCommunityIdGroupsGroupIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Remove community group member
     *
     * Removes a user from a community group
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_group_id, invalid_user_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteChatCommunitiesCommunityIdGroupsGroupIdMembersUserId(input: DeleteChatCommunitiesCommunityIdGroupsGroupIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Create community image
     *
     * Creates a community icon or cover image and returns a presigned upload URL. The image serves only once it is completed and has cleared review.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id, image_fields_required, invalid_image_type, unsupported_content_type. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdImages(input: PostChatCommunitiesCommunityIdImagesOperationInput): Promise<CreateImageItemResponse | null>;
    /**
     * Mark community image complete
     *
     * Marks a community image as uploaded and promotes it once it has cleared review. Answers 202 while a verdict is pending and 422 when the image was rejected.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, invalid_community_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 409 Conflict: upload_missing, upload_content_type_mismatch. 422 Unprocessable Entity: media_rejected. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdImagesComplete(input: PostChatCommunitiesCommunityIdImagesCompleteOperationInput): Promise<Scanning | null>;
    /**
     * Clear community image
     *
     * Removes the community's icon or cover. Clearing an image the community does not have succeeds.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_image_type. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdInvites(input: PostChatCommunitiesCommunityIdInvitesOperationInput): Promise<InviteResponse | null>;
    /**
     * Join community
     *
     * Adds calling user as a member to the community. Only a public, open community can be joined here; the others are joined through an invite.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 403 The community is invite only: community_invite_only. 404 The community does not exist, is archived, or is private: resource_not_found. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id. 401 Unauthorized: unauthorized. 404 The community does not exist, is archived, or is private: resource_not_found. 409 The community is open, the caller is a member, or a request is pending: community_open, already_community_member, join_request_pending. 500 Internal Server Error: internal_error.
     */
    postChatCommunitiesCommunityIdJoinRequests(input: PostChatCommunitiesCommunityIdJoinRequestsOperationInput): Promise<null>;
    /**
     * Approve community join request
     *
     * Joins the requester to the community, as accepting an invite would. Only the owner may approve.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 No pending request with this id in the community: request_not_found. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_community_id, invalid_member_id, cannot_remove_owner. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteChatCommunitiesCommunityIdMembersMemberId(input: DeleteChatCommunitiesCommunityIdMembersMemberIdOperationInput): Promise<null>;
    /**
     * Report Community
     *
     * Reports a community to Haiven, with the same reasons as a player or message. The caller can report the same community once per hour, and can't report one they own. **NOTE:** The community's owner is not notified.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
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
     * Creates and returns a new chat dm with the requested user **NOTE:** The two users must be friends, and a user cannot dm themselves
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_user_id, dm_self_forbidden. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_friends. 500 Internal Server Error: internal_error.
     */
    postChatMeUserId(input: PostChatMeUserIdOperationInput): Promise<DM | null>;
    /**
     * Create message
     *
     * Creates and returns a new message
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, content_required, invalid_channel_id, invalid_parent_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_channel_member, emoji_not_owned. 500 Internal Server Error: internal_error.
     */
    postChatMessages(input: PostChatMessagesOperationInput): Promise<MessageSubmission | null>;
    /**
     * Edit message
     *
     * Edits and returns a message
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, content_required, invalid_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_message_author, emoji_not_owned. 500 Internal Server Error: internal_error.
     */
    patchChatMessages(input: PatchChatMessagesOperationInput): Promise<MessageSubmission | null>;
    /**
     * Delete message
     *
     * Delete a message The user must be the message author or have the correct community permissions
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_message_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_message_author. 404 Not Found: message_not_found. 500 Internal Server Error: internal_error.
     */
    deleteChatMessagesMessageId(input: DeleteChatMessagesMessageIdOperationInput): Promise<MessageEvent | null>;
    /**
     * Add my reaction to a message
     *
     * Adds the caller's reaction with one emoji. The caller must be able to send in the message's channel. Adding the same reaction twice is not an error. A message holds up to 20 different emoji.
     *
     * Tags: chat.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_message_id, invalid_emoji. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, not_channel_member, emoji_not_owned. 404 Not Found: message_not_found. 409 Conflict: reaction_limit_reached. 500 Internal Server Error: internal_error.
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
     * Get my access to a game
     *
     * Returns whether the authenticated player may launch the game with this App ID, and why. A game marked free answers basis free; a game with neither the free marker nor access items answers access false. A game that is missing answers 404, and so does any game but the credential's own for a game credential. An unpublished game answers its own game credential and the caller's studio; a web bearer outside the studio gets 404. 403 forbidden means the bearer is a web token where only a game credential is accepted. 401 means the bearer was refused (missing, invalid, expired, or no account behind it) and the player must sign in again; 503 auth_unavailable means the bearer verified but the account could not be read, and the client retries. 429 rate_limited carries Retry-After in seconds.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, age_verification_required, parental_consent_required, jurisdiction_prohibited, own_age_verification_required, child_lite_access_available, game_access_required. 404 Not Found: session_not_found. 409 Conflict: connection_not_bound, already_in_session. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable, relay_unavailable.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden, age_verification_required, parental_consent_required, jurisdiction_prohibited, own_age_verification_required, child_lite_access_available, kicked_from_session, game_access_required. 404 Not Found: session_not_found. 409 Conflict: connection_not_bound, already_in_session, session_locked, session_full. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error. 503 Service Unavailable: auth_unavailable.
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
     * Records the game server's grant of one reward to a player against the player's current paid subscription period, as server_confirmed by the presented integration key. The rules are those of POST /users/me/rewards/claims. To confirm a claim the player's client already made, use the confirm route instead: a second claim of the same reward is reward_already_claimed.
     *
     * Tags: integrations, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 A malformed claim, an unknown integrationId, or a rewardRef that is not an active reward of the integration: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 reward_not_eligible: forbidden. 409 reward_already_claimed or reward_claim_conflict: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postIntegrationsRewardsClaims(input: PostIntegrationsRewardsClaimsOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Confirm a player's reward claim from a game server
     *
     * Upgrades a client_reported claim of the key's own integration to server_confirmed. Confirming twice returns the confirmed claim. A claim of another integration is reported as not found.
     *
     * Tags: integrations, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_invite_code, dev_eula_required. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postInvitesCode(input: PostInvitesCodeOperationInput): Promise<null>;
    /**
     * Delete invite
     *
     * Deletes an invite if it was created by the requesting user or the requesting user has the correct permissions
     *
     * Tags: invites.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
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
     * Returns the active platform Message of the Day for a game whose player has not linked a Haiven account yet, so the game can show it next to its sign-in prompt. Needs no token: `integration_id` is the game's public launch integration id, the same one the game login handoff uses, and an unknown one is refused with 400. Answers 204 when no message is active. A signed-in SDK connection receives the same message as the `motd` WebSocket event instead.
     *
     * Tags: motd.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    getMotd(input: GetMotdOperationInput): Promise<Motd | null>;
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postPermissionsResourceIdRoles(input: PostPermissionsResourceIdRolesOperationInput): Promise<Role | null>;
    /**
     * Update a role
     *
     * Updates the name, color, icon and/or permissions of an existing role. The everyone role takes only permissions, color and icon.
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    patchPermissionsResourceIdRolesRoleId(input: PatchPermissionsResourceIdRolesRoleIdOperationInput): Promise<Role | null>;
    /**
     * Delete a role
     *
     * Deletes a role from the given community, studio, or app
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deletePermissionsResourceIdRolesRoleId(input: DeletePermissionsResourceIdRolesRoleIdOperationInput): Promise<null>;
    /**
     * Assign a role to a member
     *
     * Assigns an existing role to a member of the given community, studio, or app scope.
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postPermissionsResourceIdRolesRoleIdMembersUserId(input: PostPermissionsResourceIdRolesRoleIdMembersUserIdOperationInput): Promise<null>;
    /**
     * Revoke a role from a member
     *
     * Removes a role from a member of the given community, studio, or app scope.
     *
     * Tags: permissions.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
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
     * Stores a batch of SDK analytics events. Every current valid event is stored exactly once, keyed by its eventId, so a batch can be retried after any failure. Invalid events are refused one by one and listed in rejected; the rest are still stored. A 400 means the whole batch can never succeed: an empty or oversized batch, an unknown integrationId, or an unsupported context value. A bearer token is optional. When present it must be valid, and it attributes the events to its account; the body never names a player. A game credential is accepted for its own integrationId only; another one answers 403 forbidden.
     *
     * Tags: analytics.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postSdkAnalyticsEvents(input: PostSdkAnalyticsEventsOperationInput): Promise<IngestAnalyticsResponse | null>;
    /**
     * Report an SDK error
     *
     * Stores one bounded, retry-safe SDK error report. Stack traces and arbitrary metadata are not accepted. Message is optional. Each annotation requires provenance and context, and neither should contain secrets. Annotations identify their provenance as user or agent. A bearer token is optional; when present it must be valid and attributes the report to its account. A game credential is accepted for its own runtime.integrationId only; another one answers 403 forbidden.
     *
     * Tags: telemetry.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
     */
    postSdkTelemetryErrors(input: PostSdkTelemetryErrorsOperationInput): Promise<ReportTelemetryErrorResponse | null>;
    /**
     * Protected Search
     *
     * Used to search all publicly accessible and private objects. This is designed to be fast and return quickly as a result it will always return a 200. The client should inspect the response body to determine a success state.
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
     * List studios for developer
     *
     * Returns an array of all studios the developer is a member of
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    getStudios(): Promise<Array<DeveloperStudioResponse> | null>;
    /**
     * Creates new studio
     *
     * This will create a new studio with the provided details and add the creating user as a studio member
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json, dev_eula_required. 401 Unauthorized: unauthorized. 409 Conflict: studio_name_exists. 500 Internal Server Error: internal_error.
     */
    postStudios(input: PostStudiosOperationInput): Promise<CreateStudioRow | null>;
    /**
     * Get Steam data for Haiven app
     *
     * Get steam data by steam id parsed for Haiven use
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: steam_id_required, bad_request. 404 Steam has no app with this id: steam_app_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosAppsSteamImport(input: GetStudiosAppsSteamImportOperationInput): Promise<AppImport | null>;
    /**
     * Get studio
     *
     * Returns the studio if the developer is a member
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioId(input: GetStudiosStudioIdOperationInput): Promise<StudioResponse | null>;
    /**
     * Update existing studio
     *
     * Updates studio information
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioId(input: PatchStudiosStudioIdOperationInput): Promise<UpdateStudioRow | null>;
    /**
     * List all apps for studio
     *
     * Returns every app owned by the studio. sdkEnabled is derived from whether the app has at least one SDK integration.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdApps(input: GetStudiosStudioIdAppsOperationInput): Promise<Array<StudioAppResponse> | null>;
    /**
     * Creates new app for the current studio
     *
     * This will create a new app with the provided details
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: studio_id_required, failed_to_decode_json, invalid_app_name. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdApps(input: PostStudiosStudioIdAppsOperationInput): Promise<App | null>;
    /**
     * Studios app by ID
     *
     * Returns an app by ID that the studio owns
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppId(input: GetStudiosStudioIdAppsAppIdOperationInput): Promise<App | null>;
    /**
     * Update existing app
     *
     * Updates app information. `releaseKind` and `releaseDate` set what the store says about the launch: `tba` and `coming_soon` take no date, `year` and `month` are estimates kept to the first of their period in UTC, and `day` is the launch date; a `releaseDate` sent alone is a day. With `autoPublish`, an approved app goes live on its release day (on approval, if that has passed). `autoPublish` needs a `day` release: switching it on without one is refused, and changing the kind away from a day clears it.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: app_id_required, studio_id_required, failed_to_decode_json, invalid_app_name. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdAppsAppId(input: PatchStudiosStudioIdAppsAppIdOperationInput): Promise<UpdateAppRow | null>;
    /**
     * Get the list of builds for an app
     *
     * This will return all builds for an app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request. 401 Unauthorized. 403 Forbidden. 500 Internal Server Error.
     */
    getStudiosStudioIdAppsAppIdBuilds(input: GetStudiosStudioIdAppsAppIdBuildsOperationInput): Promise<Array<Build> | null>;
    /**
     * Creates new builds for an app
     *
     * This will only create a new build and will not create any build platforms
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdBuilds(input: PostStudiosStudioIdAppsAppIdBuildsOperationInput): Promise<number | null>;
    /**
     * Deletes builds for an app
     *
     * This will delete the builds provided and their child build platforms
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdAppsAppIdBuilds(input: DeleteStudiosStudioIdAppsAppIdBuildsOperationInput): Promise<null>;
    /**
     * Get a build and its platforms
     *
     * Returns an apps build and its build platforms based on the app id and build id
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdBuildsBuildId(input: GetStudiosStudioIdAppsAppIdBuildsBuildIdOperationInput): Promise<GetBuildPlatformsByIDResponse | null>;
    /**
     * Create build platforms for a build
     *
     * This will create build platforms for the given app id and build id
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdBuildsBuildIdPlatforms(input: PostStudiosStudioIdAppsAppIdBuildsBuildIdPlatformsOperationInput): Promise<Array<CreateBuildPlatformResponse> | null>;
    /**
     * Create a game's official community
     *
     * Creates the game's official community, owned by the studio, with the caller as its first member and four text channels under Main: General, Announcements, Events and Changelog. It also becomes the app's official community, the one the game handoff enrolls players into. The app must be the studio's and approved or published; it stays out of discovery and the store page until the game is published. A game has one: a second is a 409 while the first is live. Only the studio owner may create it.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: studio_id_required, app_id_required, failed_to_decode_json, invalid_community_name. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The app is not the studio's: resource_not_found. 409 The game already has an official community, or is not approved yet: resource_already_exists, app_not_approved. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdCommunity(input: PostStudiosStudioIdAppsAppIdCommunityOperationInput): Promise<CommunityResponse | null>;
    /**
     * Read an installed SDK demo template
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found.
     */
    getStudiosStudioIdAppsAppIdDemoTemplate(input: GetStudiosStudioIdAppsAppIdDemoTemplateOperationInput): Promise<InstalledTemplateResponse | null>;
    /**
     * Get apps external links
     *
     * Returns external links for the Studios app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdExternalLinks(input: GetStudiosStudioIdAppsAppIdExternalLinksOperationInput): Promise<Array<ListExternalLinks> | null>;
    /**
     * Creates new app external links
     *
     * This will create new external links for the Studios app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdExternalLinks(input: PostStudiosStudioIdAppsAppIdExternalLinksOperationInput): Promise<Array<CreateExternalLinkRow> | null>;
    /**
     * Updates new apps external links
     *
     * This will update existing external links for the Studios app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdAppsAppIdExternalLinks(input: PatchStudiosStudioIdAppsAppIdExternalLinksOperationInput): Promise<Array<UpdateExternalLinkRow> | null>;
    /**
     * Deletes new apps external links
     *
     * This will delete existing external links for the Studios app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdAppsAppIdExternalLinks(input: DeleteStudiosStudioIdAppsAppIdExternalLinksOperationInput): Promise<null>;
    /**
     * Studio app header
     *
     * Returns the apps header for the studio dashboard
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdHeader(input: GetStudiosStudioIdAppsAppIdHeaderOperationInput): Promise<StudioAppHeader | null>;
    /**
     * A game's wishlists, follows, store page views, play and ownership
     *
     * What the API records about one of the studio's games: how many players wishlist and follow it, its store page views, what its SDK reported from production builds, and who holds it, each split by the players' country: a country is named only when at least 10 players stand behind its numbers, and the rest are summed together. Playtime is not split. Daily series and counts cover the last `days` days, today included.
     *
     * Tags: studios.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdInsights(input: GetStudiosStudioIdAppsAppIdInsightsOperationInput): Promise<AppInsights | null>;
    /**
     * List an app's launch integrations
     *
     * Lists the launch integrations registered to the studio's app, by environment. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdIntegrations(input: GetStudiosStudioIdAppsAppIdIntegrationsOperationInput): Promise<IntegrationsResponse | null>;
    /**
     * Register an app's launch integration
     *
     * Registers a launch integration under the authorized app in the URL. The caller needs app.manage_integrations; appId is deliberately absent from the body.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 409 Conflict: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdIntegrations(input: PostStudiosStudioIdAppsAppIdIntegrationsOperationInput): Promise<IntegrationResponse | null>;
    /**
     * List an integration's recent SDK events
     *
     * Lists the launch integration's SDK analytics events within the 90-day retention, newest first by when they happened. Pass a page's nextAfterEventId as afterEventId for the next page. No Haiven user id is returned. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdEvents(input: GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdEventsOperationInput): Promise<EventsResponse | null>;
    /**
     * Get an integration's health
     *
     * Reports, per platform, SDK and SDK version seen in the retained events or game connections, when Haiven last heard from it, its events and sessions in the last 24 hours, its latest sdk.health report and when a game session last authenticated over the realtime socket with it, and when each active game server key last authenticated. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdHealth(input: GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdHealthOperationInput): Promise<IntegrationHealthResponse | null>;
    /**
     * Set an integration's login redirect URIs
     *
     * Replaces the redirect URIs the game login handoff may complete to for a launch integration registered to the studio's app, so its players can sign in without operator config. The caller needs app.manage_integrations. An integration the operator configures for the handoff is refused with 409.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 409 The operator configures the integration's login: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    putStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRedirectUris(input: PutStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRedirectUrisOperationInput): Promise<IntegrationResponse | null>;
    /**
     * List an integration's rewards
     *
     * Lists the subscriber rewards the studio defined for the launch integration, by rewardRef, inactive ones included. Once an integration has any reward, a reward claim for it must name an active one. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewards(input: GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsOperationInput): Promise<RewardsResponse | null>;
    /**
     * Define a reward
     *
     * Defines a subscriber reward of the launch integration that players can claim with its rewardRef. Once an integration has any reward, a reward claim naming any other rewardRef is refused. A rewardRef is defined once per integration. The caller needs app.manage_rewards.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 409 The rewardRef is already defined for the integration: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewards(input: PostStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsOperationInput): Promise<RewardResponse | null>;
    /**
     * Change a reward
     *
     * Renames, deactivates or reactivates one of the launch integration's rewards. An inactive reward refuses new claims; the claims already recorded stand. The rewardRef cannot change. The caller needs app.manage_rewards.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app, or the reward is not its reward: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardId(input: PatchStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardIdOperationInput): Promise<RewardResponse | null>;
    /**
     * Delete a reward
     *
     * Removes one of the launch integration's rewards that no player has claimed. A claimed reward stays defined so its claims keep naming it; deactivate it instead. Deleting an integration's last reward lets its claims name any rewardRef again. The caller needs app.manage_rewards.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app, or the reward is not its reward: resource_not_found. 409 A player has claimed the reward: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardId(input: DeleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdRewardsRewardIdOperationInput): Promise<null>;
    /**
     * List an integration's game server keys
     *
     * Lists every game server key of a launch integration registered to the studio's app, revoked ones included, without secrets. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeys(input: GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysOperationInput): Promise<ServerKeysResponse | null>;
    /**
     * Issue a game server key
     *
     * Issues a key the game's server uses to act for the launch integration, for example to confirm a player's reward claim. The key is returned once and stored only as a hash. The caller needs app.manage_server_keys.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeys(input: PostStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysOperationInput): Promise<IssuedServerKeyResponse | null>;
    /**
     * Revoke a game server key
     *
     * Revokes one of the launch integration's keys at once. A key of another integration, or one already revoked, is not found. The caller needs app.manage_server_keys.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app, or the key is not its active key: resource_not_found. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysKeyId(input: DeleteStudiosStudioIdAppsAppIdIntegrationsIntegrationIdServerKeysKeyIdOperationInput): Promise<null>;
    /**
     * Get an integration's SDK setup
     *
     * Returns what a developer configures the SDK and the game server with: the launch integration id, its environment, the API base URL for that environment, the server key header, and the login handoff config Haiven holds for it. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdIntegrationsIntegrationIdSetup(input: GetStudiosStudioIdAppsAppIdIntegrationsIntegrationIdSetupOperationInput): Promise<IntegrationSetupResponse | null>;
    /**
     * Set an integration's web origins
     *
     * Replaces the browser origins that may open the WebSocket for a launch integration registered to the studio's app. The caller needs app.manage_integrations. A cross-origin page connects with wss://<api-host>/v0/ws?integration_id=<public id> when its Origin is one of these. An integration the operator configures is refused with 409. An empty list clears the studio's origins.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The integration is not registered to the app: resource_not_found. 409 The operator configures the integration: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    putStudiosStudioIdAppsAppIdIntegrationsIntegrationIdWebOrigins(input: PutStudiosStudioIdAppsAppIdIntegrationsIntegrationIdWebOriginsOperationInput): Promise<IntegrationResponse | null>;
    /**
     * List an app's items
     *
     * Lists the items the studio defined for its game, by ref. The caller needs app.view_sdk.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_studio_id, invalid_app_id. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdItems(input: GetStudiosStudioIdAppsAppIdItemsOperationInput): Promise<ItemsResponse | null>;
    /**
     * Define an item
     *
     * Defines an item of the studio's game that the game grants to players and, for a consumable, spends. The studio is the item's seller. A ref is permanent and unique across all games, and a ref a game lists for access is taken as well. A client consume right needs a consumable item. The caller needs app.manage_items.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_studio_id, invalid_app_id, bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 409 The ref is taken, by this game or another, or listed for game access: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdItems(input: PostStudiosStudioIdAppsAppIdItemsOperationInput): Promise<ItemResponse | null>;
    /**
     * Change an item
     *
     * Changes an item's name, image or access rights. The ref, the app and consumable cannot change, and a body that names them is refused. A client consume right needs a consumable item, and a client grant right is refused for an item listed for game access. The caller needs app.manage_items.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: invalid_studio_id, invalid_app_id, bad_request. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 The item is not one of the app's items: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdAppsAppIdItemsItemId(input: PatchStudiosStudioIdAppsAppIdItemsItemIdOperationInput): Promise<ItemResponse | null>;
    /**
     * Get media for app
     *
     * Returns all the app media for the given app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdMedia(input: GetStudiosStudioIdAppsAppIdMediaOperationInput): Promise<AppMedia | null>;
    /**
     * Creates new app media
     *
     * This will create new app media for the Studios app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json, image_fields_required, unsupported_content_type, media_too_large. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdMedia(input: PostStudiosStudioIdAppsAppIdMediaOperationInput): Promise<CreateAppMedia | null>;
    /**
     * Delete media for app
     *
     * Deletes the app media for the given app
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdAppsAppIdMedia(input: DeleteStudiosStudioIdAppsAppIdMediaOperationInput): Promise<null>;
    /**
     * Mark media items complete
     *
     * Lets the api know that a media item has been successfully uploaded to S3
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json, media_too_large. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 409 Conflict: upload_missing, upload_content_type_mismatch. 422 Unprocessable Entity: media_rejected. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdMediaComplete(input: PostStudiosStudioIdAppsAppIdMediaCompleteOperationInput): Promise<null>;
    /**
     * Update media item order
     *
     * Allows for the updating of media items display order
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdAppsAppIdMediaOrder(input: PatchStudiosStudioIdAppsAppIdMediaOrderOperationInput): Promise<null>;
    /**
     * Renew part upload URLs
     *
     * Signs fresh URLs for parts of a video's multipart upload, for a browser whose part upload was refused because its URL expired
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 409 Conflict: upload_missing. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdMediaParts(input: PostStudiosStudioIdAppsAppIdMediaPartsOperationInput): Promise<RenewAppMediaPartsResponse | null>;
    /**
     * Bind an app's official community
     *
     * Makes a chat community the app's official community: the one players join when they sign in from the game. Only the studio owner may bind one, the game must be approved or published, and the community must be owned by the studio. An app's official community is set once: sending the community it already has answers 200 and changes nothing, and a different one is a 409. A community is official for one app at most.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 The caller is not the studio owner, or the community is not the studio's: forbidden. 404 The app is not the studio's, or the community does not exist: resource_not_found. 409 The app is not approved yet, has a different official community, the community is another app's, or it is private or invite only: official_community_must_stay_public, app_not_approved. 500 Internal Server Error: internal_error.
     */
    putStudiosStudioIdAppsAppIdOfficialCommunity(input: PutStudiosStudioIdAppsAppIdOfficialCommunityOperationInput): Promise<App | null>;
    /**
     * Get system requirements for an app
     *
     * Returns all system requirements for each the requested app id
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdRequirements(input: GetStudiosStudioIdAppsAppIdRequirementsOperationInput): Promise<Array<PlatformRequirement> | null>;
    /**
     * Creates new system requirements for an app
     *
     * This creates new system requirements for each item in the request array
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdRequirements(input: PostStudiosStudioIdAppsAppIdRequirementsOperationInput): Promise<Array<PlatformRequirement> | null>;
    /**
     * Updates system requirements for an app
     *
     * This updates system requirements for each item in the request array
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdAppsAppIdRequirements(input: PatchStudiosStudioIdAppsAppIdRequirementsOperationInput): Promise<Array<PlatformRequirement> | null>;
    /**
     * An app's review status
     *
     * Where the app is in Haiven review, whether a reviewer has picked it up or asked for a review key, and the reason for the last rejection.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdReview(input: GetStudiosStudioIdAppsAppIdReviewOperationInput): Promise<AppReviewStatus | null>;
    /**
     * Whether an app has a review key on file
     *
     * Reports whether a redemption key has been filed, and the storefront it redeems at. The key itself is never returned here.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdReviewKey(input: GetStudiosStudioIdAppsAppIdReviewKeyOperationInput): Promise<AppReviewKeyStatus | null>;
    /**
     * Set an app's review redemption key
     *
     * Files the redemption key and storefront a reviewer uses to obtain the submitted game, replacing any key already on file
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    putStudiosStudioIdAppsAppIdReviewKey(input: PutStudiosStudioIdAppsAppIdReviewKeyOperationInput): Promise<null>;
    /**
     * Archive a published app
     *
     * Retires a published app. It drops out of search but keeps its store page, so players who have it can still find it.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 the app is not this studio's: resource_not_found. 409 the app is not published: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdReviewArchive(input: PostStudiosStudioIdAppsAppIdReviewArchiveOperationInput): Promise<null>;
    /**
     * Publish an approved app
     *
     * Takes an approved app live on Haiven now, ahead of any release date set to auto-publish.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 the app is not this studio's: resource_not_found. 409 the app is not approved: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdReviewPublish(input: PostStudiosStudioIdAppsAppIdReviewPublishOperationInput): Promise<null>;
    /**
     * Submit an app for review
     *
     * Sends a draft app, or a rejected one the studio has changed, to Haiven review. It becomes `requires_review` until a reviewer picks it up, and can be withdrawn until then.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 the app is not this studio's: resource_not_found. 409 the app is not a draft or rejected app. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdReviewSubmit(input: PostStudiosStudioIdAppsAppIdReviewSubmitOperationInput): Promise<null>;
    /**
     * Withdraw an app from review
     *
     * Takes a submitted app back to `draft` before a reviewer picks it up. Once it is `in_review` it cannot be withdrawn (`app_in_review`) until a reviewer decides.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 the app is not this studio's: resource_not_found. 409 the app is in review, or was not submitted: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdReviewWithdraw(input: PostStudiosStudioIdAppsAppIdReviewWithdrawOperationInput): Promise<null>;
    /**
     * Get an app's tags
     *
     * The tags on the studio's app, for the studio to see and edit.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 the app is not this studio's: resource_not_found. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdAppsAppIdTags(input: GetStudiosStudioIdAppsAppIdTagsOperationInput): Promise<Array<Tag> | null>;
    /**
     * Add tags to an app
     *
     * Adds an array of tags to the given app id
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdAppsAppIdTags(input: PostStudiosStudioIdAppsAppIdTagsOperationInput): Promise<null>;
    /**
     * Remove tags from an app
     *
     * Removes an array of tags from the given app id
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdAppsAppIdTags(input: DeleteStudiosStudioIdAppsAppIdTagsOperationInput): Promise<null>;
    /**
     * Create the studio community
     *
     * Creates the studio's own community, owned by the studio, with the caller as its first member. It starts with no channels. Visibility is required, as on POST /chat/communities. A studio has one: a second is a 409 while the first is live. Only the studio owner may create it.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: studio_id_required, failed_to_decode_json, invalid_community_name, invalid_visibility, invalid_join_policy. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 409 Conflict: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdCommunity(input: PostStudiosStudioIdCommunityOperationInput): Promise<CommunityResponse | null>;
    /**
     * List installable SDK demo templates
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 403 Forbidden: forbidden.
     */
    getStudiosStudioIdDemoTemplates(input: GetStudiosStudioIdDemoTemplatesOperationInput): Promise<TemplateList | null>;
    /**
     * Get studios external links
     *
     * Returns external links for the studio
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdExternalLinks(input: GetStudiosStudioIdExternalLinksOperationInput): Promise<Array<ListExternalLinks> | null>;
    /**
     * Creates studio external links
     *
     * This will create new external links for the studio
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdExternalLinks(input: PostStudiosStudioIdExternalLinksOperationInput): Promise<Array<CreateExternalLinkRow> | null>;
    /**
     * Updates studios external links
     *
     * This will update existing external links for the studio
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    patchStudiosStudioIdExternalLinks(input: PatchStudiosStudioIdExternalLinksOperationInput): Promise<Array<UpdateExternalLinkRow> | null>;
    /**
     * Deletes studios external links
     *
     * This will delete existing external links for the studio
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdExternalLinks(input: DeleteStudiosStudioIdExternalLinksOperationInput): Promise<null>;
    /**
     * Create studio image
     *
     * Creates a studio profile or background image and returns a presigned upload URL
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: failed_to_decode_json, studio_id_required, image_fields_required, invalid_image_type, unsupported_content_type. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdImages(input: PostStudiosStudioIdImagesOperationInput): Promise<CreateImageItemResponse | null>;
    /**
     * Mark studio image complete
     *
     * Marks a studio image as successfully uploaded to S3
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 409 Conflict: upload_missing, upload_content_type_mismatch. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdImagesComplete(input: PostStudiosStudioIdImagesCompleteOperationInput): Promise<Scanning | null>;
    /**
     * List studio invites
     *
     * Returns a list of all invites for the following studio **NOTE:** if query param mine != true the requesting user must have permissions to see all invites
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdInvites(input: GetStudiosStudioIdInvitesOperationInput): Promise<Array<InviteResponse> | null>;
    /**
     * Creates new studio invite
     *
     * This will create a new studio invite with the provided details
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 Not Found: resource_not_found. 500 Internal Server Error: internal_error.
     */
    postStudiosStudioIdInvites(input: PostStudiosStudioIdInvitesOperationInput): Promise<InviteResponse | null>;
    /**
     * Get studio members
     *
     * Returns an array of members for the studio
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdMembers(input: GetStudiosStudioIdMembersOperationInput): Promise<Array<ListStudioMemberResponse> | null>;
    /**
     * Remove community member
     *
     * Removes a current member from the community
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: community_id_required, member_id_required, cannot_remove_owner. 401 Unauthorized: unauthorized. 403 Forbidden: forbidden. 404 a member leaving a studio that does not exist: resource_not_found. 500 Internal Server Error: internal_error.
     */
    deleteStudiosStudioIdMembersMemberId(input: DeleteStudiosStudioIdMembersMemberIdOperationInput): Promise<null>;
    /**
     * Get studio referral
     *
     * Returns the current studios referral code. If the studio doesn't already have a referral code one will be created and returned.
     *
     * Tags: studio.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 500 Internal Server Error: internal_error.
     */
    getStudiosStudioIdReferrals(input: GetStudiosStudioIdReferralsOperationInput): Promise<ReferralResponse | null>;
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
     * Returns Haiven's stored age classification plus, when a k-id session or pending consent challenge is linked, live detail fetched from k-id (session-level consent state, challenge url/OTP). Never includes permission lists or k-id identifiers.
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
     * For an account a failed parental consent locked: once the wait shown as consentRetryAt in GET /users/me/age-gate is over, starts a new consent challenge from the stored date of birth and jurisdiction and lifts the lock. The account is re-enabled when the new consent passes.
     *
     * Tags: age-gate.
     *
     * Error codes (open: an unlisted code is still possible): 401 Unauthorized: unauthorized. 409 Nothing to retry, the wait is not over, or no stored jurisdiction: age_gate_nothing_to_retry, age_gate_retry_not_yet, age_gate_jurisdiction_unknown. 503 k-ID unavailable or not configured: age_assurance_unavailable.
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
     * Disables the users account
     *
     * Disables the signed-in account and signs it out of every game it has connected.
     *
     * Tags: users.
     *
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
     */
    putUsersMeDisable(): Promise<null>;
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
     * Returns the authenticated account's active item, subscription and founder entitlements, read in one statement. Every record carries source: haiven for what Haiven gave the player, game for an item a game defined or lists for access. A web bearer gets the whole account and projectionVersion. A game credential gets Haiven's records and its own game's, never another game's, and no projectionVersion. A game's answer carries revision, the first 16 hex characters of the SHA-256 of its records ordered by code, which is also the ETag, with Cache-Control: private, no-cache. A request whose If-None-Match names it answers 304 with no body. snapshot, the signed offline copy of the records, is present while the deployment's offline entitlements snapshot is on. The response never contains payment-provider, billing, ledger, or source-operation identifiers. 401 means the bearer was refused and the player must sign in again; 503 auth_unavailable means the bearer verified but the account could not be read, and the client retries. 429 rate_limited carries Retry-After in seconds.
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
     * Error codes (open: an unlisted code is still possible): 400 Bad Request: bad_request, failed_to_decode_json. 404 Not Found: resource_not_found. 409 Conflict: resource_already_exists. 429 Too Many Requests: rate_limited. 500 Internal Server Error: internal_error.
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
     * Error codes (open: an unlisted code is still possible): 500 Internal Server Error: internal_error.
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
     * Returns the items the authenticated account holds, read in one statement: each durable item once with quantity 1, and each consumable whose balance is above zero. Every record carries source: haiven for what Haiven gave the player, game for an item a game defined or lists for access. A web bearer gets every item with its kind, and gameId on a game's item. A game credential gets Haiven's items and its own game's, never another game's, and consumeAccess on each consumable. A game's answer carries revision, the first 16 hex characters of the SHA-256 of its records ordered by ref, which is also the ETag, with Cache-Control: private, no-cache. A request whose If-None-Match names it answers 304 with no body. snapshot, the signed offline copy of the records, is present while the deployment's offline inventory snapshot is on. 401 means the bearer was refused and the player must sign in again; 503 auth_unavailable means the bearer verified but the account could not be read, and the client retries. 429 rate_limited carries Retry-After in seconds.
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
     * Records the authenticated player's claim of one reward of one game against their current paid subscription period, as client_reported. A reward is claimed once per player, game and period. A claim has no effect on the refund of the purchase that paid for the period: a refund reverses only what that purchase granted, and a claimed reward stays with the player. Retrying with the same claimId returns the recorded claim with 200; the same claimId for a different claim is reward_claim_conflict. Once the studio has defined any reward for the integration in the Studio Dashboard, rewardRef must name one of its active rewards, or the claim is a 400; an integration without defined rewards accepts any rewardRef.
     *
     * Tags: users, rewards.
     *
     * Error codes (open: an unlisted code is still possible): 400 A malformed claim, an unknown integrationId, or a rewardRef that is not an active reward of the integration: bad_request, failed_to_decode_json. 401 Unauthorized: unauthorized. 403 reward_not_eligible: forbidden. 409 reward_already_claimed or reward_claim_conflict: resource_already_exists. 500 Internal Server Error: internal_error.
     */
    postUsersMeRewardsClaims(input: PostUsersMeRewardsClaimsOperationInput): Promise<RewardClaimResponse | null>;
    /**
     * Get my subscriber-reward eligibility
     *
     * Returns whether the authenticated account may receive subscriber rewards, and the statuses games may see, read from the same versioned entitlement projection as GET /users/me/entitlements. A status such as founder does not make an account eligible; statuses report it separately. statuses[].code is an open vocabulary: a client keeps working when a code it does not know appears. A game branches on eligible or basis, never on a subscription product code. The route is on the game credential route list: it takes a game credential, and a web bearer only where the deployment allows one on game routes (development and sandbox); elsewhere a web bearer answers 403 forbidden. projectionVersion is left out of the answer to a game credential.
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
