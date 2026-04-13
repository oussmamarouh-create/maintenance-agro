import { c as createLucideIcon, a8 as useParams, i as useNavigate, r as reactExports, e as useListAllWorkers, _ as useListFeedPosts, a9 as useIsFollowing, aa as useGetFollowersCount, ab as useGetFollowingCount, ac as useFollowWorker, ad as useUnfollowWorker, j as jsxRuntimeExports, S as Skeleton, U as Users } from "./index-xCKZxBCG.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-BoyJFzXD.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { U as UserPlus } from "./user-plus-DMg_8MNW.js";
import { I as Image } from "./image-ChQNLbc8.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
import "./index-BMbOf1XO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserMinus = createLucideIcon("user-minus", __iconNode);
function relativeTime(ts) {
  const msAgo = Date.now() - Number(ts / 1000000n);
  const d = Math.floor(msAgo / 864e5);
  if (d === 0) return "aujourd'hui";
  if (d === 1) return "hier";
  return `il y a ${d} jours`;
}
function initialsName(name) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}
function PostThumb({ post, onClick }) {
  const img = post.imageUrl;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      className: "aspect-square bg-muted/40 border border-border rounded-lg overflow-hidden hover:opacity-80 transition-smooth group relative",
      "data-ocid": `post-thumb-${post.id}`,
      children: img ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: img,
          alt: "Post",
          className: "w-full h-full object-cover",
          loading: "lazy"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full flex flex-col items-center justify-center p-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-5 w-5 text-muted-foreground mb-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center line-clamp-3 leading-snug", children: post.content })
      ] })
    }
  );
}
function PostModal({ post, onClose }) {
  const img = post.imageUrl;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4",
      onClick: onClose,
      onKeyDown: (e) => e.key === "Escape" && onClose(),
      tabIndex: -1,
      role: "presentation",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "dialog",
        {
          open: true,
          className: "bg-card border border-border rounded-2xl max-w-md w-full overflow-hidden shadow-2xl p-0 m-0",
          onClick: (e) => e.stopPropagation(),
          onKeyDown: (e) => e.stopPropagation(),
          children: [
            img && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: img,
                alt: "Publication",
                className: "w-full max-h-72 object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 whitespace-pre-wrap break-words leading-relaxed", children: post.content }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: relativeTime(post.createdAt) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: onClose,
                className: "w-full",
                children: "Fermer"
              }
            ) })
          ]
        }
      )
    }
  );
}
function Stat({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-lg text-foreground", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label })
  ] });
}
function WorkerProfile() {
  const { workerId } = useParams({ strict: false });
  const navigate = useNavigate();
  const [expandedPost, setExpandedPost] = reactExports.useState(null);
  const { data: workers = [], isLoading: loadingWorkers } = useListAllWorkers();
  const { data: posts = [], isLoading: loadingPosts } = useListFeedPosts();
  const workerIndex = workers.findIndex((w) => {
    try {
      return w.id.toText() === workerId;
    } catch {
      return false;
    }
  });
  const worker = workerIndex >= 0 ? workers[workerIndex] : null;
  const workerEntityId = workerIndex >= 0 ? BigInt(workerIndex) : 0n;
  const { data: isFollowing = false } = useIsFollowing(workerEntityId);
  const { data: followersCount = 0n } = useGetFollowersCount(workerEntityId);
  const { data: followingCount = 0n } = useGetFollowingCount(workerEntityId);
  const followMutation = useFollowWorker();
  const unfollowMutation = useUnfollowWorker();
  const workerPosts = worker ? posts.filter((p) => p.authorId === workerEntityId) : [];
  const handleFollowToggle = async () => {
    if (!worker) return;
    if (isFollowing) {
      await unfollowMutation.mutateAsync(workerEntityId);
    } else {
      await followMutation.mutateAsync(workerEntityId);
    }
  };
  if (loadingWorkers) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-24 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-10", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-16" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg" }, i)) })
    ] });
  }
  if (!worker) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[40vh] gap-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-5xl", children: "👤" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-medium", children: "Travailleur introuvable" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          onClick: () => navigate({ to: "/travailleurs" }),
          children: "Voir les travailleurs"
        }
      )
    ] });
  }
  const photoUrl = worker.photoUrl;
  const jobTitle = worker.jobTitle;
  const department = worker.department;
  const bio = worker.bio;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto px-4 py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl p-6 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-24 w-24 ring-4 ring-primary/30 mb-3", children: [
        photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: photoUrl }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary text-2xl font-bold", children: initialsName(worker.name) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: worker.name }),
      jobTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: jobTitle }),
      department && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "outline",
          className: "mt-1.5 text-xs border-primary/30 text-primary",
          children: department
        }
      ),
      bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 mt-3 max-w-xs leading-relaxed", children: bio }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-8 mt-5 w-full border-t border-border pt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Publications", value: workerPosts.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Abonnés", value: Number(followersCount) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Abonnements", value: Number(followingCount) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-5 w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: handleFollowToggle,
            disabled: followMutation.isPending || unfollowMutation.isPending,
            variant: isFollowing ? "outline" : "default",
            className: `flex-1 ${isFollowing ? "border-border hover:border-destructive hover:text-destructive hover:bg-destructive/10" : "bg-primary hover:bg-primary/90 text-primary-foreground"}`,
            "data-ocid": "follow-btn",
            children: isFollowing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "h-4 w-4 mr-2" }),
              "Ne plus suivre"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4 mr-2" }),
              "Suivre"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => navigate({ to: "/messages" }),
            className: "flex-1 border-primary/30 text-primary hover:bg-primary/10",
            "data-ocid": "message-worker-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-4 w-4 mr-2" }),
              "Message"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm text-foreground", children: "Publications" })
      ] }),
      loadingPosts && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg" }, i)) }),
      !loadingPosts && workerPosts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-14 text-center bg-card border border-border rounded-xl",
          "data-ocid": "profile-posts-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "📷" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-medium text-sm", children: "Aucune publication" })
          ]
        }
      ),
      !loadingPosts && workerPosts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: workerPosts.map((post) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        PostThumb,
        {
          post,
          onClick: () => setExpandedPost(post)
        },
        post.id.toString()
      )) })
    ] }),
    expandedPost && /* @__PURE__ */ jsxRuntimeExports.jsx(PostModal, { post: expandedPost, onClose: () => setExpandedPost(null) })
  ] });
}
export {
  WorkerProfile as default
};
