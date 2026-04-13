import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useFollowWorker,
  useGetFollowersCount,
  useGetFollowingCount,
  useIsFollowing,
  useListAllWorkers,
  useListFeedPosts,
  useUnfollowWorker,
} from "@/hooks/useApi";
import type { Post, Worker } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Image as ImageIcon,
  MessageSquare,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";

function relativeTime(ts: bigint): string {
  const msAgo = Date.now() - Number(ts / 1_000_000n);
  const d = Math.floor(msAgo / 86400000);
  if (d === 0) return "aujourd'hui";
  if (d === 1) return "hier";
  return `il y a ${d} jours`;
}

function initialsName(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ---- Post thumbnail ----
function PostThumb({ post, onClick }: { post: Post; onClick: () => void }) {
  const img = post.imageUrl;
  return (
    <button
      type="button"
      onClick={onClick}
      className="aspect-square bg-muted/40 border border-border rounded-lg overflow-hidden hover:opacity-80 transition-smooth group relative"
      data-ocid={`post-thumb-${post.id}`}
    >
      {img ? (
        <img
          src={img}
          alt="Post"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-2">
          <ImageIcon className="h-5 w-5 text-muted-foreground mb-1" />
          <p className="text-[11px] text-muted-foreground text-center line-clamp-3 leading-snug">
            {post.content}
          </p>
        </div>
      )}
    </button>
  );
}

// ---- Post Modal ----
function PostModal({ post, onClose }: { post: Post; onClose: () => void }) {
  const img = post.imageUrl;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      tabIndex={-1}
      role="presentation"
    >
      <dialog
        open
        className="bg-card border border-border rounded-2xl max-w-md w-full overflow-hidden shadow-2xl p-0 m-0"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {img && (
          <img
            src={img}
            alt="Publication"
            className="w-full max-h-72 object-cover"
          />
        )}
        <div className="p-4">
          <p className="text-sm text-foreground/90 whitespace-pre-wrap break-words leading-relaxed">
            {post.content}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            {relativeTime(post.createdAt)}
          </p>
        </div>
        <div className="px-4 pb-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="w-full"
          >
            Fermer
          </Button>
        </div>
      </dialog>
    </div>
  );
}

// ---- Stat Item ----
function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="font-bold text-lg text-foreground">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export default function WorkerProfile() {
  const { workerId } = useParams({ strict: false }) as { workerId?: string };
  const navigate = useNavigate();
  const [expandedPost, setExpandedPost] = useState<Post | null>(null);

  const { data: workers = [], isLoading: loadingWorkers } = useListAllWorkers();
  const { data: posts = [], isLoading: loadingPosts } = useListFeedPosts();

  // Worker.id is Principal — find by matching principal text
  const workerIndex = (workers as Worker[]).findIndex((w) => {
    try {
      return w.id.toText() === workerId;
    } catch {
      return false;
    }
  });
  const worker: Worker | null =
    workerIndex >= 0 ? (workers as Worker[])[workerIndex] : null;
  // EntityId for social operations = list index (stable for append-only lists)
  const workerEntityId: bigint = workerIndex >= 0 ? BigInt(workerIndex) : 0n;

  const { data: isFollowing = false } = useIsFollowing(workerEntityId);
  const { data: followersCount = 0n } = useGetFollowersCount(workerEntityId);
  const { data: followingCount = 0n } = useGetFollowingCount(workerEntityId);
  const followMutation = useFollowWorker();
  const unfollowMutation = useUnfollowWorker();

  // Filter posts by authorId matching the worker's entity id
  const workerPosts = worker
    ? (posts as Post[]).filter((p) => p.authorId === workerEntityId)
    : [];

  const handleFollowToggle = async () => {
    if (!worker) return;
    if (isFollowing) {
      await unfollowMutation.mutateAsync(workerEntityId);
    } else {
      await followMutation.mutateAsync(workerEntityId);
    }
  };

  if (loadingWorkers) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-24 w-24 rounded-full" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-28" />
        </div>
        <div className="flex justify-center gap-10">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-10 w-16" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 text-center">
        <p className="text-5xl">👤</p>
        <p className="text-foreground/70 font-medium">
          Travailleur introuvable
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => navigate({ to: "/travailleurs" })}
        >
          Voir les travailleurs
        </Button>
      </div>
    );
  }

  const photoUrl = worker.photoUrl;
  const jobTitle = worker.jobTitle;
  const department = worker.department;
  const bio = worker.bio;

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      {/* Profile header */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-4">
        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <Avatar className="h-24 w-24 ring-4 ring-primary/30 mb-3">
            {photoUrl && <AvatarImage src={photoUrl} />}
            <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
              {initialsName(worker.name)}
            </AvatarFallback>
          </Avatar>

          {/* Name + labels */}
          <h1 className="font-display font-bold text-xl text-foreground">
            {worker.name}
          </h1>
          {jobTitle && (
            <p className="text-sm text-muted-foreground mt-1">{jobTitle}</p>
          )}
          {department && (
            <Badge
              variant="outline"
              className="mt-1.5 text-xs border-primary/30 text-primary"
            >
              {department}
            </Badge>
          )}
          {bio && (
            <p className="text-sm text-foreground/70 mt-3 max-w-xs leading-relaxed">
              {bio}
            </p>
          )}

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 mt-5 w-full border-t border-border pt-5">
            <Stat label="Publications" value={workerPosts.length} />
            <Stat label="Abonnés" value={Number(followersCount)} />
            <Stat label="Abonnements" value={Number(followingCount)} />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mt-5 w-full">
            <Button
              type="button"
              onClick={handleFollowToggle}
              disabled={followMutation.isPending || unfollowMutation.isPending}
              variant={isFollowing ? "outline" : "default"}
              className={`flex-1 ${
                isFollowing
                  ? "border-border hover:border-destructive hover:text-destructive hover:bg-destructive/10"
                  : "bg-primary hover:bg-primary/90 text-primary-foreground"
              }`}
              data-ocid="follow-btn"
            >
              {isFollowing ? (
                <>
                  <UserMinus className="h-4 w-4 mr-2" />
                  Ne plus suivre
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Suivre
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/messages" })}
              className="flex-1 border-primary/30 text-primary hover:bg-primary/10"
              data-ocid="message-worker-btn"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Message
            </Button>
          </div>
        </div>
      </div>

      {/* Posts grid */}
      <div className="mb-2">
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-semibold text-sm text-foreground">
            Publications
          </h2>
        </div>

        {loadingPosts && (
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="aspect-square rounded-lg" />
            ))}
          </div>
        )}

        {!loadingPosts && workerPosts.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-14 text-center bg-card border border-border rounded-xl"
            data-ocid="profile-posts-empty"
          >
            <div className="text-4xl mb-3">📷</div>
            <p className="text-foreground/70 font-medium text-sm">
              Aucune publication
            </p>
          </div>
        )}

        {!loadingPosts && workerPosts.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {workerPosts.map((post) => (
              <PostThumb
                key={post.id.toString()}
                post={post}
                onClick={() => setExpandedPost(post)}
              />
            ))}
          </div>
        )}
      </div>

      {expandedPost && (
        <PostModal post={expandedPost} onClose={() => setExpandedPost(null)} />
      )}
    </div>
  );
}
