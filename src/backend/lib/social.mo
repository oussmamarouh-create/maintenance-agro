import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import SocialTypes "../types/social";
import NotifTypes "../types/notifications";

module {
  // ── Posts ──────────────────────────────────────────────────────────────────

  public func createPost(
    posts : List.List<SocialTypes.Post>,
    nextId : [var Nat],
    workerId : Common.EntityId,
    workerName : Text,
    workerPhotoUrl : ?Text,
    req : SocialTypes.CreatePostRequest,
  ) : SocialTypes.Post {
    let post : SocialTypes.Post = {
      id = nextId[0];
      authorId = workerId;
      authorName = workerName;
      authorPhotoUrl = workerPhotoUrl;
      content = req.content;
      imageUrl = req.imageUrl;
      likesCount = 0;
      commentsCount = 0;
      createdAt = Time.now();
    };
    nextId[0] += 1;
    posts.add(post);
    post;
  };

  public func listFeedPosts(
    posts : List.List<SocialTypes.Post>,
  ) : [SocialTypes.Post] {
    posts.toArray().reverse();
  };

  public func getPost(
    posts : List.List<SocialTypes.Post>,
    id : Common.EntityId,
  ) : ?SocialTypes.Post {
    posts.find(func(p) { p.id == id });
  };

  public func deletePost(
    posts : List.List<SocialTypes.Post>,
    id : Common.EntityId,
    callerId : Common.EntityId,
  ) : Bool {
    let sizeBefore = posts.size();
    let filtered = posts.filter(func(p) { not (p.id == id and p.authorId == callerId) });
    if (filtered.size() < sizeBefore) {
      posts.clear();
      posts.append(filtered);
      true;
    } else { false };
  };

  // ── Likes ──────────────────────────────────────────────────────────────────

  func likeKey(postId : Common.EntityId, workerId : Common.EntityId) : Text {
    postId.toText() # "#" # workerId.toText();
  };

  public func toggleLike(
    likes : List.List<SocialTypes.Like>,
    posts : List.List<SocialTypes.Post>,
    postId : Common.EntityId,
    workerId : Common.EntityId,
  ) : Bool {
    let key = likeKey(postId, workerId);
    let existing = likes.any(func(l) { likeKey(l.postId, l.workerId) == key });
    if (existing) {
      // Unlike: remove the like and decrement post count
      let filtered = likes.filter(func(l) { likeKey(l.postId, l.workerId) != key });
      likes.clear();
      likes.append(filtered);
      posts.mapInPlace(func(p) {
        if (p.id == postId and p.likesCount > 0) {
          { p with likesCount = p.likesCount - 1 };
        } else { p };
      });
      false;
    } else {
      // Like: add and increment post count
      let like : SocialTypes.Like = { postId; workerId; createdAt = Time.now() };
      likes.add(like);
      posts.mapInPlace(func(p) {
        if (p.id == postId) { { p with likesCount = p.likesCount + 1 } } else { p };
      });
      true;
    };
  };

  public func hasLikedPost(
    likes : List.List<SocialTypes.Like>,
    postId : Common.EntityId,
    workerId : Common.EntityId,
  ) : Bool {
    let key = likeKey(postId, workerId);
    likes.any(func(l) { likeKey(l.postId, l.workerId) == key });
  };

  public func getPostLikesCount(
    posts : List.List<SocialTypes.Post>,
    postId : Common.EntityId,
  ) : Nat {
    switch (posts.find(func(p) { p.id == postId })) {
      case (?p) p.likesCount;
      case null 0;
    };
  };

  // ── Comments ───────────────────────────────────────────────────────────────

  public func createComment(
    comments : List.List<SocialTypes.Comment>,
    nextId : [var Nat],
    posts : List.List<SocialTypes.Post>,
    workerId : Common.EntityId,
    workerName : Text,
    workerPhotoUrl : ?Text,
    req : SocialTypes.CreateCommentRequest,
  ) : ?SocialTypes.Comment {
    switch (posts.find(func(p) { p.id == req.postId })) {
      case null { null };
      case (?_) {
        let comment : SocialTypes.Comment = {
          id = nextId[0];
          postId = req.postId;
          authorId = workerId;
          authorName = workerName;
          authorPhotoUrl = workerPhotoUrl;
          content = req.content;
          createdAt = Time.now();
        };
        nextId[0] += 1;
        comments.add(comment);
        posts.mapInPlace(func(p) {
          if (p.id == req.postId) { { p with commentsCount = p.commentsCount + 1 } } else { p };
        });
        ?comment;
      };
    };
  };

  public func listComments(
    comments : List.List<SocialTypes.Comment>,
    postId : Common.EntityId,
  ) : [SocialTypes.Comment] {
    comments.filter(func(c) { c.postId == postId }).toArray();
  };

  public func deleteComment(
    comments : List.List<SocialTypes.Comment>,
    posts : List.List<SocialTypes.Post>,
    id : Common.EntityId,
    callerId : Common.EntityId,
  ) : Bool {
    switch (comments.find(func(c) { c.id == id and c.authorId == callerId })) {
      case null { false };
      case (?c) {
        let postId = c.postId;
        let filtered = comments.filter(func(cm) { not (cm.id == id and cm.authorId == callerId) });
        comments.clear();
        comments.append(filtered);
        posts.mapInPlace(func(p) {
          if (p.id == postId and p.commentsCount > 0) {
            { p with commentsCount = p.commentsCount - 1 };
          } else { p };
        });
        true;
      };
    };
  };

  // ── Follows ────────────────────────────────────────────────────────────────

  func followKey(followerId : Common.EntityId, followedId : Common.EntityId) : Text {
    followerId.toText() # "#" # followedId.toText();
  };

  public func followWorker(
    follows : List.List<SocialTypes.Follow>,
    followerId : Common.EntityId,
    followedId : Common.EntityId,
  ) : Bool {
    if (followerId == followedId) { return false };
    let key = followKey(followerId, followedId);
    if (follows.any(func(f) { followKey(f.followerId, f.followedId) == key })) {
      return false;
    };
    follows.add({ followerId; followedId; createdAt = Time.now() });
    true;
  };

  public func unfollowWorker(
    follows : List.List<SocialTypes.Follow>,
    followerId : Common.EntityId,
    followedId : Common.EntityId,
  ) : Bool {
    let key = followKey(followerId, followedId);
    let sizeBefore = follows.size();
    let filtered = follows.filter(func(f) { followKey(f.followerId, f.followedId) != key });
    if (filtered.size() < sizeBefore) {
      follows.clear();
      follows.append(filtered);
      true;
    } else { false };
  };

  public func isFollowing(
    follows : List.List<SocialTypes.Follow>,
    followerId : Common.EntityId,
    followedId : Common.EntityId,
  ) : Bool {
    let key = followKey(followerId, followedId);
    follows.any(func(f) { followKey(f.followerId, f.followedId) == key });
  };

  public func getFollowersCount(
    follows : List.List<SocialTypes.Follow>,
    workerId : Common.EntityId,
  ) : Nat {
    follows.filter(func(f) { f.followedId == workerId }).size();
  };

  public func getFollowingCount(
    follows : List.List<SocialTypes.Follow>,
    workerId : Common.EntityId,
  ) : Nat {
    follows.filter(func(f) { f.followerId == workerId }).size();
  };

  public func listFollowers(
    follows : List.List<SocialTypes.Follow>,
    workerId : Common.EntityId,
  ) : [Common.EntityId] {
    follows.filter(func(f) { f.followedId == workerId })
      .map<SocialTypes.Follow, Common.EntityId>(func(f) { f.followerId })
      .toArray();
  };

  public func listFollowing(
    follows : List.List<SocialTypes.Follow>,
    workerId : Common.EntityId,
  ) : [Common.EntityId] {
    follows.filter(func(f) { f.followerId == workerId })
      .map<SocialTypes.Follow, Common.EntityId>(func(f) { f.followedId })
      .toArray();
  };

  // ── Activity notifications helper ──────────────────────────────────────────

  public func buildSocialNotification(
    nextId : [var Nat],
    _recipientId : Common.EntityId,
    notifType : NotifTypes.NotificationType,
    title : Text,
    message : Text,
  ) : NotifTypes.Notification {
    let id = nextId[0];
    nextId[0] += 1;
    {
      id;
      recipientId = ?_recipientId;
      notifType;
      title;
      message;
      timestamp = Time.now();
      isRead = false;
    };
  };
};
