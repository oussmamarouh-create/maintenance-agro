import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminUpdateWorkerProfile,
  useApproveWorker,
  useIsAdmin,
  useListAllWorkers,
  useRejectWorker,
} from "@/hooks/useApi";
import type { UpdateWorkerProfileRequest, Worker } from "@/types";
import { WorkerStatus } from "@/types";
import type { Principal } from "@icp-sdk/core/principal";
import { useNavigate } from "@tanstack/react-router";
import {
  Check,
  Loader2,
  Pencil,
  Phone,
  Search,
  Upload,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Status config ─────────────────────────────────────────────────────────────
const STATUS_LABELS: Record<WorkerStatus, string> = {
  [WorkerStatus.pending]: "En attente",
  [WorkerStatus.approved]: "Approuvé",
  [WorkerStatus.rejected]: "Rejeté",
};

const STATUS_COLORS: Record<WorkerStatus, string> = {
  [WorkerStatus.pending]: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  [WorkerStatus.approved]:
    "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  [WorkerStatus.rejected]: "bg-red-500/15 text-red-400 border-red-500/30",
};

// ─── Avatar helper ────────────────────────────────────────────────────────────
const AVATAR_COLORS = [
  "bg-blue-500/20 text-blue-400",
  "bg-purple-500/20 text-purple-400",
  "bg-emerald-500/20 text-emerald-400",
  "bg-amber-500/20 text-amber-400",
  "bg-rose-500/20 text-rose-400",
  "bg-cyan-500/20 text-cyan-400",
];

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function getColorClass(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++)
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

// ─── Image compression ────────────────────────────────────────────────────────
async function compressImageToDataUrl(
  file: File,
  maxSize = 800,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement("img");
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Worker Avatar ────────────────────────────────────────────────────────────
function WorkerAvatar({
  worker,
  size = "md",
}: { worker: Worker; size?: "sm" | "md" | "lg" }) {
  const [imgError, setImgError] = useState(false);
  const sizeClass =
    size === "lg"
      ? "w-16 h-16 text-xl"
      : size === "sm"
        ? "w-8 h-8 text-xs"
        : "w-12 h-12 text-sm";
  const colorClass = getColorClass(worker.name);
  const initials = getInitials(worker.name);

  if (worker.photoUrl && !imgError) {
    return (
      <img
        src={worker.photoUrl}
        alt={worker.name}
        className={`${sizeClass} rounded-full object-cover border-2 border-border`}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold ${colorClass} border-2 border-border shrink-0`}
    >
      {initials || <Users className="w-4 h-4" />}
    </div>
  );
}

// ─── Edit Dialog ──────────────────────────────────────────────────────────────
interface EditDialogProps {
  worker: Worker | null;
  open: boolean;
  onClose: () => void;
}

function EditDialog({ worker, open, onClose }: EditDialogProps) {
  const updateMut = useAdminUpdateWorkerProfile();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState<UpdateWorkerProfileRequest>({
    name: "",
    phone: "",
    jobTitle: "",
    department: "",
    bio: "",
    photoUrl: "",
  });

  useEffect(() => {
    if (open && worker) {
      setForm({
        name: worker.name,
        phone: worker.phone ?? "",
        jobTitle: worker.jobTitle ?? "",
        department: worker.department ?? "",
        bio: worker.bio ?? "",
        photoUrl: worker.photoUrl ?? "",
      });
    }
  }, [open, worker]);

  function set<K extends keyof UpdateWorkerProfileRequest>(
    key: K,
    value: UpdateWorkerProfileRequest[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Veuillez sélectionner un fichier image");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("L'image ne doit pas dépasser 5 Mo");
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      set("photoUrl", dataUrl);
      toast.success("Photo chargée");
    } catch {
      toast.error("Erreur lors du chargement de la photo");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!worker) return;
    if (!form.name?.trim()) {
      toast.error("Le nom est obligatoire.");
      return;
    }
    try {
      await updateMut.mutateAsync({
        workerId: worker.id as unknown as Principal,
        req: form,
      });
      toast.success("Profil du travailleur mis à jour.");
      onClose();
    } catch {
      toast.error("Une erreur s'est produite. Réessayez.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Modifier le profil
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-1">
          {/* Photo */}
          <div className="space-y-1.5">
            <Label className="text-foreground/80 text-xs font-medium">
              Photo
            </Label>
            <div className="flex items-center gap-3">
              {worker && (
                <WorkerAvatar
                  worker={{
                    ...worker,
                    photoUrl: form.photoUrl || worker.photoUrl,
                  }}
                  size="lg"
                />
              )}
              <div className="flex-1 space-y-1.5">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  data-ocid="worker-photo-upload-btn"
                  className="w-full flex items-center justify-center gap-2 h-9 rounded-md border border-dashed border-input bg-background text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors disabled:opacity-50"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Chargement…
                    </>
                  ) : (
                    <>
                      <Upload className="w-3.5 h-3.5" />
                      Changer la photo
                    </>
                  )}
                </button>
                <Input
                  value={
                    form.photoUrl?.startsWith("data:")
                      ? ""
                      : (form.photoUrl ?? "")
                  }
                  onChange={(e) => set("photoUrl", e.target.value)}
                  placeholder="https://exemple.com/photo.jpg"
                  className="bg-background border-input text-foreground placeholder:text-muted-foreground text-xs h-8"
                  data-ocid="form-photourl"
                />
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
              aria-label="Sélectionner une photo"
            />
          </div>

          {/* Nom */}
          <div className="space-y-1.5">
            <Label
              htmlFor="w-name"
              className="text-foreground/80 text-xs font-medium"
            >
              Nom <span className="text-destructive">*</span>
            </Label>
            <Input
              id="w-name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Prénom et nom"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground"
              data-ocid="form-name"
            />
          </div>

          {/* Téléphone */}
          <div className="space-y-1.5">
            <Label
              htmlFor="w-phone"
              className="text-foreground/80 text-xs font-medium"
            >
              Téléphone
            </Label>
            <Input
              id="w-phone"
              value={form.phone ?? ""}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="+213 XX XX XX XX"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground"
              data-ocid="form-phone"
            />
          </div>

          {/* Poste */}
          <div className="space-y-1.5">
            <Label
              htmlFor="w-jobtitle"
              className="text-foreground/80 text-xs font-medium"
            >
              Poste / Fonction
            </Label>
            <Input
              id="w-jobtitle"
              value={form.jobTitle ?? ""}
              onChange={(e) => set("jobTitle", e.target.value)}
              placeholder="Ex. Technicien agricole"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground"
              data-ocid="form-jobtitle"
            />
          </div>

          {/* Département */}
          <div className="space-y-1.5">
            <Label
              htmlFor="w-dept"
              className="text-foreground/80 text-xs font-medium"
            >
              Département / Service
            </Label>
            <Input
              id="w-dept"
              value={form.department ?? ""}
              onChange={(e) => set("department", e.target.value)}
              placeholder="Ex. Irrigation"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground"
              data-ocid="form-department"
            />
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <Label
              htmlFor="w-bio"
              className="text-foreground/80 text-xs font-medium"
            >
              Biographie
            </Label>
            <Textarea
              id="w-bio"
              value={form.bio ?? ""}
              onChange={(e) => set("bio", e.target.value)}
              placeholder="Courte description..."
              rows={2}
              className="bg-background border-input text-foreground placeholder:text-muted-foreground resize-none"
              data-ocid="form-bio"
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
              data-ocid="edit-cancel-btn"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={updateMut.isPending}
              data-ocid="edit-submit-btn"
            >
              {updateMut.isPending ? "Enregistrement..." : "Enregistrer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Worker Card ──────────────────────────────────────────────────────────────
interface WorkerCardProps {
  worker: Worker;
  isAdmin: boolean;
  onEdit: (w: Worker) => void;
  onApprove: (w: Worker) => void;
  onReject: (w: Worker) => void;
  onClick: (w: Worker) => void;
}

function WorkerCard({
  worker,
  isAdmin,
  onEdit,
  onApprove,
  onReject,
  onClick,
}: WorkerCardProps) {
  const approveMut = useApproveWorker();
  const rejectMut = useRejectWorker();
  const isPending = worker.status === WorkerStatus.pending;

  return (
    <div
      className={`bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-200 group flex flex-col ${!isAdmin ? "cursor-pointer hover:shadow-md" : ""}`}
      data-ocid="worker-card"
      onClick={!isAdmin ? () => onClick(worker) : undefined}
      role={!isAdmin ? "button" : undefined}
      tabIndex={!isAdmin ? 0 : undefined}
      onKeyDown={
        !isAdmin ? (e) => e.key === "Enter" && onClick(worker) : undefined
      }
    >
      {/* Card header */}
      <div className="p-4 flex items-center gap-3">
        <WorkerAvatar worker={worker} size="md" />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-sm text-foreground truncate">
            {worker.name}
          </h3>
          {worker.jobTitle && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {worker.jobTitle}
            </p>
          )}
          {worker.department && (
            <p className="text-xs text-primary/70 truncate">
              {worker.department}
            </p>
          )}
        </div>
        <Badge
          variant="outline"
          className={`text-[10px] shrink-0 border px-1.5 py-0.5 ${STATUS_COLORS[worker.status]}`}
        >
          {STATUS_LABELS[worker.status]}
        </Badge>
      </div>

      {/* Phone (admin only) */}
      {isAdmin && worker.phone && (
        <div className="px-4 pb-2 flex items-center gap-1.5">
          <Phone className="w-3 h-3 text-muted-foreground shrink-0" />
          <span className="text-xs text-muted-foreground truncate">
            {worker.phone}
          </span>
        </div>
      )}

      {/* Admin actions */}
      {isAdmin && (
        <div className="mt-auto border-t border-border/60 px-3 py-2 flex items-center gap-1.5">
          <Button
            size="sm"
            variant="ghost"
            className="flex-1 h-7 text-xs gap-1 text-muted-foreground hover:text-foreground hover:bg-muted"
            onClick={() => onEdit(worker)}
            data-ocid="edit-worker-btn"
          >
            <Pencil className="w-3 h-3" /> Modifier
          </Button>
          {isPending && (
            <>
              <Button
                size="sm"
                variant="ghost"
                className="flex-1 h-7 text-xs gap-1 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                onClick={() => onApprove(worker)}
                disabled={approveMut.isPending}
                data-ocid="approve-worker-btn"
              >
                <Check className="w-3 h-3" /> Approuver
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="flex-1 h-7 text-xs gap-1 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                onClick={() => onReject(worker)}
                disabled={rejectMut.isPending}
                data-ocid="reject-worker-btn"
              >
                <X className="w-3 h-3" /> Rejeter
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {["a", "b", "c", "d", "e", "f"].map((k) => (
        <div
          key={k}
          className="bg-card border border-border rounded-xl overflow-hidden"
        >
          <div className="p-4 flex items-center gap-3">
            <Skeleton className="w-12 h-12 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <div className="px-4 pb-3">
            <Skeleton className="h-7 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Status filter tabs ───────────────────────────────────────────────────────
const STATUS_FILTERS = [
  { value: "all", label: "Tous" },
  { value: WorkerStatus.pending, label: "En attente" },
  { value: WorkerStatus.approved, label: "Approuvés" },
  { value: WorkerStatus.rejected, label: "Rejetés" },
];

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Travailleurs() {
  const { data: allWorkers = [], isLoading } = useListAllWorkers();
  const { data: isAdmin = false } = useIsAdmin();
  const approveMut = useApproveWorker();
  const rejectMut = useRejectWorker();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editTarget, setEditTarget] = useState<Worker | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // Non-admins only see approved workers
  const visibleWorkers = isAdmin
    ? allWorkers
    : allWorkers.filter((w) => w.status === WorkerStatus.approved);

  const filtered = visibleWorkers.filter((w) => {
    const matchSearch =
      !search.trim() ||
      w.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchStatus =
      statusFilter === "all" || w.status === (statusFilter as WorkerStatus);
    return matchSearch && matchStatus;
  });

  const pendingCount = allWorkers.filter(
    (w) => w.status === WorkerStatus.pending,
  ).length;

  function openEdit(w: Worker) {
    setEditTarget(w);
    setEditOpen(true);
  }

  async function handleApprove(w: Worker) {
    try {
      await approveMut.mutateAsync(w.id as unknown as Principal);
      toast.success(`${w.name} a été approuvé.`);
    } catch {
      toast.error("Erreur lors de l'approbation. Réessayez.");
    }
  }

  async function handleReject(w: Worker) {
    try {
      await rejectMut.mutateAsync(w.id as unknown as Principal);
      toast.success(`${w.name} a été rejeté.`);
    } catch {
      toast.error("Erreur lors du rejet. Réessayez.");
    }
  }

  function handleWorkerClick(w: Worker) {
    navigate({
      to: "/workers/$workerId",
      params: { workerId: w.id.toString() },
    });
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            Travailleurs
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {isAdmin
              ? `${allWorkers.length} travailleur${allWorkers.length !== 1 ? "s" : ""}${pendingCount > 0 ? ` · ${pendingCount} en attente d'approbation` : ""}`
              : `${visibleWorkers.length} travailleur${visibleWorkers.length !== 1 ? "s" : ""} approuvé${visibleWorkers.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        {isAdmin && pendingCount > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
            <span className="text-xs text-amber-400 font-medium">
              {pendingCount} en attente
            </span>
          </div>
        )}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom..."
            className="pl-8 h-8 text-xs bg-background border-input text-foreground placeholder:text-muted-foreground"
            data-ocid="worker-search-input"
          />
        </div>
        {isAdmin && (
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-muted border border-border">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setStatusFilter(f.value)}
                data-ocid={`filter-${f.value}`}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  statusFilter === f.value
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
        {search && (
          <Button
            size="sm"
            variant="ghost"
            className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground gap-1"
            onClick={() => setSearch("")}
            data-ocid="clear-search-btn"
          >
            <X className="w-3 h-3" /> Effacer
          </Button>
        )}
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingGrid />
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3 text-center"
          data-ocid="workers-empty"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Users className="w-8 h-8 text-primary/50" />
          </div>
          <p className="font-display font-semibold text-foreground">
            {search || statusFilter !== "all"
              ? "Aucun résultat"
              : "Aucun travailleur"}
          </p>
          <p className="text-muted-foreground text-sm max-w-xs">
            {search || statusFilter !== "all"
              ? "Aucun travailleur ne correspond à votre recherche."
              : "Aucun travailleur enregistré pour l'instant."}
          </p>
          {(search || statusFilter !== "all") && (
            <Button
              size="sm"
              variant="outline"
              className="mt-1 border-border text-foreground hover:bg-muted"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
              }}
              data-ocid="clear-filters-empty-btn"
            >
              Effacer les filtres
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((w) => (
            <WorkerCard
              key={w.id.toString()}
              worker={w}
              isAdmin={isAdmin}
              onEdit={openEdit}
              onApprove={handleApprove}
              onReject={handleReject}
              onClick={handleWorkerClick}
            />
          ))}
        </div>
      )}

      <EditDialog
        worker={editTarget}
        open={editOpen}
        onClose={() => {
          setEditOpen(false);
          setEditTarget(null);
        }}
      />
    </div>
  );
}
