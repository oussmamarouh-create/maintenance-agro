import List "mo:core/List";
import Common "../types/common";
import SocialTypes "../types/social";
import NotifTypes "../types/notifications";
import UserTypes "../types/users";
import MessagesLib "../lib/messages";
import SocialLib "../lib/social";

mixin (
  messages : List.List<SocialTypes.Message>,
  nextMessageId : [var Nat],
  workers : List.List<UserTypes.Worker>,
  notifications : List.List<NotifTypes.Notification>,
  nextNotificationId : [var Nat],
) {
  func getMsgCallerId(caller : Principal) : ?Common.EntityId {
    workers.findIndex(func(w) { w.id == caller });
  };

  public shared ({ caller }) func sendMessage(req : SocialTypes.SendMessageRequest) : async ?SocialTypes.Message {
    switch (getMsgCallerId(caller)) {
      case null { null };
      case (?callerId) {
        let msg = MessagesLib.sendMessage(messages, nextMessageId, callerId, req);
        // Notify recipient
        let senderName = if (callerId < workers.size()) workers.at(callerId).name else { return ?msg };
        let notif = SocialLib.buildSocialNotification(
          nextNotificationId,
          req.recipientId,
          #newMessage,
          "Nouveau message",
          senderName # " vous a envoyé un message",
        );
        notifications.add(notif);
        ?msg;
      };
    };
  };

  public shared ({ caller }) func listConversations() : async [SocialTypes.Conversation] {
    switch (getMsgCallerId(caller)) {
      case null { [] };
      case (?callerId) { MessagesLib.listConversations(messages, callerId, workers) };
    };
  };

  public shared ({ caller }) func listMessages(otherWorkerId : Common.EntityId) : async [SocialTypes.Message] {
    switch (getMsgCallerId(caller)) {
      case null { [] };
      case (?callerId) { MessagesLib.listMessages(messages, callerId, otherWorkerId) };
    };
  };

  public shared ({ caller }) func markMessagesRead(otherWorkerId : Common.EntityId) : async Bool {
    switch (getMsgCallerId(caller)) {
      case null { false };
      case (?callerId) { MessagesLib.markMessagesRead(messages, callerId, otherWorkerId) };
    };
  };
};
