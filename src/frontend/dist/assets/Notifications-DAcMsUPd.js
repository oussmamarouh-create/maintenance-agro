import { c as createLucideIcon, x as useListNotifications, y as useMarkNotificationRead, z as useClearAllNotifications, j as jsxRuntimeExports, S as Skeleton, D as Bell, F as cn, N as NotificationType, G as MessageCircle, W as Wrench } from "./index-xCKZxBCG.js";
import { C as CheckCheck, A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-Czm6TLYe.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { T as Trash2 } from "./trash-2-CcW2LTJp.js";
import { U as UserPlus } from "./user-plus-DMg_8MNW.js";
import { H as Heart } from "./heart-CPAg0LCm.js";
import { C as Calendar } from "./calendar-3xb369Uj.js";
import "./index-CuaBjr9k.js";
import "./index-BMbOf1XO.js";
import "./index-Cb1HhN49.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
      key: "178tsu"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
];
const BellOff = createLucideIcon("bell-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode);
function relativeTime(timestamp) {
  const ms = typeof timestamp === "bigint" ? Number(timestamp) / 1e6 : Number(timestamp);
  const diffSec = Math.floor((Date.now() - ms) / 1e3);
  if (diffSec < 60) return "à l'instant";
  if (diffSec < 3600) {
    const m = Math.floor(diffSec / 60);
    return `il y a ${m} minute${m > 1 ? "s" : ""}`;
  }
  if (diffSec < 86400) {
    const h = Math.floor(diffSec / 3600);
    return `il y a ${h} heure${h > 1 ? "s" : ""}`;
  }
  const d = Math.floor(diffSec / 86400);
  if (d < 30) return `il y a ${d} jour${d > 1 ? "s" : ""}`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `il y a ${mo} mois`;
  const y = Math.floor(mo / 12);
  return `il y a ${y} an${y > 1 ? "s" : ""}`;
}
const typeConfig = {
  [NotificationType.systemAlert]: {
    label: "Alerte système",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4" }),
    badgeClass: "bg-destructive/15 text-destructive border-destructive/20",
    iconClass: "bg-destructive/10 text-destructive"
  },
  [NotificationType.bookingApproaching]: {
    label: "Réservation à venir",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
    badgeClass: "bg-primary/15 text-primary border-primary/20",
    iconClass: "bg-primary/10 text-primary"
  },
  [NotificationType.maintenanceReminder]: {
    label: "Rappel maintenance",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4 h-4" }),
    badgeClass: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    iconClass: "bg-amber-500/10 text-amber-400"
  },
  [NotificationType.socialLike]: {
    label: "J'aime",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4" }),
    badgeClass: "bg-rose-500/15 text-rose-400 border-rose-500/20",
    iconClass: "bg-rose-500/10 text-rose-400"
  },
  [NotificationType.socialComment]: {
    label: "Commentaire",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
    badgeClass: "bg-primary/15 text-primary border-primary/20",
    iconClass: "bg-primary/10 text-primary"
  },
  [NotificationType.socialFollow]: {
    label: "Nouvel abonné",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
    badgeClass: "bg-green-500/15 text-green-400 border-green-500/20",
    iconClass: "bg-green-500/10 text-green-400"
  },
  [NotificationType.newMessage]: {
    label: "Nouveau message",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
    badgeClass: "bg-primary/15 text-primary border-primary/20",
    iconClass: "bg-primary/10 text-primary"
  }
};
function NotificationRow({
  notif,
  onToggleRead
}) {
  const config = typeConfig[notif.notifType];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onToggleRead(notif.id, notif.isRead),
      className: cn(
        "w-full flex items-start gap-3 px-4 py-3.5 transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
        notif.isRead ? "opacity-60 hover:opacity-90 hover:bg-muted/10 cursor-pointer" : "bg-primary/[0.06] hover:bg-primary/[0.1] cursor-pointer"
      ),
      "data-ocid": "notification-row",
      "aria-label": notif.isRead ? `Marquer non lu : ${notif.message}` : `Marquer comme lu : ${notif.message}`,
      title: notif.isRead ? "Cliquer pour marquer non lu" : "Cliquer pour marquer comme lu",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0 mt-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-8 h-8 rounded-full flex items-center justify-center",
                config.iconClass
              ),
              children: config.icon
            }
          ),
          !notif.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-background" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: cn(
                "text-sm leading-relaxed break-words",
                notif.isRead ? "text-muted-foreground" : "text-foreground font-medium"
              ),
              children: notif.message
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: cn("text-[10px] border shrink-0", config.badgeClass),
                children: config.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: relativeTime(notif.timestamp) }),
            notif.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/50 italic", children: "lu" })
          ] })
        ] })
      ]
    }
  );
}
function NotificationsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg overflow-hidden divide-y divide-border", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 px-4 py-3.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3 rounded" })
    ] })
  ] }, i)) });
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
      "data-ocid": "notifications-empty",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-20 h-20 rounded-2xl bg-muted flex items-center justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-9 h-9 text-muted-foreground/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { className: "w-4 h-4 text-muted-foreground/50 absolute bottom-2 right-2" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-base", children: "Aucune notification pour le moment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Vous serez notifié ici lorsqu'une réservation, un rappel de maintenance ou une alerte vous sera adressée." })
        ] })
      ]
    }
  );
}
function Notifications() {
  const { data: notifications, isLoading } = useListNotifications();
  const { mutate: markRead } = useMarkNotificationRead();
  const { mutate: clearAll, isPending: clearing } = useClearAllNotifications();
  const list = notifications ?? [];
  const unreadItems = list.filter((n) => !n.isRead);
  const unread = unreadItems.length;
  function markAllRead() {
    for (const n of unreadItems) {
      markRead({ id: n.id, isRead: true });
    }
  }
  function handleToggleRead(id, currentRead) {
    markRead({ id, isRead: !currentRead });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Notifications" }),
          unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: "bg-primary text-primary-foreground text-[10px] font-semibold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center",
              "data-ocid": "unread-count-badge",
              children: unread
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: list.length === 0 ? "Aucune notification" : unread > 0 ? `${unread} non lue${unread > 1 ? "s" : ""} — cliquer sur une notification pour changer son statut` : "Tout est lu" })
      ] }),
      list.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
        unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 text-xs text-muted-foreground hover:text-foreground",
            onClick: markAllRead,
            "data-ocid": "mark-all-read-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Marquer tout comme lu" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Tout lu" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 text-xs text-muted-foreground hover:text-destructive hover:border-destructive/30",
              disabled: clearing,
              "data-ocid": "clear-notifications-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Effacer tout" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Effacer toutes les notifications ?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "Cette action est irréversible. Toutes vos notifications seront supprimées définitivement." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Annuler" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AlertDialogAction,
                {
                  onClick: () => clearAll(),
                  className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                  "data-ocid": "confirm-clear-btn",
                  children: "Effacer tout"
                }
              )
            ] })
          ] })
        ] })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationsSkeleton, {}) : list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: list.map((notif) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      NotificationRow,
      {
        notif,
        onToggleRead: handleToggleRead
      },
      notif.id.toString()
    )) }) })
  ] });
}
export {
  Notifications as default
};
