import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useListAllWorkers,
  useListConversations,
  useListMessages,
  useMarkMessagesRead,
  useSendMessage,
} from "@/hooks/useApi";
import type { Conversation, Message, Worker } from "@/types";
import { WorkerStatus } from "@/types";
import { ArrowLeft, MessageSquarePlus, Search, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function relativeTime(ts: bigint): string {
  const msAgo = Date.now() - Number(ts / 1_000_000n);
  const m = Math.floor(msAgo / 60000);
  if (m < 1) return "maintenant";
  if (m < 60) return `${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  return d === 1 ? "hier" : `${d}j`;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ---- Worker Picker Modal ----
function WorkerPicker({
  onSelect,
  onClose,
}: {
  onSelect: (id: bigint, worker: Worker) => void;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const { data: workers = [] } = useListAllWorkers();

  const approvedWorkers = (workers as Worker[]).filter(
    (w) => w.status === WorkerStatus.approved,
  );

  const filtered = approvedWorkers.filter((w) =>
    w.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card border border-border rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <p className="font-semibold text-sm">Nouveau message</p>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors text-lg leading-none"
            aria-label="Fermer"
          >
            ×
          </button>
        </div>
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un travailleur…"
              className="pl-8 text-sm bg-background border-border h-8 focus-visible:ring-primary"
              autoFocus
            />
          </div>
        </div>
        <div className="max-h-60 overflow-y-auto">
          {filtered.map((w) => (
            <button
              type="button"
              key={w.id.toText()}
              onClick={() => {
                // EntityId = 0-based index in the full workers array (append-only stable list)
                const entityId = BigInt(
                  (workers as Worker[]).findIndex(
                    (worker) => worker.id.toText() === w.id.toText(),
                  ),
                );
                onSelect(entityId, w);
                onClose();
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors text-left"
              data-ocid={`worker-picker-${w.id.toText()}`}
            >
              <Avatar className="h-8 w-8">
                {w.photoUrl && <AvatarImage src={w.photoUrl} />}
                <AvatarFallback className="bg-primary/20 text-primary text-xs">
                  {initials(w.name)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium truncate">{w.name}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground text-sm py-6">
              Aucun résultat
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Message Thread ----
function MessageThread({
  workerId,
  workerName,
  workerPhoto,
  onBack,
}: {
  workerId: bigint;
  workerName: string;
  workerPhoto?: string;
  onBack: () => void;
}) {
  const { data: messages = [], isLoading } = useListMessages(workerId);
  const sendMessage = useSendMessage();
  const markRead = useMarkMessagesRead();
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const markReadMutate = markRead.mutate;
  useEffect(() => {
    markReadMutate(workerId);
  }, [workerId, markReadMutate]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  const handleSend = async () => {
    if (!text.trim()) return;
    const content = text.trim();
    setText("");
    await sendMessage.mutateAsync({ recipientId: workerId, content });
  };

  // Determine "mine" heuristically: use the last senderId that changes
  // If messages alternate, detect based on majority of last messages
  const lastSenderId =
    messages.length > 0 ? messages[messages.length - 1].senderId : null;
  const myId =
    messages.length > 1
      ? (messages.find((m) => m.senderId !== lastSenderId)?.senderId ??
        lastSenderId)
      : null;

  return (
    <div className="flex flex-col h-full">
      {/* Thread header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="sm:hidden text-muted-foreground hover:text-foreground transition-colors p-1 -ml-1"
          aria-label="Retour"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Avatar className="h-8 w-8">
          {workerPhoto && <AvatarImage src={workerPhoto} />}
          <AvatarFallback className="bg-primary/20 text-primary text-xs">
            {initials(workerName)}
          </AvatarFallback>
        </Avatar>
        <span className="font-semibold text-sm">{workerName}</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 min-h-0">
        {isLoading &&
          [1, 2, 3].map((i) => (
            <div
              key={i}
              className={`flex ${i % 2 === 0 ? "justify-end" : "justify-start"}`}
            >
              <Skeleton className="h-10 w-48 rounded-2xl" />
            </div>
          ))}
        {(messages as Message[]).map((msg) => {
          const isMine = myId !== null && msg.senderId === myId;
          return (
            <div
              key={msg.id.toString()}
              className={`flex ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm break-words ${
                  isMine
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm"
                }`}
              >
                <p className="leading-relaxed">{msg.content}</p>
                <p
                  className={`text-[10px] mt-0.5 ${isMine ? "text-primary-foreground/60 text-right" : "text-muted-foreground"}`}
                >
                  {relativeTime(msg.createdAt)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 border-t border-border px-3 py-3 bg-card/80 backdrop-blur-sm">
        <div className="flex gap-2 items-end">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message…"
            className="bg-background border-border focus-visible:ring-primary text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            data-ocid="message-input"
          />
          <Button
            type="button"
            size="sm"
            onClick={handleSend}
            disabled={!text.trim() || sendMessage.isPending}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0 px-3"
            data-ocid="message-send-btn"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---- Conversation Row ----
function ConvRow({
  conv,
  isActive,
  onClick,
}: {
  conv: Conversation;
  isActive: boolean;
  onClick: () => void;
}) {
  const photoUrl = conv.workerPhotoUrl;
  const lastMsg = conv.lastMessage;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-3 transition-colors text-left rounded-lg mx-1 ${
        isActive ? "bg-primary/20 text-foreground" : "hover:bg-muted/60"
      }`}
      data-ocid={`conv-row-${conv.workerId}`}
    >
      <div className="relative shrink-0">
        <Avatar className="h-10 w-10">
          {photoUrl && <AvatarImage src={photoUrl} />}
          <AvatarFallback className="bg-primary/20 text-primary text-sm">
            {initials(conv.workerName)}
          </AvatarFallback>
        </Avatar>
        {Number(conv.unreadCount) > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-primary rounded-full flex items-center justify-center text-[9px] font-bold text-primary-foreground">
            {Number(conv.unreadCount) > 9 ? "9+" : Number(conv.unreadCount)}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-sm truncate">
            {conv.workerName}
          </span>
          <span className="text-[11px] text-muted-foreground shrink-0">
            {relativeTime(conv.lastMessageAt)}
          </span>
        </div>
        {lastMsg && (
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {lastMsg}
          </p>
        )}
      </div>
    </button>
  );
}

// ---- Main Page ----
export default function Messages() {
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const [pickedWorker, setPickedWorker] = useState<Worker | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const { data: convs = [], isLoading } = useListConversations();

  const selectedConv = selectedId
    ? (convs as Conversation[]).find((c) => c.workerId === selectedId)
    : null;

  // Use conversation data if available, otherwise fall back to picker selection
  const workerName = selectedConv?.workerName ?? pickedWorker?.name ?? "";
  const workerPhoto =
    selectedConv?.workerPhotoUrl ?? pickedWorker?.photoUrl ?? undefined;
  const showThread = selectedId !== null;

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Left panel — conversation list */}
      <div
        className={`${
          showThread ? "hidden sm:flex" : "flex"
        } flex-col w-full sm:w-72 md:w-80 border-r border-border bg-card shrink-0`}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
          <h2 className="font-display font-bold text-base">Messages</h2>
          <button
            type="button"
            onClick={() => setShowPicker(true)}
            className="text-primary hover:bg-primary/10 p-1.5 rounded-lg transition-colors"
            aria-label="Nouveau message"
            data-ocid="new-message-btn"
          >
            <MessageSquarePlus className="h-4 w-4" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto py-1">
          {isLoading && (
            <div className="space-y-1 px-1 py-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-2.5">
                  <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3 w-32" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && (convs as Conversation[]).length === 0 && (
            <div
              className="flex flex-col items-center justify-center h-full py-16 text-center px-4"
              data-ocid="conv-empty-state"
            >
              <div className="text-4xl mb-3">💬</div>
              <p className="text-sm text-foreground/70 font-medium">
                Aucune conversation
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Commencez à discuter avec l'équipe
              </p>
            </div>
          )}

          {(convs as Conversation[]).map((c) => (
            <ConvRow
              key={c.workerId.toString()}
              conv={c}
              isActive={selectedId === c.workerId}
              onClick={() => {
                setSelectedId(c.workerId);
                setPickedWorker(null);
              }}
            />
          ))}
        </div>
      </div>

      {/* Right panel — thread */}
      <div
        className={`${showThread ? "flex" : "hidden sm:flex"} flex-1 flex-col min-w-0`}
      >
        {showThread ? (
          <MessageThread
            workerId={selectedId!}
            workerName={workerName}
            workerPhoto={workerPhoto}
            onBack={() => {
              setSelectedId(null);
              setPickedWorker(null);
            }}
          />
        ) : (
          <div
            className="flex flex-col items-center justify-center h-full text-center"
            data-ocid="no-conv-placeholder"
          >
            <div className="text-5xl mb-4">💬</div>
            <p className="text-foreground/70 font-medium">
              Sélectionnez une conversation
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              ou démarrez-en une nouvelle
            </p>
          </div>
        )}
      </div>

      {showPicker && (
        <WorkerPicker
          onSelect={(id, worker) => {
            setSelectedId(id);
            setPickedWorker(worker);
            setShowPicker(false);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}
