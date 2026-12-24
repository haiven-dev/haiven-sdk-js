// Generated from the public Haiven gaming WebSocket API v0 AsyncAPI
// description. Do not edit by hand.
/** Every wire type the generated surface names. The set stays open: see WsEventRouter.dispatch. */
export const WsTypes = {
    /** `account.identity.link.failed`: a server event. */
    AccountIdentityLinkFailed: "account.identity.link.failed",
    /** `account.identity.linked`: a server event. */
    AccountIdentityLinked: "account.identity.linked",
    /** `agegate.updated`: a server event. */
    AgegateUpdated: "agegate.updated",
    /** `chat.channel`: a server event. */
    ChatChannel: "chat.channel",
    /** `chat.channel.active`: a client request. */
    ChatChannelActive: "chat.channel.active",
    /** `chat.channel.deleted`: a server event. */
    ChatChannelDeleted: "chat.channel.deleted",
    /** `chat.channel.removed`: a server event. */
    ChatChannelRemoved: "chat.channel.removed",
    /** `chat.channel.updated`: a server event. */
    ChatChannelUpdated: "chat.channel.updated",
    /** `chat.community.deleted`: a server event. */
    ChatCommunityDeleted: "chat.community.deleted",
    /** `chat.community.member.joined`: a server event. */
    ChatCommunityMemberJoined: "chat.community.member.joined",
    /** `chat.community.member.left`: a server event. */
    ChatCommunityMemberLeft: "chat.community.member.left",
    /** `chat.community.updated`: a server event. */
    ChatCommunityUpdated: "chat.community.updated",
    /** `chat.dm.left`: a server event. */
    ChatDmLeft: "chat.dm.left",
    /** `chat.dm.new`: a server event. */
    ChatDmNew: "chat.dm.new",
    /** `chat.edit`: a client request, the reply to a request. */
    ChatEdit: "chat.edit",
    /** `chat.message`: a server event. */
    ChatMessage: "chat.message",
    /** `chat.message.deleted`: a server event. */
    ChatMessageDeleted: "chat.message.deleted",
    /** `chat.message.moderated`: a server event. */
    ChatMessageModerated: "chat.message.moderated",
    /** `chat.message.reaction`: a server event. */
    ChatMessageReaction: "chat.message.reaction",
    /** `chat.message.updated`: a server event. */
    ChatMessageUpdated: "chat.message.updated",
    /** `chat.send`: a client request, the reply to a request. */
    ChatSend: "chat.send",
    /** `chat.typing`: a client request, a server event. */
    ChatTyping: "chat.typing",
    /** `entitlements.updated`: a server event. */
    EntitlementsUpdated: "entitlements.updated",
    /** `friends.removed`: a server event. */
    FriendsRemoved: "friends.removed",
    /** `friends.request.accepted`: a server event. */
    FriendsRequestAccepted: "friends.request.accepted",
    /** `friends.request.new`: a server event. */
    FriendsRequestNew: "friends.request.new",
    /** `motd`: a server event. */
    Motd: "motd",
    /** `notifications.delete`: a server event. */
    NotificationsDelete: "notifications.delete",
    /** `notifications.get`: a client request, the reply to a request. */
    NotificationsGet: "notifications.get",
    /** `notifications.list`: a client request, the reply to a request. */
    NotificationsList: "notifications.list",
    /** `notifications.list.unread`: a client request, the reply to a request. */
    NotificationsListUnread: "notifications.list.unread",
    /** `notifications.new`: a server event. */
    NotificationsNew: "notifications.new",
    /** `notifications.read`: a client request, the reply to a request. */
    NotificationsRead: "notifications.read",
    /** `notifications.update`: a client request, the reply to a request. */
    NotificationsUpdate: "notifications.update",
    /** `p2p.ice.servers`: a client request, the reply to a request. */
    P2pIceServers: "p2p.ice.servers",
    /** `p2p.signal`: a client request, the reply to a request. */
    P2pSignal: "p2p.signal",
    /** `p2p.signal.ack`: a client request, the reply to a request, a server event. */
    P2pSignalAck: "p2p.signal.ack",
    /** `p2p.signal.received`: a server event. */
    P2pSignalReceived: "p2p.signal.received",
    /** `ping`: a client request. */
    Ping: "ping",
    /** `pong`: the reply to a request. */
    Pong: "pong",
    /** `presence.updated`: a server event. */
    PresenceUpdated: "presence.updated",
    /** `session.chat.declared`: a server event. */
    SessionChatDeclared: "session.chat.declared",
    /** `session.closed`: a server event. */
    SessionClosed: "session.closed",
    /** `session.member.joined`: a server event. */
    SessionMemberJoined: "session.member.joined",
    /** `session.member.left`: a server event. */
    SessionMemberLeft: "session.member.left",
    /** `session.peer.connected`: a client request, the reply to a request. */
    SessionPeerConnected: "session.peer.connected",
    /** `session.resume`: a client request, the reply to a request. */
    SessionResume: "session.resume",
    /** `session.updated`: a server event. */
    SessionUpdated: "session.updated",
};
/**
 * Typed requests layered over the hand-written session. Each method returns the
 * frame it queued, whose `requestId` the reply echoes.
 */
export class WsApi {
    send;
    constructor(send) {
        this.send = send;
    }
    /**
     * Sends `chat.channel.active`. Answered only when refused, with an error code.
     *
     * Schema: chat-active-channel/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, forbidden, internal_error, invalid_payload, jurisdiction_prohibited, not_channel_member, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatChannelActive(payload) {
        return this.send("chat.channel.active", payload);
    }
    /**
     * Sends `chat.edit`. Answered by `chat.edit` (V0.ChatMessageSubmission), or refused with an error code. Fans out `chat.message.updated`.
     *
     * Schema: chat-edit-request/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, emoji_not_owned, forbidden, internal_error, invalid_emoji, invalid_payload, jurisdiction_prohibited, message_not_found, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatEdit(payload) {
        return this.send("chat.edit", payload);
    }
    /**
     * Sends `chat.send`. Answered by `chat.send` (V0.ChatMessageSubmission), or refused with an error code. Fans out `chat.message`.
     *
     * Schema: chat-send-request/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, client_message_id_conflict, client_message_id_invalid, content_required, content_too_long, emoji_not_owned, forbidden, internal_error, invalid_channel_id, invalid_emoji, invalid_parent_message_id, invalid_payload, jurisdiction_prohibited, not_channel_member, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatSend(payload) {
        return this.send("chat.send", payload);
    }
    /**
     * Sends `chat.typing`. Answered only when refused, with an error code. Fans out `chat.typing`.
     *
     * Schema: chat-typing/v0
     *
     * Error codes (open: an unlisted code is still possible): age_assurance_unavailable, age_verification_required, child_lite_access_available, forbidden, internal_error, invalid_payload, jurisdiction_prohibited, not_channel_member, own_age_verification_required, parental_consent_required, player_opt_in_required.
     */
    chatTyping(payload) {
        return this.send("chat.typing", payload);
    }
    /**
     * Sends `notifications.get`. Answered by `notifications.get` (V0.Notification), or refused with an error code.
     *
     * Schema: notification-get-request/v0
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsGet(payload) {
        return this.send("notifications.get", payload);
    }
    /**
     * Sends `notifications.list`. Answered by `notifications.list` (V0.NotificationList), or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsList() {
        return this.send("notifications.list");
    }
    /**
     * Sends `notifications.list.unread`. Answered by `notifications.list.unread` (V0.NotificationList), or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsListUnread() {
        return this.send("notifications.list.unread");
    }
    /**
     * Sends `notifications.read`. Answered by `notifications.read`, or refused with an error code.
     *
     * Schema: notification-read-request/v0
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsRead(payload) {
        return this.send("notifications.read", payload);
    }
    /**
     * Sends `notifications.update`. Answered by `notifications.update` (V0.Notification), or refused with an error code.
     *
     * Schema: notification-update-request/v0
     *
     * Error codes (open: an unlisted code is still possible): db_failed, internal_error, invalid_payload.
     */
    notificationsUpdate(payload) {
        return this.send("notifications.update", payload);
    }
    /**
     * Sends `p2p.ice.servers`. Answered by `p2p.ice.servers` (V0.P2pIceServersReply), or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): internal_error, rate_limited, relay_unavailable, session_not_found.
     */
    p2pIceServers() {
        return this.send("p2p.ice.servers");
    }
    /**
     * Sends `p2p.signal`. Answered by `p2p.signal`, or refused with an error code.
     *
     * Schema: p2p-signal/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, peer_not_in_session, rate_limited, session_not_found.
     */
    p2pSignal(payload) {
        return this.send("p2p.signal", payload);
    }
    /**
     * Sends `p2p.signal.ack`. Answered by `p2p.signal.ack`, or refused with an error code. Fans out `p2p.signal.ack`.
     *
     * Schema: p2p-signal-ack/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, peer_not_in_session, rate_limited, session_not_found.
     */
    p2pSignalAck(payload) {
        return this.send("p2p.signal.ack", payload);
    }
    /**
     * Sends `session.peer.connected`. Answered by `session.peer.connected`, or refused with an error code.
     *
     * Schema: session-peer-connected/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, rate_limited, session_not_found.
     */
    sessionPeerConnected(payload) {
        return this.send("session.peer.connected", payload);
    }
    /**
     * Sends `session.resume`. Answered by `session.resume` (V0.SessionResumeReply), or refused with an error code.
     *
     * Schema: session-resume-request/v0
     *
     * Error codes (open: an unlisted code is still possible): internal_error, invalid_payload, rate_limited, session_not_found.
     */
    sessionResume(payload) {
        return this.send("session.resume", payload);
    }
    /**
     * Sends `ping`. Answered by `pong`, or refused with an error code.
     *
     * Error codes (open: an unlisted code is still possible): rate_limited.
     */
    transportPing() {
        return this.send("ping");
    }
}
/**
 * Routes server events to handlers by wire type.
 *
 * The type set is open: the server may register an event after this build
 * shipped. `dispatch` returns false for it -- and for a reply, or a known
 * event nobody subscribed to -- so the host can take its unhandled-frame path
 * instead of losing the frame.
 */
export class WsEventRouter {
    handlers = new Map();
    /** Subscribes to one event type; returns the unsubscribe. */
    on(type, handler) {
        const list = this.handlers.get(type) ?? [];
        const entry = handler;
        list.push(entry);
        this.handlers.set(type, list);
        return () => {
            const at = list.indexOf(entry);
            if (at >= 0)
                list.splice(at, 1);
        };
    }
    /**
     * `account.identity.link.failed`, carrying V0.AccountIdentityLinkFailed.
     *
     * Schema: account-identity-link-failed/v0
     */
    onAccountIdentityLinkFailed(handler) {
        return this.on("account.identity.link.failed", handler);
    }
    /**
     * `account.identity.linked`, carrying V0.AccountIdentityLinked.
     *
     * Schema: account-identity-linked/v0
     */
    onAccountIdentityLinked(handler) {
        return this.on("account.identity.linked", handler);
    }
    /**
     * `agegate.updated`, carrying V0.AgegateUpdated.
     *
     * Schema: agegate-updated/v0
     */
    onAgegateUpdated(handler) {
        return this.on("agegate.updated", handler);
    }
    /**
     * `chat.channel`, carrying V0.ChatChannel.
     *
     * Schema: chat-channel/v0
     */
    onChatChannel(handler) {
        return this.on("chat.channel", handler);
    }
    /**
     * `chat.channel.deleted`, carrying V0.ChatChannel.
     *
     * Schema: chat-channel/v0
     */
    onChatChannelDeleted(handler) {
        return this.on("chat.channel.deleted", handler);
    }
    /**
     * `chat.channel.removed`, carrying V0.ChatChannelRemoved.
     *
     * Schema: chat-channel-removed/v0
     */
    onChatChannelRemoved(handler) {
        return this.on("chat.channel.removed", handler);
    }
    /**
     * `chat.channel.updated`, carrying V0.ChatChannel.
     *
     * Schema: chat-channel/v0
     */
    onChatChannelUpdated(handler) {
        return this.on("chat.channel.updated", handler);
    }
    /**
     * `chat.community.deleted`, carrying V0.ChatCommunityDeleted.
     *
     * Schema: chat-community-deleted/v0
     */
    onChatCommunityDeleted(handler) {
        return this.on("chat.community.deleted", handler);
    }
    /**
     * `chat.community.member.joined`, carrying V0.ChatCommunityMember.
     *
     * Schema: chat-community-member/v0
     */
    onChatCommunityMemberJoined(handler) {
        return this.on("chat.community.member.joined", handler);
    }
    /**
     * `chat.community.member.left`, carrying V0.ChatCommunityMember.
     *
     * Schema: chat-community-member/v0
     */
    onChatCommunityMemberLeft(handler) {
        return this.on("chat.community.member.left", handler);
    }
    /**
     * `chat.community.updated`, carrying V0.ChatCommunityUpdate.
     *
     * Schema: chat-community-update/v0
     */
    onChatCommunityUpdated(handler) {
        return this.on("chat.community.updated", handler);
    }
    /**
     * `chat.dm.left`, carrying V0.ChatDm.
     *
     * Schema: chat-dm/v0
     */
    onChatDmLeft(handler) {
        return this.on("chat.dm.left", handler);
    }
    /**
     * `chat.dm.new`, carrying V0.ChatDm.
     *
     * Schema: chat-dm/v0
     */
    onChatDmNew(handler) {
        return this.on("chat.dm.new", handler);
    }
    /**
     * `chat.message`, carrying V0.ChatMessage.
     *
     * Schema: chat-message/v0
     */
    onChatMessage(handler) {
        return this.on("chat.message", handler);
    }
    /**
     * `chat.message.deleted`, carrying V0.ChatMessage.
     *
     * Schema: chat-message/v0
     */
    onChatMessageDeleted(handler) {
        return this.on("chat.message.deleted", handler);
    }
    /**
     * `chat.message.moderated`, carrying V0.ChatMessageModerated.
     *
     * Schema: chat-message-moderated/v0
     */
    onChatMessageModerated(handler) {
        return this.on("chat.message.moderated", handler);
    }
    /**
     * `chat.message.reaction`, carrying V0.ChatMessageReaction.
     *
     * Schema: chat-message-reaction/v0
     */
    onChatMessageReaction(handler) {
        return this.on("chat.message.reaction", handler);
    }
    /**
     * `chat.message.updated`, carrying V0.ChatMessage.
     *
     * Schema: chat-message/v0
     */
    onChatMessageUpdated(handler) {
        return this.on("chat.message.updated", handler);
    }
    /**
     * `chat.typing`, carrying V0.ChatTyping.
     *
     * Schema: chat-typing/v0
     */
    onChatTyping(handler) {
        return this.on("chat.typing", handler);
    }
    /**
     * `entitlements.updated`, carrying V0.EntitlementsUpdated.
     *
     * Schema: entitlements-updated/v0
     */
    onEntitlementsUpdated(handler) {
        return this.on("entitlements.updated", handler);
    }
    /**
     * `friends.removed`, carrying V0.FriendRemoved.
     *
     * Schema: friend-removed/v0
     */
    onFriendsRemoved(handler) {
        return this.on("friends.removed", handler);
    }
    /**
     * `friends.request.accepted`, carrying V0.FriendRelationship.
     *
     * Schema: friend-relationship/v0
     */
    onFriendsRequestAccepted(handler) {
        return this.on("friends.request.accepted", handler);
    }
    /**
     * `friends.request.new`, carrying V0.FriendRequest.
     *
     * Schema: friend-request/v0
     */
    onFriendsRequestNew(handler) {
        return this.on("friends.request.new", handler);
    }
    /**
     * `motd`, carrying V0.Motd.
     *
     * Schema: motd/v0
     */
    onMotd(handler) {
        return this.on("motd", handler);
    }
    /**
     * `notifications.delete`, carrying V0.NotificationDelete.
     *
     * Schema: notification-delete/v0
     */
    onNotificationsDelete(handler) {
        return this.on("notifications.delete", handler);
    }
    /**
     * `notifications.new`, carrying V0.Notification.
     *
     * Schema: notification/v0
     */
    onNotificationsNew(handler) {
        return this.on("notifications.new", handler);
    }
    /**
     * `p2p.signal.ack`, carrying V0.P2pSignalAckEvent.
     *
     * Schema: p2p-signal-ack-event/v0
     */
    onP2pSignalAck(handler) {
        return this.on("p2p.signal.ack", handler);
    }
    /**
     * `p2p.signal.received`, carrying V0.P2pSignalReceived.
     *
     * Schema: p2p-signal-received/v0
     */
    onP2pSignalReceived(handler) {
        return this.on("p2p.signal.received", handler);
    }
    /**
     * `presence.updated`, carrying V0.Presence.
     *
     * Schema: presence/v0
     */
    onPresenceUpdated(handler) {
        return this.on("presence.updated", handler);
    }
    /**
     * `session.chat.declared`, carrying V0.SessionChatDeclared.
     *
     * Schema: session-chat-declared/v0
     */
    onSessionChatDeclared(handler) {
        return this.on("session.chat.declared", handler);
    }
    /**
     * `session.closed`, carrying V0.SessionClosed.
     *
     * Schema: session-closed/v0
     */
    onSessionClosed(handler) {
        return this.on("session.closed", handler);
    }
    /**
     * `session.member.joined`, carrying V0.SessionMemberJoined.
     *
     * Schema: session-member-joined/v0
     */
    onSessionMemberJoined(handler) {
        return this.on("session.member.joined", handler);
    }
    /**
     * `session.member.left`, carrying V0.SessionMemberLeft.
     *
     * Schema: session-member-left/v0
     */
    onSessionMemberLeft(handler) {
        return this.on("session.member.left", handler);
    }
    /**
     * `session.updated`, carrying V0.SessionUpdated.
     *
     * Schema: session-updated/v0
     */
    onSessionUpdated(handler) {
        return this.on("session.updated", handler);
    }
    /** Delivers an event frame to its handlers; false when nothing handled it. */
    dispatch(frame) {
        if (frame.success !== undefined)
            return false;
        const list = this.handlers.get(frame.type);
        if (list === undefined || list.length === 0)
            return false;
        for (const handler of [...list])
            handler(frame.payload, frame);
        return true;
    }
}
