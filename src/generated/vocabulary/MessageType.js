// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export const MESSAGE_TYPE = {
    Ping: "ping",
    Pong: "pong",
    Auth: "auth",
    AuthSuccess: "auth.success",
    AuthFailure: "auth.failure",
    AuthExpired: "auth.expired",
    AuthExpiredDropped: "auth.expired.dropped",
    ChatSend: "chat.send",
    ChatEdit: "chat.edit",
    ChatChannelActive: "chat.channel.active",
    ChatTyping: "chat.typing",
    ChatMessage: "chat.message",
    ChatMessageUpdated: "chat.message.updated",
    ChatMessageDeleted: "chat.message.deleted",
    ChatMessageModerated: "chat.message.moderated",
    ChatMessageReaction: "chat.message.reaction",
    ChatDmNew: "chat.dm.new",
    ChatDmLeft: "chat.dm.left",
    ChatCommunityUpdated: "chat.community.updated",
    ChatCommunityDeleted: "chat.community.deleted",
    ChatCommunityMemberJoined: "chat.community.member.joined",
    ChatCommunityMemberLeft: "chat.community.member.left",
    ChatChannel: "chat.channel",
    ChatChannelUpdated: "chat.channel.updated",
    ChatChannelDeleted: "chat.channel.deleted",
    ChatChannelRemoved: "chat.channel.removed",
    NotificationsUpdate: "notifications.update",
    NotificationsRead: "notifications.read",
    NotificationsGet: "notifications.get",
    NotificationsList: "notifications.list",
    NotificationsListUnread: "notifications.list.unread",
    NotificationsNew: "notifications.new",
    NotificationsDelete: "notifications.delete",
    PresenceUpdated: "presence.updated",
    FriendsRequestNew: "friends.request.new",
    FriendsRequestAccepted: "friends.request.accepted",
    FriendsRemoved: "friends.removed",
    AccountIdentityLinked: "account.identity.linked",
    AccountIdentityLinkFailed: "account.identity.link.failed",
    AgegateUpdated: "agegate.updated",
    EntitlementsUpdated: "entitlements.updated",
    Motd: "motd",
    SessionResume: "session.resume",
    SessionPeerConnected: "session.peer.connected",
    SessionMemberJoined: "session.member.joined",
    SessionMemberLeft: "session.member.left",
    SessionUpdated: "session.updated",
    SessionClosed: "session.closed",
    SessionChatDeclared: "session.chat.declared",
    P2pSignal: "p2p.signal",
    P2pSignalReceived: "p2p.signal.received",
    P2pSignalAck: "p2p.signal.ack",
    P2pIceServers: "p2p.ice.servers",
};
const REGISTERED = new Set(Object.values(MESSAGE_TYPE));
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export function isRecognisedMessageType(value) {
    return REGISTERED.has(value);
}
