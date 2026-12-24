// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export type MessageType = "ping" | "pong" | "auth" | "auth.success" | "auth.failure" | "auth.expired" | "auth.expired.dropped" | "chat.send" | "chat.edit" | "chat.channel.active" | "chat.typing" | "chat.message" | "chat.message.updated" | "chat.message.deleted" | "chat.message.moderated" | "chat.message.reaction" | "chat.dm.new" | "chat.dm.left" | "chat.community.updated" | "chat.community.deleted" | "chat.community.member.joined" | "chat.community.member.left" | "chat.channel" | "chat.channel.updated" | "chat.channel.deleted" | "chat.channel.removed" | "notifications.update" | "notifications.read" | "notifications.get" | "notifications.list" | "notifications.list.unread" | "notifications.new" | "notifications.delete" | "presence.updated" | "friends.request.new" | "friends.request.accepted" | "friends.removed" | "account.identity.linked" | "account.identity.link.failed" | "agegate.updated" | "entitlements.updated" | "motd" | "session.resume" | "session.peer.connected" | "session.member.joined" | "session.member.left" | "session.updated" | "session.closed" | "session.chat.declared" | "p2p.signal" | "p2p.signal.received" | "p2p.signal.ack" | "p2p.ice.servers" | (string & {});
export declare const MESSAGE_TYPE: {
    readonly Ping: "ping";
    readonly Pong: "pong";
    readonly Auth: "auth";
    readonly AuthSuccess: "auth.success";
    readonly AuthFailure: "auth.failure";
    readonly AuthExpired: "auth.expired";
    readonly AuthExpiredDropped: "auth.expired.dropped";
    readonly ChatSend: "chat.send";
    readonly ChatEdit: "chat.edit";
    readonly ChatChannelActive: "chat.channel.active";
    readonly ChatTyping: "chat.typing";
    readonly ChatMessage: "chat.message";
    readonly ChatMessageUpdated: "chat.message.updated";
    readonly ChatMessageDeleted: "chat.message.deleted";
    readonly ChatMessageModerated: "chat.message.moderated";
    readonly ChatMessageReaction: "chat.message.reaction";
    readonly ChatDmNew: "chat.dm.new";
    readonly ChatDmLeft: "chat.dm.left";
    readonly ChatCommunityUpdated: "chat.community.updated";
    readonly ChatCommunityDeleted: "chat.community.deleted";
    readonly ChatCommunityMemberJoined: "chat.community.member.joined";
    readonly ChatCommunityMemberLeft: "chat.community.member.left";
    readonly ChatChannel: "chat.channel";
    readonly ChatChannelUpdated: "chat.channel.updated";
    readonly ChatChannelDeleted: "chat.channel.deleted";
    readonly ChatChannelRemoved: "chat.channel.removed";
    readonly NotificationsUpdate: "notifications.update";
    readonly NotificationsRead: "notifications.read";
    readonly NotificationsGet: "notifications.get";
    readonly NotificationsList: "notifications.list";
    readonly NotificationsListUnread: "notifications.list.unread";
    readonly NotificationsNew: "notifications.new";
    readonly NotificationsDelete: "notifications.delete";
    readonly PresenceUpdated: "presence.updated";
    readonly FriendsRequestNew: "friends.request.new";
    readonly FriendsRequestAccepted: "friends.request.accepted";
    readonly FriendsRemoved: "friends.removed";
    readonly AccountIdentityLinked: "account.identity.linked";
    readonly AccountIdentityLinkFailed: "account.identity.link.failed";
    readonly AgegateUpdated: "agegate.updated";
    readonly EntitlementsUpdated: "entitlements.updated";
    readonly Motd: "motd";
    readonly SessionResume: "session.resume";
    readonly SessionPeerConnected: "session.peer.connected";
    readonly SessionMemberJoined: "session.member.joined";
    readonly SessionMemberLeft: "session.member.left";
    readonly SessionUpdated: "session.updated";
    readonly SessionClosed: "session.closed";
    readonly SessionChatDeclared: "session.chat.declared";
    readonly P2pSignal: "p2p.signal";
    readonly P2pSignalReceived: "p2p.signal.received";
    readonly P2pSignalAck: "p2p.signal.ack";
    readonly P2pIceServers: "p2p.ice.servers";
};
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export declare function isRecognisedMessageType(value: string): boolean;
