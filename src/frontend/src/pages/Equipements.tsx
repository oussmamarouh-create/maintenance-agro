import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
  useCreateEquipment,
  useDeleteEquipment,
  useListEquipment,
  useUpdateEquipment,
} from "@/hooks/useApi";
import type {
  CreateEquipmentRequest,
  Equipment,
  UpdateEquipmentRequest,
} from "@/types";
import { EquipmentStatus } from "@/types";
import {
  Image,
  Loader2,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_LABELS: Record<EquipmentStatus, string> = {
  [EquipmentStatus.available]: "Disponible",
  [EquipmentStatus.inUse]: "En Utilisation",
  [EquipmentStatus.maintenance]: "Maintenance",
  [EquipmentStatus.checkedOut]: "Sorti",
};

const STATUS_COLORS: Record<EquipmentStatus, string> = {
  [EquipmentStatus.available]:
    "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  [EquipmentStatus.inUse]: "bg-primary/15 text-primary border-primary/30",
  [EquipmentStatus.maintenance]:
    "bg-amber-500/15 text-amber-400 border-amber-500/30",
  [EquipmentStatus.checkedOut]:
    "bg-purple-500/15 text-purple-400 border-purple-500/30",
};

// ─── Image compression helper ─────────────────────────────────────────────────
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

// ─── Image Upload Field ───────────────────────────────────────────────────────
interface ImageUploadFieldProps {
  value: string;
  onChange: (url: string) => void;
}

function ImageUploadField({ value, onChange }: ImageUploadFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [urlMode, setUrlMode] = useState(!value || value.startsWith("http"));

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
      onChange(dataUrl);
      setUrlMode(false);
      toast.success("Image chargée");
    } catch {
      toast.error("Erreur lors du chargement de l'image");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function handleClear() {
    onChange("");
    setUrlMode(true);
  }

  return (
    <div className="space-y-2">
      {/* Preview */}
      {value && (
        <div className="relative w-full h-36 rounded-lg overflow-hidden bg-muted border border-border group">
          <img
            src={value}
            alt="Aperçu"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <button
            type="button"
            onClick={handleClear}
            aria-label="Supprimer l'image"
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-background/80 border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/20"
          >
            <X className="w-3.5 h-3.5 text-foreground" />
          </button>
        </div>
      )}

      {/* Upload zone */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          data-ocid="image-upload-btn"
          className="flex-1 flex items-center justify-center gap-2 h-9 rounded-md border border-dashed border-input bg-background text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Chargement…
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" /> Téléverser une image
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setUrlMode((v) => !v)}
          className={`px-2.5 h-9 rounded-md border text-xs transition-colors ${
            urlMode
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border bg-background text-muted-foreground hover:text-foreground"
          }`}
          aria-label="Saisir une URL"
          title="Utiliser une URL"
        >
          URL
        </button>
      </div>

      {/* URL input */}
      {urlMode && (
        <Input
          value={value.startsWith("data:") ? "" : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://exemple.com/image.jpg"
          className="bg-background border-input text-foreground placeholder:text-muted-foreground text-xs h-8"
          data-ocid="form-imageurl"
        />
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
        aria-label="Sélectionner une image"
      />
    </div>
  );
}

// ─── Form state ───────────────────────────────────────────────────────────────
interface FormState {
  name: string;
  category: string;
  status: EquipmentStatus;
  description: string;
  imageUrl: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  category: "",
  status: EquipmentStatus.available,
  description: "",
  imageUrl: "",
};

function toFormState(eq: Equipment): FormState {
  return {
    name: eq.name,
    category: eq.category,
    status: eq.status,
    description: eq.description,
    imageUrl: eq.imageUrl,
  };
}

// ─── Equipment form dialog ────────────────────────────────────────────────────
interface EquipmentFormProps {
  open: boolean;
  editing: Equipment | null;
  onClose: () => void;
  onSaved: () => void;
}

function EquipmentForm({
  open,
  editing,
  onClose,
  onSaved,
}: EquipmentFormProps) {
  const createMut = useCreateEquipment();
  const updateMut = useUpdateEquipment();
  const [form, setForm] = useState<FormState>(
    editing ? toFormState(editing) : EMPTY_FORM,
  );

  useEffect(() => {
    if (open) {
      setForm(editing ? toFormState(editing) : EMPTY_FORM);
    }
  }, [editing, open]);

  const isLoading = createMut.isPending || updateMut.isPending;
  const isEdit = !!editing;

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Le nom est obligatoire.");
      return;
    }
    try {
      if (isEdit) {
        const req: UpdateEquipmentRequest = {
          id: editing!.id,
          name: form.name.trim(),
          category: form.category.trim(),
          status: form.status,
          description: form.description.trim(),
          imageUrl: form.imageUrl,
        };
        await updateMut.mutateAsync(req);
        toast.success("Équipement mis à jour.");
      } else {
        const req: CreateEquipmentRequest = {
          name: form.name.trim(),
          category: form.category.trim(),
          status: form.status,
          description: form.description.trim(),
          imageUrl: form.imageUrl,
        };
        await createMut.mutateAsync(req);
        toast.success("Équipement ajouté.");
      }
      onSaved();
      onClose();
    } catch {
      toast.error("Une erreur s'est produite. Réessayez.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            {isEdit ? "Modifier l'équipement" : "Ajouter un équipement"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-1">
          {/* Nom */}
          <div className="space-y-1.5">
            <Label
              htmlFor="eq-name"
              className="text-foreground/80 text-xs font-medium"
            >
              Nom <span className="text-destructive">*</span>
            </Label>
            <Input
              id="eq-name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Ex. Projecteur Epson"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground"
              data-ocid="form-name"
            />
          </div>

          {/* Catégorie */}
          <div className="space-y-1.5">
            <Label
              htmlFor="eq-category"
              className="text-foreground/80 text-xs font-medium"
            >
              Catégorie
            </Label>
            <Input
              id="eq-category"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              placeholder="Ex. Audiovisuel"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground"
              data-ocid="form-category"
            />
          </div>

          {/* Statut */}
          <div className="space-y-1.5">
            <Label className="text-foreground/80 text-xs font-medium">
              Statut
            </Label>
            <Select
              value={form.status}
              onValueChange={(v) => set("status", v as EquipmentStatus)}
            >
              <SelectTrigger
                className="bg-background border-input text-foreground"
                data-ocid="form-status"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {Object.values(EquipmentStatus).map((s) => (
                  <SelectItem key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label
              htmlFor="eq-desc"
              className="text-foreground/80 text-xs font-medium"
            >
              Description
            </Label>
            <Textarea
              id="eq-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Description optionnelle..."
              rows={2}
              className="bg-background border-input text-foreground placeholder:text-muted-foreground resize-none"
              data-ocid="form-description"
            />
          </div>

          {/* Image upload */}
          <div className="space-y-1.5">
            <Label className="text-foreground/80 text-xs font-medium">
              Image
            </Label>
            <ImageUploadField
              value={form.imageUrl}
              onChange={(url) => set("imageUrl", url)}
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
              data-ocid="form-cancel"
            >
              Annuler
            </Button>
            <Button type="submit" disabled={isLoading} data-ocid="form-submit">
              {isLoading
                ? isEdit
                  ? "Mise à jour..."
                  : "Ajout..."
                : isEdit
                  ? "Enregistrer"
                  : "Ajouter"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Equipment card ───────────────────────────────────────────────────────────
interface EquipmentCardProps {
  eq: Equipment;
  onEdit: (eq: Equipment) => void;
  onDelete: (eq: Equipment) => void;
}

function EquipmentCard({ eq, onEdit, onDelete }: EquipmentCardProps) {
  return (
    <div
      className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-all duration-200 group flex flex-col"
      data-ocid="equipment-card"
    >
      {eq.imageUrl ? (
        <div className="h-32 overflow-hidden bg-muted">
          <img
            src={eq.imageUrl}
            alt={eq.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      ) : (
        <div className="h-20 bg-muted/50 flex items-center justify-center">
          <Image className="w-8 h-8 text-muted-foreground/30" />
        </div>
      )}

      <div className="p-3 flex flex-col flex-1 gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-sm text-foreground truncate min-w-0 flex-1">
            {eq.name}
          </h3>
          <Badge
            variant="outline"
            className={`text-[10px] shrink-0 border px-1.5 py-0.5 ${STATUS_COLORS[eq.status]}`}
          >
            {STATUS_LABELS[eq.status]}
          </Badge>
        </div>

        {eq.category && (
          <p className="text-xs text-muted-foreground truncate">
            {eq.category}
          </p>
        )}

        {eq.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed flex-1">
            {eq.description}
          </p>
        )}

        <div className="flex items-center gap-1.5 pt-1 mt-auto border-t border-border/60">
          <Button
            size="sm"
            variant="ghost"
            className="flex-1 h-7 text-xs gap-1.5 text-muted-foreground hover:text-foreground hover:bg-muted"
            onClick={() => onEdit(eq)}
            data-ocid="edit-equipment-btn"
          >
            <Pencil className="w-3 h-3" />
            Modifier
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="flex-1 h-7 text-xs gap-1.5 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
            onClick={() => onDelete(eq)}
            data-ocid="delete-equipment-btn"
          >
            <Trash2 className="w-3 h-3" />
            Supprimer
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Loading skeleton grid ────────────────────────────────────────────────────
function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {["a", "b", "c", "d", "e", "f"].map((k) => (
        <div
          key={k}
          className="bg-card border border-border rounded-lg overflow-hidden"
        >
          <Skeleton className="h-20 w-full rounded-none" />
          <div className="p-3 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-7 w-full mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Equipements() {
  const { data: allEquipment = [], isLoading } = useListEquipment();
  const deleteMut = useDeleteEquipment();

  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Equipment | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Equipment | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(allEquipment.map((e) => e.category).filter(Boolean));
    return Array.from(cats).sort();
  }, [allEquipment]);

  const filtered = useMemo(() => {
    let list = allEquipment;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((e) => e.name.toLowerCase().includes(q));
    }
    if (catFilter !== "all")
      list = list.filter((e) => e.category === catFilter);
    if (statusFilter !== "all")
      list = list.filter((e) => e.status === (statusFilter as EquipmentStatus));
    return list;
  }, [allEquipment, search, catFilter, statusFilter]);

  function openAdd() {
    setEditTarget(null);
    setFormOpen(true);
  }
  function openEdit(eq: Equipment) {
    setEditTarget(eq);
    setFormOpen(true);
  }
  function closeForm() {
    setFormOpen(false);
    setEditTarget(null);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" supprimé.`);
    } catch {
      toast.error("Échec de la suppression. Réessayez.");
    } finally {
      setDeleteTarget(null);
    }
  }

  const hasFilters =
    search.trim() !== "" || catFilter !== "all" || statusFilter !== "all";

  function clearFilters() {
    setSearch("");
    setCatFilter("all");
    setStatusFilter("all");
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            Équipements
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {allEquipment.length} équipement
            {allEquipment.length !== 1 ? "s" : ""} enregistré
            {allEquipment.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          size="sm"
          className="gap-1.5 shrink-0"
          onClick={openAdd}
          data-ocid="add-equipment-btn"
        >
          <Plus className="w-4 h-4" />
          Ajouter Équipement
        </Button>
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom..."
            className="pl-8 h-8 text-xs bg-background border-input text-foreground placeholder:text-muted-foreground"
            data-ocid="search-input"
          />
        </div>

        <Select value={catFilter} onValueChange={setCatFilter}>
          <SelectTrigger
            className="h-8 w-[150px] text-xs bg-background border-input text-foreground"
            data-ocid="filter-category"
          >
            <SelectValue placeholder="Catégorie" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all" className="text-xs">
              Toutes catégories
            </SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} className="text-xs">
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger
            className="h-8 w-[150px] text-xs bg-background border-input text-foreground"
            data-ocid="filter-status"
          >
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            <SelectItem value="all" className="text-xs">
              Tous les statuts
            </SelectItem>
            {Object.values(EquipmentStatus).map((s) => (
              <SelectItem key={s} value={s} className="text-xs">
                {STATUS_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            size="sm"
            variant="ghost"
            className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground gap-1"
            onClick={clearFilters}
            data-ocid="clear-filters-btn"
          >
            <X className="w-3 h-3" />
            Effacer
          </Button>
        )}
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingGrid />
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3 text-center"
          data-ocid="equipment-empty"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Package className="w-8 h-8 text-primary/50" />
          </div>
          <p className="font-display font-semibold text-foreground">
            {hasFilters ? "Aucun résultat" : "Aucun équipement"}
          </p>
          <p className="text-muted-foreground text-sm max-w-xs">
            {hasFilters
              ? "Aucun équipement ne correspond à vos filtres."
              : "Commencez par ajouter votre premier équipement à l'inventaire."}
          </p>
          {hasFilters ? (
            <Button
              size="sm"
              variant="outline"
              className="mt-1 border-border text-foreground hover:bg-muted"
              onClick={clearFilters}
              data-ocid="clear-filters-empty-btn"
            >
              Effacer les filtres
            </Button>
          ) : (
            <Button
              size="sm"
              className="mt-1"
              onClick={openAdd}
              data-ocid="add-first-equipment-btn"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Ajouter un équipement
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((eq) => (
            <EquipmentCard
              key={eq.id.toString()}
              eq={eq}
              onEdit={openEdit}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <EquipmentForm
        open={formOpen}
        editing={editTarget}
        onClose={closeForm}
        onSaved={() => {}}
      />

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">
              Supprimer l'équipement ?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Vous êtes sur le point de supprimer{" "}
              <span className="font-medium text-foreground">
                "{deleteTarget?.name}"
              </span>
              . Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="border-border text-foreground hover:bg-muted"
              data-ocid="delete-cancel-btn"
            >
              Annuler
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
              disabled={deleteMut.isPending}
              data-ocid="delete-confirm-btn"
            >
              {deleteMut.isPending ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
