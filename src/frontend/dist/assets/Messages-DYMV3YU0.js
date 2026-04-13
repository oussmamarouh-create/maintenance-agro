import { c as createLucideIcon, r as reactExports, a4 as useListConversations, j as jsxRuntimeExports, S as Skeleton, a5 as useListMessages, a6 as useSendMessage, a7 as useMarkMessagesRead, e as useListAllWorkers, k as WorkerStatus } from "./index-xCKZxBCG.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-BoyJFzXD.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { S as Send } from "./send-DpkhYRQ8.js";
import { S as Search } from "./search-DSNSHY3V.js";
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
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
  ["path", { d: "M12 7v6", key: "lw1j43" }],
  ["path", { d: "M9 10h6", key: "9gxzsh" }]
];
const MessageSquarePlus = createLucideIcon("message-square-plus", __iconNode);
function relativeTime(ts) {
  const msAgo = Date.now() - Number(ts / 1000000n);
  const m = Math.floor(msAgo / 6e4);
  if (m < 1) return "maintenant";
  if (m < 60) return `${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  return d === 1 ? "hier" : `${d}j`;
}
function initials(name) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}
function WorkerPicker({
  onSelect,
  onClose
}) {
  const [q, setQ] = reactExports.useState("");
  const { data: workers = [] } = useListAllWorkers();
  const approvedWorkers = workers.filter(
    (w) => w.status === WorkerStatus.approved
  );
  const filtered = approvedWorkers.filter(
    (w) => w.name.toLowerCase().includes(q.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-border flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: "Nouveau message" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "text-muted-foreground hover:text-foreground transition-colors text-lg leading-none",
          "aria-label": "Fermer",
          children: "×"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: q,
          onChange: (e) => setQ(e.target.value),
          placeholder: "Rechercher un travailleur…",
          className: "pl-8 text-sm bg-background border-border h-8 focus-visible:ring-primary",
          autoFocus: true
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-60 overflow-y-auto", children: [
      filtered.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            const entityId = BigInt(
              workers.findIndex(
                (worker) => worker.id.toText() === w.id.toText()
              )
            );
            onSelect(entityId, w);
            onClose();
          },
          className: "w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors text-left",
          "data-ocid": `worker-picker-${w.id.toText()}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-8 w-8", children: [
              w.photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: w.photoUrl }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary text-xs", children: initials(w.name) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium truncate", children: w.name })
          ]
        },
        w.id.toText()
      )),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-sm py-6", children: "Aucun résultat" })
    ] })
  ] }) });
}
function MessageThread({
  workerId,
  workerName,
  workerPhoto,
  onBack
}) {
  var _a;
  const { data: messages = [], isLoading } = useListMessages(workerId);
  const sendMessage = useSendMessage();
  const markRead = useMarkMessagesRead();
  const [text, setText] = reactExports.useState("");
  const bottomRef = reactExports.useRef(null);
  const markReadMutate = markRead.mutate;
  reactExports.useEffect(() => {
    markReadMutate(workerId);
  }, [workerId, markReadMutate]);
  reactExports.useEffect(() => {
    var _a2;
    (_a2 = bottomRef.current) == null ? void 0 : _a2.scrollIntoView({ behavior: "smooth" });
  });
  const handleSend = async () => {
    if (!text.trim()) return;
    const content = text.trim();
    setText("");
    await sendMessage.mutateAsync({ recipientId: workerId, content });
  };
  const lastSenderId = messages.length > 0 ? messages[messages.length - 1].senderId : null;
  const myId = messages.length > 1 ? ((_a = messages.find((m) => m.senderId !== lastSenderId)) == null ? void 0 : _a.senderId) ?? lastSenderId : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onBack,
          className: "sm:hidden text-muted-foreground hover:text-foreground transition-colors p-1 -ml-1",
          "aria-label": "Retour",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-8 w-8", children: [
        workerPhoto && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: workerPhoto }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary text-xs", children: initials(workerName) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: workerName })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-4 py-4 space-y-2 min-h-0", children: [
      isLoading && [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `flex ${i % 2 === 0 ? "justify-end" : "justify-start"}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-48 rounded-2xl" })
        },
        i
      )),
      messages.map((msg) => {
        const isMine = myId !== null && msg.senderId === myId;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex ${isMine ? "justify-end" : "justify-start"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `max-w-[75%] px-3.5 py-2 rounded-2xl text-sm break-words ${isMine ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-relaxed", children: msg.content }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: `text-[10px] mt-0.5 ${isMine ? "text-primary-foreground/60 text-right" : "text-muted-foreground"}`,
                      children: relativeTime(msg.createdAt)
                    }
                  )
                ]
              }
            )
          },
          msg.id.toString()
        );
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 border-t border-border px-3 py-3 bg-card/80 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: text,
          onChange: (e) => setText(e.target.value),
          placeholder: "Message…",
          className: "bg-background border-border focus-visible:ring-primary text-sm",
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          },
          "data-ocid": "message-input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          onClick: handleSend,
          disabled: !text.trim() || sendMessage.isPending,
          className: "bg-primary hover:bg-primary/90 text-primary-foreground shrink-0 px-3",
          "data-ocid": "message-send-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" })
        }
      )
    ] }) })
  ] });
}
function ConvRow({
  conv,
  isActive,
  onClick
}) {
  const photoUrl = conv.workerPhotoUrl;
  const lastMsg = conv.lastMessage;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: `w-full flex items-center gap-3 px-3 py-3 transition-colors text-left rounded-lg mx-1 ${isActive ? "bg-primary/20 text-foreground" : "hover:bg-muted/60"}`,
      "data-ocid": `conv-row-${conv.workerId}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-10 w-10", children: [
            photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: photoUrl }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary text-sm", children: initials(conv.workerName) })
          ] }),
          Number(conv.unreadCount) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-0.5 -right-0.5 h-4 w-4 bg-primary rounded-full flex items-center justify-center text-[9px] font-bold text-primary-foreground", children: Number(conv.unreadCount) > 9 ? "9+" : Number(conv.unreadCount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm truncate", children: conv.workerName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground shrink-0", children: relativeTime(conv.lastMessageAt) })
          ] }),
          lastMsg && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: lastMsg })
        ] })
      ]
    }
  );
}
function Messages() {
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [pickedWorker, setPickedWorker] = reactExports.useState(null);
  const [showPicker, setShowPicker] = reactExports.useState(false);
  const { data: convs = [], isLoading } = useListConversations();
  const selectedConv = selectedId ? convs.find((c) => c.workerId === selectedId) : null;
  const workerName = (selectedConv == null ? void 0 : selectedConv.workerName) ?? (pickedWorker == null ? void 0 : pickedWorker.name) ?? "";
  const workerPhoto = (selectedConv == null ? void 0 : selectedConv.workerPhotoUrl) ?? (pickedWorker == null ? void 0 : pickedWorker.photoUrl) ?? void 0;
  const showThread = selectedId !== null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-[calc(100vh-4rem)] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `${showThread ? "hidden sm:flex" : "flex"} flex-col w-full sm:w-72 md:w-80 border-r border-border bg-card shrink-0`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base", children: "Messages" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowPicker(true),
                className: "text-primary hover:bg-primary/10 p-1.5 rounded-lg transition-colors",
                "aria-label": "Nouveau message",
                "data-ocid": "new-message-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquarePlus, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto py-1", children: [
            isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 px-1 py-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-full shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-48" })
              ] })
            ] }, i)) }),
            !isLoading && convs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center h-full py-16 text-center px-4",
                "data-ocid": "conv-empty-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "💬" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 font-medium", children: "Aucune conversation" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Commencez à discuter avec l'équipe" })
                ]
              }
            ),
            convs.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ConvRow,
              {
                conv: c,
                isActive: selectedId === c.workerId,
                onClick: () => {
                  setSelectedId(c.workerId);
                  setPickedWorker(null);
                }
              },
              c.workerId.toString()
            ))
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `${showThread ? "flex" : "hidden sm:flex"} flex-1 flex-col min-w-0`,
        children: showThread ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          MessageThread,
          {
            workerId: selectedId,
            workerName,
            workerPhoto,
            onBack: () => {
              setSelectedId(null);
              setPickedWorker(null);
            }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center h-full text-center",
            "data-ocid": "no-conv-placeholder",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "💬" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-medium", children: "Sélectionnez une conversation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "ou démarrez-en une nouvelle" })
            ]
          }
        )
      }
    ),
    showPicker && /* @__PURE__ */ jsxRuntimeExports.jsx(
      WorkerPicker,
      {
        onSelect: (id, worker) => {
          setSelectedId(id);
          setPickedWorker(worker);
          setShowPicker(false);
        },
        onClose: () => setShowPicker(false)
      }
    )
  ] });
}
export {
  Messages as default
};
