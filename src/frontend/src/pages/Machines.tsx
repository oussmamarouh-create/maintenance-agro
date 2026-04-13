import { ExternalBlob, createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddMachineDocument,
  useCreateMachine,
  useDeleteMachine,
  useDeleteMachineDocument,
  useIsAdmin,
  useListMachineDocuments,
  useListMachines,
  useUpdateMachine,
} from "@/hooks/useApi";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileSpreadsheet,
  FileText,
  Image,
  Loader2,
  PauseCircle,
  Pencil,
  Plus,
  Search,
  Settings2,
  Trash2,
  Upload,
  XCircle,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type {
  DocumentFileType,
  Machine,
  MachineDocument,
  MachineStatus,
} from "../backend";
import { DocumentFileType as DocFT, MachineStatus as MS } from "../backend";

// ─── Status config ─────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<
  MachineStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  [MS.active]: {
    label: "Actif",
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CheckCircle2,
  },
  [MS.en_panne]: {
    label: "En panne",
    color: "bg-red-500/15 text-red-400 border-red-500/30",
    icon: XCircle,
  },
  [MS.en_maintenance]: {
    label: "En maintenance",
    color: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    icon: AlertTriangle,
  },
  [MS.inactif]: {
    label: "Inactif",
    color: "bg-muted text-muted-foreground border-border",
    icon: PauseCircle,
  },
};

// ─── File type config ──────────────────────────────────────────────────────────
const FILE_CONFIG: Record<
  DocumentFileType,
  { label: string; color: string; icon: React.ElementType }
> = {
  [DocFT.pdf]: { label: "PDF", color: "text-red-400", icon: FileText },
  [DocFT.xlsx]: {
    label: "Excel",
    color: "text-emerald-400",
    icon: FileSpreadsheet,
  },
  [DocFT.xls]: {
    label: "Excel",
    color: "text-emerald-400",
    icon: FileSpreadsheet,
  },
  [DocFT.docx]: { label: "Word", color: "text-blue-400", icon: FileText },
  [DocFT.doc]: { label: "Word", color: "text-blue-400", icon: FileText },
  [DocFT.jpg]: { label: "Image", color: "text-orange-400", icon: Image },
  [DocFT.jpeg]: { label: "Image", color: "text-orange-400", icon: Image },
};

const ACCEPTED_TYPES = ".pdf,.xlsx,.xls,.docx,.doc,.jpg,.jpeg";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const SENTINEL = "!caf!";

function getFileType(file: File): DocumentFileType | null {
  const ext = file.name.split(".").pop()?.toLowerCase();
  const map: Record<string, DocumentFileType> = {
    pdf: DocFT.pdf,
    xlsx: DocFT.xlsx,
    xls: DocFT.xls,
    docx: DocFT.docx,
    doc: DocFT.doc,
    jpg: DocFT.jpg,
    jpeg: DocFT.jpeg,
  };
  return ext ? (map[ext] ?? null) : null;
}

function formatFileSize(bytes: bigint): string {
  const b = Number(bytes);
  if (b < 1024) return `${b} o`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} Ko`;
  return `${(b / (1024 * 1024)).toFixed(1)} Mo`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Get the actor's internal _downloadFile function to build download URLs
type ActorInternal = {
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>;
};

function hashToBytes(hash: string): Uint8Array {
  return new TextEncoder().encode(SENTINEL + hash);
}

// ─── Document Card ─────────────────────────────────────────────────────────────
function DocumentCard({
  doc,
  isAdmin,
  onDelete,
}: {
  doc: MachineDocument;
  isAdmin: boolean;
  onDelete: () => void;
}) {
  const { actor } = useActor(createActor);
  const cfg = FILE_CONFIG[doc.fileType] ?? FILE_CONFIG[DocFT.pdf];
  const Icon = cfg.icon;

  async function handleDownload() {
    if (!actor) {
      toast.error("Connectez-vous pour télécharger");
      return;
    }
    try {
      const internal = actor as unknown as ActorInternal;
      const blob = await internal._downloadFile(hashToBytes(doc.objectKey));
      const url = blob.getDirectURL();
      const a = document.createElement("a");
      a.href = url;
      a.download = doc.fileName;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      toast.error("Impossible de télécharger le fichier");
    }
  }

  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg border border-border bg-card hover:bg-accent/30 transition-colors group"
      data-ocid="doc-card"
    >
      <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center shrink-0">
        <Icon className={`w-5 h-5 ${cfg.color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {doc.fileName}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {cfg.label} · {formatFileSize(doc.fileSize)} ·{" "}
          {formatDate(doc.uploadedAt)}
        </p>
      </div>
      <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={handleDownload}
          aria-label="Télécharger"
          data-ocid="doc-download-btn"
        >
          <Download className="w-3.5 h-3.5" />
        </Button>
        {isAdmin && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:text-destructive"
            onClick={onDelete}
            aria-label="Supprimer"
            data-ocid="doc-delete-btn"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Documents Panel ──────────────────────────────────────────────────────────
function DocumentsPanel({
  machine,
  isAdmin,
}: {
  machine: Machine;
  isAdmin: boolean;
}) {
  const { data: docs = [], isLoading } = useListMachineDocuments(machine.id);
  const addDoc = useAddMachineDocument();
  const deleteDoc = useDeleteMachineDocument();
  const { actor } = useActor(createActor);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";

    if (file.size > MAX_FILE_SIZE) {
      toast.error("Le fichier ne doit pas dépasser 50 Mo");
      return;
    }

    const fileType = getFileType(file);
    if (!fileType) {
      toast.error("Format non supporté. Utilisez PDF, Excel, Word ou JPG.");
      return;
    }

    if (!actor) {
      toast.error("Connectez-vous pour envoyer des fichiers");
      return;
    }

    setUploading(true);
    try {
      // Use the actor's internal _uploadFile to store the file and get back the hash bytes
      const internal = actor as unknown as {
        _uploadFile: (blob: ExternalBlob) => Promise<Uint8Array>;
      };
      const bytes = new Uint8Array(await file.arrayBuffer());
      const externalBlob = ExternalBlob.fromBytes(bytes);
      const hashBytes = await internal._uploadFile(externalBlob);

      // The hash bytes encode "!caf!" + hash — extract the hash
      const hashWithPrefix = new TextDecoder().decode(hashBytes);
      const objectKey = hashWithPrefix.startsWith(SENTINEL)
        ? hashWithPrefix.slice(SENTINEL.length)
        : hashWithPrefix;

      const result = await addDoc.mutateAsync({
        machineId: machine.id,
        objectKey,
        fileName: file.name,
        fileSize: BigInt(file.size),
        fileType,
      });

      if (result && "__kind__" in result && result.__kind__ === "err") {
        throw new Error((result as { __kind__: "err"; err: string }).err);
      }

      toast.success("Document ajouté avec succès");
    } catch (err) {
      console.error(err);
      toast.error("Échec de l'envoi du document");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(doc: MachineDocument) {
    try {
      await deleteDoc.mutateAsync({
        machineId: machine.id,
        documentId: doc.id,
      });
      toast.success("Document supprimé");
    } catch {
      toast.error("Impossible de supprimer le document");
    }
  }

  return (
    <div className="border-t border-border bg-muted/20 px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-foreground">
          Documents ({docs.length})
        </h4>
        {isAdmin && (
          <>
            <Button
              size="sm"
              variant="outline"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              data-ocid="doc-upload-btn"
              className="h-7 text-xs"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5 mr-1.5" />
              )}
              {uploading ? "Envoi…" : "Ajouter un document"}
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept={ACCEPTED_TYPES}
              className="hidden"
              onChange={handleUpload}
            />
          </>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : docs.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-6 text-center"
          data-ocid="docs-empty-state"
        >
          <FileText className="w-8 h-8 text-muted-foreground/40 mb-2" />
          <p className="text-sm text-muted-foreground">Aucun document</p>
          {isAdmin && (
            <p className="text-xs text-muted-foreground/60 mt-1">
              PDF, Excel, Word ou JPG · max 50 Mo
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {docs.map((doc) => (
            <DocumentCard
              key={doc.id.toString()}
              doc={doc}
              isAdmin={isAdmin}
              onDelete={() => handleDelete(doc)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Machine Card ─────────────────────────────────────────────────────────────
function MachineCard({
  machine,
  isAdmin,
  onEdit,
  onDelete,
}: {
  machine: Machine;
  isAdmin: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[machine.status] ?? STATUS_CONFIG[MS.inactif];
  const StatusIcon = status.icon;

  return (
    <div
      className="border border-border rounded-xl overflow-hidden bg-card transition-shadow hover:shadow-md"
      data-ocid="machine-card"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">
              {machine.name}
            </h3>
            <Badge
              variant="outline"
              className="mt-1 text-xs text-muted-foreground border-border"
            >
              {machine.category}
            </Badge>
          </div>
          <Badge
            variant="outline"
            className={`text-xs shrink-0 flex items-center gap-1 ${status.color}`}
          >
            <StatusIcon className="w-3 h-3" />
            {status.label}
          </Badge>
        </div>

        {machine.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
            {machine.description}
          </p>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
          <button
            type="button"
            onClick={() => setExpanded((p) => !p)}
            className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
            data-ocid="machine-docs-toggle"
          >
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            {expanded ? "Masquer documents" : "Voir documents"}
          </button>

          {isAdmin && (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={onEdit}
                aria-label="Modifier"
                data-ocid="machine-edit-btn"
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-destructive hover:text-destructive"
                onClick={onDelete}
                aria-label="Supprimer"
                data-ocid="machine-delete-btn"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {expanded && <DocumentsPanel machine={machine} isAdmin={isAdmin} />}
    </div>
  );
}

// ─── Machine Form Dialog ──────────────────────────────────────────────────────
type MachineFormData = {
  name: string;
  category: string;
  description: string;
  status: MachineStatus;
};

function MachineFormDialog({
  open,
  onClose,
  machine,
}: {
  open: boolean;
  onClose: () => void;
  machine?: Machine | null;
}) {
  const createMachine = useCreateMachine();
  const updateMachine = useUpdateMachine();
  const isEditing = !!machine;

  const defaultForm: MachineFormData = {
    name: machine?.name ?? "",
    category: machine?.category ?? "",
    description: machine?.description ?? "",
    status: machine?.status ?? MS.active,
  };

  const [form, setForm] = useState<MachineFormData>(defaultForm);
  const prevOpen = useRef(false);
  if (prevOpen.current !== open) {
    prevOpen.current = open;
    if (open) setForm(defaultForm);
  }

  function set<K extends keyof MachineFormData>(k: K, v: MachineFormData[K]) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return toast.error("Le nom est obligatoire");
    if (!form.category.trim())
      return toast.error("La catégorie est obligatoire");

    try {
      if (isEditing && machine) {
        await updateMachine.mutateAsync({
          id: machine.id,
          name: form.name.trim(),
          category: form.category.trim(),
          description: form.description.trim(),
          status: form.status,
        });
        toast.success("Machine mise à jour");
      } else {
        await createMachine.mutateAsync({
          name: form.name.trim(),
          category: form.category.trim(),
          description: form.description.trim(),
          status: form.status,
        });
        toast.success("Machine créée");
      }
      onClose();
    } catch {
      toast.error(
        isEditing ? "Impossible de mettre à jour" : "Impossible de créer",
      );
    }
  }

  const isPending = createMachine.isPending || updateMachine.isPending;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="machine-form-dialog">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Modifier la machine" : "Nouvelle machine"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="m-name">Nom *</Label>
            <Input
              id="m-name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Ex: Presse hydraulique HM-500"
              data-ocid="machine-name-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="m-cat">Catégorie *</Label>
            <Input
              id="m-cat"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              placeholder="Ex: Hydraulique, Électrique, Pneumatique…"
              data-ocid="machine-category-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="m-desc">Description</Label>
            <Textarea
              id="m-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Description, numéro de série, emplacement…"
              rows={3}
              data-ocid="machine-description-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="m-status">Statut</Label>
            <Select
              value={form.status}
              onValueChange={(v) => set("status", v as MachineStatus)}
            >
              <SelectTrigger id="m-status" data-ocid="machine-status-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(
                  Object.entries(STATUS_CONFIG) as [
                    MachineStatus,
                    (typeof STATUS_CONFIG)[MachineStatus],
                  ][]
                ).map(([val, cfg]) => (
                  <SelectItem key={val} value={val}>
                    {cfg.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isPending}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="machine-form-submit"
            >
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isEditing ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Delete Dialog ────────────────────────────────────────────────────────────
function DeleteDialog({
  open,
  machineName,
  onClose,
  onConfirm,
  isLoading,
}: {
  open: boolean;
  machineName: string;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-sm" data-ocid="machine-delete-dialog">
        <DialogHeader>
          <DialogTitle>Supprimer la machine</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Voulez-vous supprimer{" "}
          <span className="font-medium text-foreground">{machineName}</span> ?
          Cette action supprimera aussi tous ses documents.
        </p>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Annuler
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isLoading}
            data-ocid="machine-delete-confirm"
          >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Supprimer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Machines() {
  const { data: machines = [], isLoading } = useListMachines();
  const { data: isAdmin } = useIsAdmin();
  const deleteMachine = useDeleteMachine();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<MachineStatus | "all">(
    "all",
  );
  const [formOpen, setFormOpen] = useState(false);
  const [editMachine, setEditMachine] = useState<Machine | null>(null);
  const [deletingMachine, setDeletingMachine] = useState<Machine | null>(null);

  const filtered = machines.filter((m) => {
    const matchSearch =
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  async function handleDelete() {
    if (!deletingMachine) return;
    try {
      await deleteMachine.mutateAsync(deletingMachine.id);
      toast.success("Machine supprimée");
      setDeletingMachine(null);
    } catch {
      toast.error("Impossible de supprimer la machine");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
            <Settings2 className="w-6 h-6 text-primary" />
            Machines
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gestion des machines et de leurs documents
          </p>
        </div>
        {isAdmin && (
          <Button
            onClick={() => {
              setEditMachine(null);
              setFormOpen(true);
            }}
            data-ocid="machine-add-btn"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle machine
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher une machine…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="machine-search-input"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as MachineStatus | "all")}
        >
          <SelectTrigger className="w-44" data-ocid="machine-status-filter">
            <SelectValue placeholder="Tous les statuts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            {(
              Object.entries(STATUS_CONFIG) as [
                MachineStatus,
                (typeof STATUS_CONFIG)[MachineStatus],
              ][]
            ).map(([val, cfg]) => (
              <SelectItem key={val} value={val}>
                {cfg.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card
          className="flex flex-col items-center justify-center py-16 text-center"
          data-ocid="machines-empty-state"
        >
          <Settings2 className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {search || statusFilter !== "all"
              ? "Aucun résultat"
              : "Aucune machine"}
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            {search || statusFilter !== "all"
              ? "Essayez d'autres termes ou modifiez le filtre."
              : isAdmin
                ? "Ajoutez votre première machine en cliquant sur « Nouvelle machine »."
                : "Aucune machine n'a encore été enregistrée."}
          </p>
          {isAdmin && !search && statusFilter === "all" && (
            <Button
              className="mt-4"
              onClick={() => {
                setEditMachine(null);
                setFormOpen(true);
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle machine
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <MachineCard
              key={m.id.toString()}
              machine={m}
              isAdmin={!!isAdmin}
              onEdit={() => {
                setEditMachine(m);
                setFormOpen(true);
              }}
              onDelete={() => setDeletingMachine(m)}
            />
          ))}
        </div>
      )}

      <MachineFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditMachine(null);
        }}
        machine={editMachine}
      />

      <DeleteDialog
        open={!!deletingMachine}
        machineName={deletingMachine?.name ?? ""}
        onClose={() => setDeletingMachine(null)}
        onConfirm={handleDelete}
        isLoading={deleteMachine.isPending}
      />
    </div>
  );
}
