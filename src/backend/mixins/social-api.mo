import List "mo:core/List";
import Common "../types/common";
import SocialTypes "../types/social";
import NotifTypes "../types/notifications";
import UserTypes "../types/users";
import SocialLib "../lib/social";

mixin (
  posts : List.List<SocialTypes.Post>,
  nextPostId : [var Nat],
  likes : List.List<SocialTypes.Like>,
  comments : List.List<SocialTypes.Comment>,
  nextCommentId : [var Nat],
  follows : List.List<SocialTypes.Follow>,
  workers : List.List<UserTypes.Worker>,
  notifications : List.List<NotifTypes.Notification>,
  nextNotificationId : [var Nat],
) {
  func getCallerId(caller : Principal) : ?Common.EntityId {
    workers.findIndex(func(w) { w.id == caller });
  };

  // ── Posts ──────────────────────────────────────────────────────────────────

  public shared ({ caller }) func createPost(req : SocialTypes.CreatePostRequest) : async ?SocialTypes.Post {
    switch (getCallerId(caller)) {
      case null { null };
      case (?callerId) {
        let worker = if (callerId < workers.size()) workers.at(callerId) else { return null };
        switch (worker.status) {
          case (#approved) {};
          case (_) { return null };
        };
        ?SocialLib.createPost(posts, nextPostId, callerId, worker.name, worker.photoUrl, req);
      };
    };
  };

  public query func listFeedPosts() : async [SocialTypes.Post] {
    SocialLib.listFeedPosts(posts);
  };

  public query func getPost(id : Common.EntityId) : async ?SocialTypes.Post {
    SocialLib.getPost(posts, id);
  };

  public shared ({ caller }) func deletePost(id : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) { SocialLib.deletePost(posts, id, callerId) };
    };
  };

  // ── Likes ──────────────────────────────────────────────────────────────────

  public shared ({ caller }) func likePost(postId : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) {
        let liked = SocialLib.toggleLike(likes, posts, postId, callerId);
        if (liked) {
          // Notify post author if different from liker
          switch (SocialLib.getPost(posts, postId)) {
            case (?p) {
              if (p.authorId != callerId) {
                if (p.authorId < workers.size()) {
                  let notif = SocialLib.buildSocialNotification(
                    nextNotificationId,
                    p.authorId,
                    #socialLike,
                    "Nouveau j'aime",
                    (if (callerId < workers.size()) workers.at(callerId).name else "Quelqu'un") # " a aimé votre publication",
                  );
                  notifications.add(notif);
                };
              };
            };
            case null {};
          };
        };
        liked;
      };
    };
  };

  public shared ({ caller }) func hasLikedPost(postId : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) { SocialLib.hasLikedPost(likes, postId, callerId) };
    };
  };

  public query func getPostLikesCount(postId : Common.EntityId) : async Nat {
    SocialLib.getPostLikesCount(posts, postId);
  };

  // ── Comments ───────────────────────────────────────────────────────────────

  public shared ({ caller }) func createComment(req : SocialTypes.CreateCommentRequest) : async ?SocialTypes.Comment {
    switch (getCallerId(caller)) {
      case null { null };
      case (?callerId) {
        let worker = if (callerId < workers.size()) workers.at(callerId) else { return null };
        switch (worker.status) {
          case (#approved) {};
          case (_) { return null };
        };
        let result = SocialLib.createComment(comments, nextCommentId, posts, callerId, worker.name, worker.photoUrl, req);
        switch (result) {
          case null { null };
          case (?c) {
            // Notify post author
            switch (SocialLib.getPost(posts, req.postId)) {
              case (?p) {
                if (p.authorId != callerId) {
                  let notif = SocialLib.buildSocialNotification(
                    nextNotificationId,
                    p.authorId,
                    #socialComment,
                    "Nouveau commentaire",
                    worker.name # " a commenté votre publication",
                  );
                  notifications.add(notif);
                };
              };
              case null {};
            };
            ?c;
          };
        };
      };
    };
  };

  public query func listComments(postId : Common.EntityId) : async [SocialTypes.Comment] {
    SocialLib.listComments(comments, postId);
  };

  public shared ({ caller }) func deleteComment(id : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) { SocialLib.deleteComment(comments, posts, id, callerId) };
    };
  };

  // ── Follows ────────────────────────────────────────────────────────────────

  public shared ({ caller }) func followWorker(targetId : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) {
        let followed = SocialLib.followWorker(follows, callerId, targetId);
        if (followed) {
          let followerName = if (callerId < workers.size()) workers.at(callerId).name else { return followed };
          let notif = SocialLib.buildSocialNotification(
            nextNotificationId,
            targetId,
            #socialFollow,
            "Nouvel abonné",
            followerName # " a commencé à vous suivre",
          );
          notifications.add(notif);
        };
        followed;
      };
    };
  };

  public shared ({ caller }) func unfollowWorker(targetId : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) { SocialLib.unfollowWorker(follows, callerId, targetId) };
    };
  };

  public shared ({ caller }) func isFollowing(targetId : Common.EntityId) : async Bool {
    switch (getCallerId(caller)) {
      case null { false };
      case (?callerId) { SocialLib.isFollowing(follows, callerId, targetId) };
    };
  };

  public query func getFollowersCount(workerId : Common.EntityId) : async Nat {
    SocialLib.getFollowersCount(follows, workerId);
  };

  public query func getFollowingCount(workerId : Common.EntityId) : async Nat {
    SocialLib.getFollowingCount(follows, workerId);
  };

  public query func listFollowers(workerId : Common.EntityId) : async [Common.EntityId] {
    SocialLib.listFollowers(follows, workerId);
  };

  public query func listFollowing(workerId : Common.EntityId) : async [Common.EntityId] {
    SocialLib.listFollowing(follows, workerId);
  };
};
