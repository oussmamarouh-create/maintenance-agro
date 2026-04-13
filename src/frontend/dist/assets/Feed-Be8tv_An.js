import { _ as useListFeedPosts, H as useGetMyWorkerProfile, j as jsxRuntimeExports, S as Skeleton, r as reactExports, $ as useLikePost, a0 as useDeletePost, a1 as useQueryClient, G as MessageCircle, a2 as useListComments, a3 as useCreateComment } from "./index-xCKZxBCG.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-BoyJFzXD.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { T as Textarea } from "./textarea-DBUre_fU.js";
import { T as Trash2 } from "./trash-2-CcW2LTJp.js";
import { H as Heart } from "./heart-CPAg0LCm.js";
import { S as Send } from "./send-DpkhYRQ8.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
import "./index-BMbOf1XO.js";
function relativeTime(ts) {
  const msAgo = Date.now() - Number(ts / 1000000n);
  const s = Math.floor(msAgo / 1e3);
  if (s < 60) return "À l'instant";
  const m = Math.floor(s / 60);
  if (m < 60) return `Il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `Il y a ${h}h`;
  const d = Math.floor(h / 24);
  if (d === 1) return "Hier";
  return `Il y a ${d} jours`;
}
function initials(name) {
  var _a;
  const parts = name.trim().split(" ");
  if (parts.length >= 2)
    return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
  return (((_a = parts[0]) == null ? void 0 : _a[0]) ?? "?").toUpperCase();
}
function CommentSection({ postId }) {
  const [text, setText] = reactExports.useState("");
  const { data: comments = [], isLoading } = useListComments(postId);
  const createComment = useCreateComment();
  const handleSend = async () => {
    if (!text.trim()) return;
    const req = { postId, content: text.trim() };
    await createComment.mutateAsync(req);
    setText("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border space-y-2", children: [
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }),
    comments.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-6 w-6 shrink-0 mt-0.5", children: [
        c.authorPhotoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: c.authorPhotoUrl }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-[10px]", children: initials(c.authorName) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground/80 mr-1", children: c.authorName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/70", children: c.content }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs ml-2", children: relativeTime(c.createdAt) })
      ] })
    ] }, c.id.toString())),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: text,
          onChange: (e) => setText(e.target.value),
          placeholder: "Écrire un commentaire…",
          className: "bg-background border-border resize-none text-sm min-h-[40px] py-2",
          rows: 1,
          "data-ocid": "comment-textarea",
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          variant: "ghost",
          onClick: handleSend,
          disabled: !text.trim() || createComment.isPending,
          className: "text-primary hover:text-primary hover:bg-primary/10 px-2",
          "data-ocid": "comment-send-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" })
        }
      )
    ] })
  ] });
}
function PostCard({ post, myName }) {
  const [showComments, setShowComments] = reactExports.useState(false);
  const [liked, setLiked] = reactExports.useState(false);
  const [likesCount, setLikesCount] = reactExports.useState(Number(post.likesCount));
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "bg-card border border-border rounded-xl overflow-hidden mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-9 w-9", children: [
            post.authorPhotoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: post.authorPhotoUrl }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary text-xs font-semibold", children: initials(post.authorName) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground leading-tight", children: post.authorName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: relativeTime(post.createdAt) })
          ] })
        ] }),
        isOwn && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleDelete,
            className: "text-muted-foreground hover:text-destructive transition-colors-fast p-1.5 rounded-lg hover:bg-destructive/10",
            "aria-label": "Supprimer",
            "data-ocid": "post-delete-btn",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 whitespace-pre-wrap break-words leading-relaxed", children: post.content })
    ] }),
    post.imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: post.imageUrl,
        alt: "Publication",
        className: "w-full max-h-80 object-cover",
        loading: "lazy"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2.5 flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleLike,
          className: `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors-fast ${liked ? "text-rose-400 bg-rose-400/10" : "text-muted-foreground hover:text-rose-400 hover:bg-rose-400/10"}`,
          "data-ocid": "post-like-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `h-4 w-4 ${liked ? "fill-rose-400" : ""}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: likesCount })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setShowComments((v) => !v),
          className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors-fast",
          "data-ocid": "post-comment-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: Number(post.commentsCount) })
          ]
        }
      )
    ] }),
    showComments && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CommentSection, { postId: post.id }) })
  ] });
}
function Feed() {
  const { data: posts = [], isLoading } = useListFeedPosts();
  const { data: me } = useGetMyWorkerProfile();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto px-4 py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: "Fil d'actualité" }) }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-4 space-y-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-9 rounded-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-28" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" })
        ]
      },
      i
    )) }),
    !isLoading && posts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "feed-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "📢" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-medium", children: "Aucune publication." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Les publications de l'équipe apparaîtront ici." })
        ]
      }
    ),
    posts.map((post) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      PostCard,
      {
        post,
        myName: (me == null ? void 0 : me.name) ?? null
      },
      post.id.toString()
    ))
  ] });
}
export {
  Feed as default
};
