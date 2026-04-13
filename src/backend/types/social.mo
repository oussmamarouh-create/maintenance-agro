import Common "common";

module {
  // ── Posts ──────────────────────────────────────────────────────────────────

  public type Post = {
    id : Common.EntityId;
    authorId : Common.EntityId;
    authorName : Text;
    authorPhotoUrl : ?Text;
    content : Text;
    imageUrl : ?Text;
    likesCount : Nat;
    commentsCount : Nat;
    createdAt : Common.Timestamp;
  };

  public type CreatePostRequest = {
    content : Text;
    imageUrl : ?Text;
  };

  // ── Likes ──────────────────────────────────────────────────────────────────

  public type Like = {
    postId : Common.EntityId;
    workerId : Common.EntityId;
    createdAt : Common.Timestamp;
  };

  // ── Comments ───────────────────────────────────────────────────────────────

  public type Comment = {
    id : Common.EntityId;
    postId : Common.EntityId;
    authorId : Common.EntityId;
    authorName : Text;
    authorPhotoUrl : ?Text;
    content : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateCommentRequest = {
    postId : Common.EntityId;
    content : Text;
  };

  // ── Follows ────────────────────────────────────────────────────────────────

  public type Follow = {
    followerId : Common.EntityId;
    followedId : Common.EntityId;
    createdAt : Common.Timestamp;
  };

  // ── Direct Messages ────────────────────────────────────────────────────────

  public type Message = {
    id : Common.EntityId;
    senderId : Common.EntityId;
    recipientId : Common.EntityId;
    content : Text;
    isRead : Bool;
    createdAt : Common.Timestamp;
  };

  public type Conversation = {
    workerId : Common.EntityId;
    workerName : Text;
    workerPhotoUrl : ?Text;
    lastMessage : ?Text;
    lastMessageAt : Common.Timestamp;
    unreadCount : Nat;
  };

  public type SendMessageRequest = {
    recipientId : Common.EntityId;
    content : Text;
  };
};
