import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import SocialTypes "../types/social";
import UserTypes "../types/users";

module {
  public func sendMessage(
    messages : List.List<SocialTypes.Message>,
    nextId : [var Nat],
    senderId : Common.EntityId,
    req : SocialTypes.SendMessageRequest,
  ) : SocialTypes.Message {
    let msg : SocialTypes.Message = {
      id = nextId[0];
      senderId;
      recipientId = req.recipientId;
      content = req.content;
      isRead = false;
      createdAt = Time.now();
    };
    nextId[0] += 1;
    messages.add(msg);
    msg;
  };

  public func listConversations(
    messages : List.List<SocialTypes.Message>,
    workerId : Common.EntityId,
    workers : List.List<UserTypes.Worker>,
  ) : [SocialTypes.Conversation] {
    // Collect unique other-party IDs for this worker
    let otherIds = List.empty<Common.EntityId>();
    for (msg in messages.values()) {
      let isRelevant = msg.senderId == workerId or msg.recipientId == workerId;
      if (isRelevant) {
        let otherId : Common.EntityId = if (msg.senderId == workerId) {
          msg.recipientId;
        } else {
          msg.senderId;
        };
        if (not otherIds.any(func(id) { id == otherId })) {
          otherIds.add(otherId);
        };
      };
    };

    otherIds.map<Common.EntityId, SocialTypes.Conversation>(func(otherId) {
      let conv = messages.filter(func(m) {
        (m.senderId == workerId and m.recipientId == otherId) or
        (m.senderId == otherId and m.recipientId == workerId)
      });
      let lastMsg = switch (conv.last()) {
        case (?m) { ?m.content };
        case null { null };
      };
      let lastAt = switch (conv.last()) {
        case (?m) { m.createdAt };
        case null { (0 : Int) };
      };
      let unread = conv.filter(func(m) {
        m.recipientId == workerId and not m.isRead
      }).size();

      // Look up the other worker info by list index (EntityId = index)
      let (workerName, workerPhotoUrl) = if (otherId < workers.size()) {
        let w = workers.at(otherId);
        (w.name, w.photoUrl);
      } else { ("Utilisateur #" # otherId.toText(), null) };

      {
        workerId = otherId;
        workerName;
        workerPhotoUrl;
        lastMessage = lastMsg;
        lastMessageAt = lastAt;
        unreadCount = unread;
      };
    }).toArray();
  };

  public func listMessages(
    messages : List.List<SocialTypes.Message>,
    workerId : Common.EntityId,
    otherWorkerId : Common.EntityId,
  ) : [SocialTypes.Message] {
    messages.filter(func(m) {
      (m.senderId == workerId and m.recipientId == otherWorkerId) or
      (m.senderId == otherWorkerId and m.recipientId == workerId)
    }).toArray();
  };

  public func markMessagesRead(
    messages : List.List<SocialTypes.Message>,
    workerId : Common.EntityId,
    otherWorkerId : Common.EntityId,
  ) : Bool {
    var marked = false;
    messages.mapInPlace(func(m) {
      if (m.recipientId == workerId and m.senderId == otherWorkerId and not m.isRead) {
        marked := true;
        { m with isRead = true };
      } else { m };
    });
    marked;
  };

  public func buildNewMessageNotification(
    _nextId : [var Nat],
    _recipientId : Common.EntityId,
    senderName : Text,
  ) : { title : Text; message : Text } {
    {
      title = "Nouveau message";
      message = senderName # " vous a envoyé un message";
    };
  };
};
