import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateComment,
  useDeletePost,
  useGetMyWorkerProfile,
  useLikePost,
  useListComments,
  useListFeedPosts,
} from "@/hooks/useApi";
import type { Comment, CreateCommentRequest, Post } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { Heart, MessageCircle, Send, Trash2 } from "lucide-react";
import { useState } from "react";

function relativeTime(ts: bigint): string {
  const msAgo = Date.now() - Number(ts / 1_000_000n);
  const s = Math.floor(msAgo / 1000);
  if (s < 60) return "À l'instant";
  const m = Math.floor(s / 60);
  if (m < 60) return `Il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `Il y a ${h}h`;
  const d = Math.floor(h / 24);
  if (d === 1) return "Hier";
  return `Il y a ${d} jours`;
}

function initials(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length >= 2)
    return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
  return (parts[0]?.[0] ?? "?").toUpperCase();
}

function CommentSection({ postId }: { postId: bigint }) {
  const [text, setText] = useState("");
  const { data: comments = [], isLoading } = useListComments(postId);
  const createComment = useCreateComment();

  const handleSend = async () => {
    if (!text.trim()) return;
    const req: CreateCommentRequest = { postId, content: text.trim() };
    await createComment.mutateAsync(req);
    setText("");
  };

  return (
    <div className="mt-3 pt-3 border-t border-border space-y-2">
      {isLoading && <Skeleton className="h-8 w-full" />}
      {(comments as Comment[]).map((c) => (
        <div key={c.id.toString()} className="flex gap-2 text-sm">
          <Avatar className="h-6 w-6 shrink-0 mt-0.5">
            {c.authorPhotoUrl && <AvatarImage src={c.authorPhotoUrl} />}
            <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
              {initials(c.authorName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <span className="font-medium text-foreground/80 mr-1">
              {c.authorName}
            </span>
            <span className="text-foreground/70">{c.content}</span>
            <span className="text-muted-foreground text-xs ml-2">
              {relativeTime(c.createdAt)}
            </span>
          </div>
        </div>
      ))}
      <div className="flex gap-2 mt-2">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Écrire un commentaire…"
          className="bg-background border-border resize-none text-sm min-h-[40px] py-2"
          rows={1}
          data-ocid="comment-textarea"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={handleSend}
          disabled={!text.trim() || createComment.isPending}
          className="text-primary hover:text-primary hover:bg-primary/10 px-2"
          data-ocid="comment-send-btn"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function PostCard({ post, myName }: { post: Post; myName: string | null }) {
  const [showComments, setShowComments] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(Number(post.likesCount));
  const likePost = useLikePost();
  const deletePost = useDeletePost();
  const qc = useQueryClient();

  const handleLike = async () => {
    const prev = liked;
    const prevCount = likesCount;
    setLiked(!prev);
    setLikesCount(prev ? prevCount - 1 : prevCount + 1);
    try {
      await likePost.mutateAsync(post.id);
    } catch {
      setLiked(prev);
      setLikesCount(prevCount);
    } finally {
      qc.invalidateQueries({ queryKey: ["feedPosts"] });
    }
  };

  const handleDelete = async () => {
    if (!confirm("Supprimer cette publication ?")) return;
    await deletePost.mutateAsync(post.id);
  };

  const isOwn = myName !== null && post.authorName === myName;

  return (
    <article className="bg-card border border-border rounded-xl overflow-hidden mb-3">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              {post.authorPhotoUrl && <AvatarImage src={post.authorPhotoUrl} />}
              <AvatarFallback className="bg-primary/20 text-primary text-xs font-semibold">
                {initials(post.authorName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sm text-foreground leading-tight">
                {post.authorName}
              </p>
              <p className="text-xs text-muted-foreground">
                {relativeTime(post.createdAt)}
              </p>
            </div>
          </div>
          {isOwn && (
            <button
              type="button"
              onClick={handleDelete}
              className="text-muted-foreground hover:text-destructive transition-colors-fast p-1.5 rounded-lg hover:bg-destructive/10"
              aria-label="Supprimer"
              data-ocid="post-delete-btn"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="text-sm text-foreground/90 whitespace-pre-wrap break-words leading-relaxed">
          {post.content}
        </p>
      </div>

      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt="Publication"
          className="w-full max-h-80 object-cover"
          loading="lazy"
        />
      )}

      <div className="px-4 py-2.5 flex items-center gap-1">
        <button
          type="button"
          onClick={handleLike}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors-fast ${
            liked
              ? "text-rose-400 bg-rose-400/10"
              : "text-muted-foreground hover:text-rose-400 hover:bg-rose-400/10"
          }`}
          data-ocid="post-like-btn"
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-rose-400" : ""}`} />
          <span>{likesCount}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowComments((v) => !v)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors-fast"
          data-ocid="post-comment-btn"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{Number(post.commentsCount)}</span>
        </button>
      </div>

      {showComments && (
        <div className="px-4 pb-4">
          <CommentSection postId={post.id} />
        </div>
      )}
    </article>
  );
}

export default function Feed() {
  const { data: posts = [], isLoading } = useListFeedPosts();
  const { data: me } = useGetMyWorkerProfile();

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      <div className="mb-4">
        <h1 className="text-xl font-display font-bold text-foreground">
          Fil d'actualité
        </h1>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
              <Skeleton className="h-16 w-full" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && (posts as Post[]).length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-20 text-center"
          data-ocid="feed-empty-state"
        >
          <div className="text-5xl mb-4">📢</div>
          <p className="text-foreground/70 font-medium">Aucune publication.</p>
          <p className="text-muted-foreground text-sm mt-1">
            Les publications de l'équipe apparaîtront ici.
          </p>
        </div>
      )}

      {(posts as Post[]).map((post) => (
        <PostCard
          key={post.id.toString()}
          post={post}
          myName={me?.name ?? null}
        />
      ))}
    </div>
  );
}
