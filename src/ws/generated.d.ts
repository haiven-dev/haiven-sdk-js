// Generated from the public Haiven gaming WebSocket API v0 AsyncAPI
// description. Do not edit by hand.
import type { V0 } from "../generated/contracts/index.js";
import type { ClientFrame } from "./protocol.js";
/** Every wire type the generated surface names. The set stays open: see WsEventRouter.dispatch. */
export declare const WsTypes: {
    /** `account.identity.link.failed`: a server event. */
    readonly AccountIdentityLinkFailed: "account.identity.link.failed";
    /** `account.identity.linked`: a server event. */
    readonly AccountIdentityLinked: "account.identity.linked";
    /** `agegate.updated`: a server event. */
    readonly AgegateUpdated: "agegate.updated";
    /** `chat.channel`: a server event. */
    readonly ChatChannel: "chat.channel";
    /** `chat.channel.active`: a client request. */
    readonly ChatChannelActive: "chat.channel.active";
    /** `chat.channel.deleted`: a server event. */
    readonly ChatChannelDeleted: "chat.channel.deleted";
    /** `chat.channel.removed`: a server event. */
    readonly ChatChannelRemoved: "chat.channel.removed";
    /** `chat.channel.updated`: a server event. */
    readonly ChatChannelUpdated: "chat.channel.updated";
    /** `chat.community.deleted`: a server event. */
    readonly ChatCommunityDeleted: "chat.community.deleted";
    /** `chat.community.member.joined`: a server event. */
    readonly ChatCommunityMemberJoined: "chat.community.member.joined";
    /** `chat.community.member.left`: a server event. */
    readonly ChatCommunityMemberLeft: "chat.community.member.left";
    /** `chat.community.updated`: a server event. */
    readonly ChatCommunityUpdated: "chat.community.updated";
    /** `chat.dm.left`: a server event. */
    readonly ChatDmLeft: "chat.dm.left";
    /** `chat.dm.new`: a server event. */
    readonly ChatDmNew: "chat.dm.new";
    /** `chat.edit`: a client request, the reply to a request. */
    readonly ChatEdit: "chat.edit";
    /** `chat.message`: a server event. */
    readonly ChatMessage: "chat.message";
    /** `chat.message.deleted`: a server event. */
    readonly ChatMessageDeleted: "chat.message.deleted";
    /** `chat.message.moderated`: a server event. */
    readonly ChatMessageModerated: "chat.message.moderated";
    /** `chat.message.reaction`: a server event. */
    readonly ChatMessageReaction: "chat.message.reaction";
    /** `chat.message.updated`: a server event. */
    readonly ChatMessageUpdated: "chat.message.updated";
    /** `chat.send`: a client request, the reply to a request. */
    readonly ChatSend: "chat.send";
    /** `chat.typing`: a client request, a server event. */
    readonly ChatTyping: "chat.typing";
    /** `entitlements.updated`: a server event. */
    readonly EntitlementsUpdated: "entitlements.updated";
    /** `friends.removed`: a server event. */
    readonly FriendsRemoved: "friends.removed";
    /** `friends.request.accepted`: a server event. */
    readonly FriendsRequestAccepted: "friends.request.accepted";
    /** `friends.request.new`: a server event. */
    readonly FriendsRequestNew: "friends.request.new";
    /** `motd`: a server event. */
    readonly Motd: "motd";
    /** `notifications.delete`: a server event. */
    readonly NotificationsDelete: "notifications.delete";
    /** `notifications.get`: a client request, the reply to a request. */
    readonly NotificationsGet: "notifications.get";
    /** `notifications.list`: a client request, the reply to a request. */
    readonly NotificationsList: "notifications.list";
    /** `notifications.list.unread`: a client request, the reply to a request. */
    readonly NotificationsListUnread: "notifications.list.unread";
    /** `notifications.new`: a server event. */
    readonly NotificationsNew: "notifications.new";
    /** `notifications.read`: a client request, the reply to a request. */
    readonly NotificationsRead: "notifications.read";
    /** `notifications.update`: a client request, the reply to a request. */
    readonly NotificationsUpdate: "notifications.update";
    /** `p2p.ice.servers`: a client request, the reply to a request. */
    readonly P2pIceServers: "p2p.ice.servers";
    /** `p2p.signal`: a client request, the reply to a request. */
    readonly P2pSignal: "p2p.signal";
    /** `p2p.signal.ack`: a client request, the reply to a request, a server event. */
    readonly P2pSignalAck: "p2p.signal.ack";
    /** `p2p.signal.received`: a server event. */
    readonly P2pSignalReceived: "p2p.signal.received";
    /** `ping`: a client request. */
    readonly Ping: "ping";
    /** `pong`: the reply to a request. */
    readonly Pong: "pong";
    /** `presence.updated`: a server event. */
    readonly PresenceUpdated: "presence.updated";
    /** `session.chat.declared`: a server event. */
    readonly SessionChatDeclared: "session.chat.declared";
    /** `session.closed`: a server event. */
    readonly SessionClosed: "session.closed";
    /** `session.member.joined`: a server event. */
    readonly SessionMemberJoined: "session.member.joined";
    /** `session.member.left`: a server event. */
    readonly SessionMemberLeft: "session.member.left";
    /** `session.peer.connected`: a client request, the reply to a request. */
    readonly SessionPeerConnected: "session.peer.connected";
    /** `session.resume`: a client request, the reply to a request. */
    readonly SessionResume: "session.resume";
    /** `session.updated`: a server event. */
    readonly SessionUpdated: "session.updated";
};
/** Server events by wire type, with the payload the description binds to each. */
export type WsEventPayloads = {
    "account.identity.link.failed": V0.AccountIdentityLinkFailed;
    "account.identity.linked": V0.AccountIdentityLinked;
    "agegate.updated": V0.AgegateUpdated;
    "chat.channel": V0.ChatChannel;
    "chat.channel.deleted": V0.ChatChannel;
    "chat.channel.removed": V0.ChatChannelRemoved;
    "chat.channel.updated": V0.ChatChannel;
    "chat.community.deleted": V0.ChatCommunityDeleted;
    "chat.community.member.joined": V0.ChatCommunityMember;
    "chat.community.member.left": V0.ChatCommunityMember;
    "chat.community.updated": V0.ChatCommunityUpdate;
    "chat.dm.left": V0.ChatDm;
    "chat.dm.new": V0.ChatDm;
    "chat.message": V0.ChatMessage;
    "chat.message.deleted": V0.ChatMessage;
    "chat.message.moderated": V0.ChatMessageModerated;
    "chat.message.reaction": V0.ChatMessageReaction;
    "chat.message.updated": V0.ChatMessage;
    "chat.typing": V0.ChatTyping;
    "entitlements.updated": V0.EntitlementsUpdated;
    "friends.removed": V0.FriendRemoved;
    "friends.request.accepted": V0.FriendRelationship;
    "friends.request.new": V0.FriendRequest;
    "motd": V0.Motd;
    "notifications.delete": V0.NotificationDelete;
    "notifications.new": V0.Notification;
    "p2p.signal.ack": V0.P2pSignalAckEvent;
    "p2p.signal.received": V0.P2pSignalReceived;
    "presence.updated": V0.Presence;
    "session.chat.declared": V0.SessionChatDeclared;
    "session.closed": V0.SessionClosed;
    "session.member.joined": V0.SessionMemberJoined;
    "session.member.left": V0.SessionMemberLeft;
    "session.updated": V0.SessionUpdated;
};
export type WsEventType = keyof WsEventPayloads;
/** Client requests by wire type: the payload sent, the reply type, and the reply payload. */
export type WsRequests = {
    "chat.channel.active": {
        payload: V0.ChatActiveChannel;
        replyType: never;
        reply: undefined;
    };
    "chat.edit": {
        payload: V0.ChatEditRequest;
        replyType: "chat.edit";
        reply: V0.ChatMessageSubmission;
    };
    "chat.send": {
        payload: V0.ChatSendRequest;
        replyType: "chat.send";
        reply: V0.ChatMessageSubmission;
    };
    "chat.typing": {
        payload: V0.ChatTyping;
        replyType: never;
        reply: undefined;
    };
    "notifications.get": {
        payload: V0.NotificationGetRequest;
        replyType: "notifications.get";
        reply: V0.Notification;
    };
    "notifications.list": {
        payload: undefined;
        replyType: "notifications.list";
        reply: V0.NotificationList;
    };
    "notifications.list.unread": {
        payload: undefined;
        replyType: "notifications.list.unread";
        reply: V0.NotificationList;
    };
    "notifications.read": {
        payload: V0.NotificationReadRequest;
        replyType: "notifications.read";
        reply: undefined;
    };
    "notifications.update": {
        payload: V0.NotificationUpdateRequest;
        replyType: "notifications.update";
        reply: V0.Notification;
    };
    "p2p.ice.servers": {
        payload: undefined;
        replyType: "p2p.ice.servers";
        reply: V0.P2pIceServersReply;
    };
    "p2p.signal": {
        payload: V0.P2pSignal;
        replyType: "p2p.signal";
        reply: undefined;
    };
    "p2p.signal.ack": {
        payload: V0.P2pSignalAck;
        replyType: "p2p.signal.ack";
        reply: undefined;
    };
    "session.peer.connected": {
        payload: V0.SessionPeerConnected;
        replyType: "session.peer.connected";
        reply: undefined;
    };
    "session.resume": {
        payload: V0.SessionResumeRequest;
        replyType: "session.resume";
        reply: V0.SessionResumeReply;
    };
    "ping": {
        payload: undefined;
        replyType: "pong";
        reply: undefined;
    };
};
export type WsRequestType = keyof WsRequests;
/** `Session.send`, or anything with its shape. */
export type WsSend = (type: string, payload?: unknown) => ClientFrame;
/** The fields of a received frame the router reads; `ServerFrame` and `RawServerFrame` both fit. */
export type WsFrame = {
    type: string;
    success?: boolean;
    payload?: unknown;
};
/**
 * Typed requests layered over the hand-written session. Each method returns the
 * frame it queued, whose `requestId` the reply echoes.
 */
export declare class WsApi {
    private readonly send;
    constructor(send: WsSend);
    /**
     * Sends `chat.channel.active`. Answered only when refused, with an error code.
     *
     * Schema: chat-active-channel/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, forbidden, internal_error, invalid_payload, jurisdiction_prohibited, not_channel_member, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatChannelActive(payload: V0.ChatActiveChannel): ClientFrame;
    /**
     * Sends `chat.edit`. Answered by `chat.edit` (V0.ChatMessageSubmission), or refused with an error code. Fans out `chat.message.updated`.
     *
     * Schema: chat-edit-request/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, emoji_not_owned, forbidden, internal_error, invalid_emoji, invalid_payload, jurisdiction_prohibited, message_not_found, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatEdit(payload: V0.ChatEditRequest): ClientFrame;
    /**
     * Sends `chat.send`. Answered by `chat.send` (V0.ChatMessageSubmission), or refused with an error code. Fans out `chat.message`.
     *
     * Schema: chat-send-request/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, client_message_id_conflict, client_message_id_invalid, content_required, content_too_long, emoji_not_owned, forbidden, internal_error, invalid_channel_id, invalid_emoji, invalid_parent_message_id, invalid_payload, jurisdiction_prohibited, not_channel_member, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatSend(payload: V0.ChatSendRequest): ClientFrame;
    /**
     * Sends `chat.typing`. Answered only when refused, with an error code. Fans out `chat.typing`.
     *
     * Schema: chat-typing/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, forbidden, internal_error, invalid_payload, jurisdiction_prohibited, not_channel_member, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatTyping(payload: V0.ChatTyping): ClientFrame;
    /**
     * Sends `notifications.get`. Answered by `notifications.get` (V0.Notification), or refused with an error code.
     *
     * Schema: notification-get-request/v0
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsGet(payload: V0.NotificationGetRequest): ClientFrame;
    /**
     * Sends `notifications.list`. Answered by `notifications.list` (V0.NotificationList), or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsList(): ClientFrame;
    /**
     * Sends `notifications.list.unread`. Answered by `notifications.list.unread` (V0.NotificationList), or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsListUnread(): ClientFrame;
    /**
     * Sends `notifications.read`. Answered by `notifications.read`, or refused with an error code.
     *
     * Schema: notification-read-request/v0
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsRead(payload: V0.NotificationReadRequest): ClientFrame;
    /**
     * Sends `notifications.update`. Answered by `notifications.update` (V0.Notification), or refused with an error code.
     *
     * Schema: notification-update-request/v0
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsUpdate(payload: V0.NotificationUpdateRequest): ClientFrame;
    /**
     * Sends `p2p.ice.servers`. Answered by `p2p.ice.servers` (V0.P2pIceServersReply), or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): internal_error, rate_limited, relay_unavailable, session_not_found.
     */
    p2pIceServers(): ClientFrame;
    /**
     * Sends `p2p.signal`. Answered by `p2p.signal`, or refused with an error code.
     *
     * Schema: p2p-signal/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, peer_not_in_session, rate_limited, session_not_found.
     */
    p2pSignal(payload: V0.P2pSignal): ClientFrame;
    /**
     * Sends `p2p.signal.ack`. Answered by `p2p.signal.ack`, or refused with an error code. Fans out `p2p.signal.ack`.
     *
     * Schema: p2p-signal-ack/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, peer_not_in_session, rate_limited, session_not_found.
     */
    p2pSignalAck(payload: V0.P2pSignalAck): ClientFrame;
    /**
     * Sends `session.peer.connected`. Answered by `session.peer.connected`, or refused with an error code.
     *
     * Schema: session-peer-connected/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, rate_limited, session_not_found.
     */
    sessionPeerConnected(payload: V0.SessionPeerConnected): ClientFrame;
    /**
     * Sends `session.resume`. Answered by `session.resume` (V0.SessionResumeReply), or refused with an error code.
     *
     * Schema: session-resume-request/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, rate_limited, session_not_found.
     */
    sessionResume(payload: V0.SessionResumeRequest): ClientFrame;
    /**
     * Sends `ping`. Answered by `pong`, or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): rate_limited.
     */
    transportPing(): ClientFrame;
}
export type WsEventHandler<T extends WsEventType> = (payload: WsEventPayloads[T], frame: WsFrame) => void;
/**
 * Routes server events to handlers by wire type.
 *
 * The type set is open: the server may register an event after this build
 * shipped. `dispatch` returns false for it -- and for a reply, or a known
 * event nobody subscribed to -- so the host can take its unhandled-frame path
 * instead of losing the frame.
 */
export declare class WsEventRouter {
    private readonly handlers;
    /** Subscribes to one event type; returns the unsubscribe. */
    on<T extends WsEventType>(type: T, handler: WsEventHandler<T>): () => void;
    /**
     * `account.identity.link.failed`, carrying V0.AccountIdentityLinkFailed.
     *
     * Schema: account-identity-link-failed/v0
     */
    onAccountIdentityLinkFailed(handler: WsEventHandler<"account.identity.link.failed">): () => void;
    /**
     * `account.identity.linked`, carrying V0.AccountIdentityLinked.
     *
     * Schema: account-identity-linked/v0
     */
    onAccountIdentityLinked(handler: WsEventHandler<"account.identity.linked">): () => void;
    /**
     * `agegate.updated`, carrying V0.AgegateUpdated.
     *
     * Schema: agegate-updated/v0
     */
    onAgegateUpdated(handler: WsEventHandler<"agegate.updated">): () => void;
    /**
     * `chat.channel`, carrying V0.ChatChannel.
     *
     * Schema: chat-channel/v0
     */
    onChatChannel(handler: WsEventHandler<"chat.channel">): () => void;
    /**
     * `chat.channel.deleted`, carrying V0.ChatChannel.
     *
     * Schema: chat-channel/v0
     */
    onChatChannelDeleted(handler: WsEventHandler<"chat.channel.deleted">): () => void;
    /**
     * `chat.channel.removed`, carrying V0.ChatChannelRemoved.
     *
     * Schema: chat-channel-removed/v0
     */
    onChatChannelRemoved(handler: WsEventHandler<"chat.channel.removed">): () => void;
    /**
     * `chat.channel.updated`, carrying V0.ChatChannel.
     *
     * Schema: chat-channel/v0
     */
    onChatChannelUpdated(handler: WsEventHandler<"chat.channel.updated">): () => void;
    /**
     * `chat.community.deleted`, carrying V0.ChatCommunityDeleted.
     *
     * Schema: chat-community-deleted/v0
     */
    onChatCommunityDeleted(handler: WsEventHandler<"chat.community.deleted">): () => void;
    /**
     * `chat.community.member.joined`, carrying V0.ChatCommunityMember.
     *
     * Schema: chat-community-member/v0
     */
    onChatCommunityMemberJoined(handler: WsEventHandler<"chat.community.member.joined">): () => void;
    /**
     * `chat.community.member.left`, carrying V0.ChatCommunityMember.
     *
     * Schema: chat-community-member/v0
     */
    onChatCommunityMemberLeft(handler: WsEventHandler<"chat.community.member.left">): () => void;
    /**
     * `chat.community.updated`, carrying V0.ChatCommunityUpdate.
     *
     * Schema: chat-community-update/v0
     */
    onChatCommunityUpdated(handler: WsEventHandler<"chat.community.updated">): () => void;
    /**
     * `chat.dm.left`, carrying V0.ChatDm.
     *
     * Schema: chat-dm/v0
     */
    onChatDmLeft(handler: WsEventHandler<"chat.dm.left">): () => void;
    /**
     * `chat.dm.new`, carrying V0.ChatDm.
     *
     * Schema: chat-dm/v0
     */
    onChatDmNew(handler: WsEventHandler<"chat.dm.new">): () => void;
    /**
     * `chat.message`, carrying V0.ChatMessage.
     *
     * Schema: chat-message/v0
     */
    onChatMessage(handler: WsEventHandler<"chat.message">): () => void;
    /**
     * `chat.message.deleted`, carrying V0.ChatMessage.
     *
     * Schema: chat-message/v0
     */
    onChatMessageDeleted(handler: WsEventHandler<"chat.message.deleted">): () => void;
    /**
     * `chat.message.moderated`, carrying V0.ChatMessageModerated.
     *
     * Schema: chat-message-moderated/v0
     */
    onChatMessageModerated(handler: WsEventHandler<"chat.message.moderated">): () => void;
    /**
     * `chat.message.reaction`, carrying V0.ChatMessageReaction.
     *
     * Schema: chat-message-reaction/v0
     */
    onChatMessageReaction(handler: WsEventHandler<"chat.message.reaction">): () => void;
    /**
     * `chat.message.updated`, carrying V0.ChatMessage.
     *
     * Schema: chat-message/v0
     */
    onChatMessageUpdated(handler: WsEventHandler<"chat.message.updated">): () => void;
    /**
     * `chat.typing`, carrying V0.ChatTyping.
     *
     * Schema: chat-typing/v0
     */
    onChatTyping(handler: WsEventHandler<"chat.typing">): () => void;
    /**
     * `entitlements.updated`, carrying V0.EntitlementsUpdated.
     *
     * Schema: entitlements-updated/v0
     */
    onEntitlementsUpdated(handler: WsEventHandler<"entitlements.updated">): () => void;
    /**
     * `friends.removed`, carrying V0.FriendRemoved.
     *
     * Schema: friend-removed/v0
     */
    onFriendsRemoved(handler: WsEventHandler<"friends.removed">): () => void;
    /**
     * `friends.request.accepted`, carrying V0.FriendRelationship.
     *
     * Schema: friend-relationship/v0
     */
    onFriendsRequestAccepted(handler: WsEventHandler<"friends.request.accepted">): () => void;
    /**
     * `friends.request.new`, carrying V0.FriendRequest.
     *
     * Schema: friend-request/v0
     */
    onFriendsRequestNew(handler: WsEventHandler<"friends.request.new">): () => void;
    /**
     * `motd`, carrying V0.Motd.
     *
     * Schema: motd/v0
     */
    onMotd(handler: WsEventHandler<"motd">): () => void;
    /**
     * `notifications.delete`, carrying V0.NotificationDelete.
     *
     * Schema: notification-delete/v0
     */
    onNotificationsDelete(handler: WsEventHandler<"notifications.delete">): () => void;
    /**
     * `notifications.new`, carrying V0.Notification.
     *
     * Schema: notification/v0
     */
    onNotificationsNew(handler: WsEventHandler<"notifications.new">): () => void;
    /**
     * `p2p.signal.ack`, carrying V0.P2pSignalAckEvent.
     *
     * Schema: p2p-signal-ack-event/v0
     */
    onP2pSignalAck(handler: WsEventHandler<"p2p.signal.ack">): () => void;
    /**
     * `p2p.signal.received`, carrying V0.P2pSignalReceived.
     *
     * Schema: p2p-signal-received/v0
     */
    onP2pSignalReceived(handler: WsEventHandler<"p2p.signal.received">): () => void;
    /**
     * `presence.updated`, carrying V0.Presence.
     *
     * Schema: presence/v0
     */
    onPresenceUpdated(handler: WsEventHandler<"presence.updated">): () => void;
    /**
     * `session.chat.declared`, carrying V0.SessionChatDeclared.
     *
     * Schema: session-chat-declared/v0
     */
    onSessionChatDeclared(handler: WsEventHandler<"session.chat.declared">): () => void;
    /**
     * `session.closed`, carrying V0.SessionClosed.
     *
     * Schema: session-closed/v0
     */
    onSessionClosed(handler: WsEventHandler<"session.closed">): () => void;
    /**
     * `session.member.joined`, carrying V0.SessionMemberJoined.
     *
     * Schema: session-member-joined/v0
     */
    onSessionMemberJoined(handler: WsEventHandler<"session.member.joined">): () => void;
    /**
     * `session.member.left`, carrying V0.SessionMemberLeft.
     *
     * Schema: session-member-left/v0
     */
    onSessionMemberLeft(handler: WsEventHandler<"session.member.left">): () => void;
    /**
     * `session.updated`, carrying V0.SessionUpdated.
     *
     * Schema: session-updated/v0
     */
    onSessionUpdated(handler: WsEventHandler<"session.updated">): () => void;
    /** Delivers an event frame to its handlers; false when nothing handled it. */
    dispatch(frame: WsFrame): boolean;
}
