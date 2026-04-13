import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useDashboardStats,
  useGetMyWorkerProfile,
  useIsAdmin,
  useUpdateMyWorkerProfile,
} from "@/hooks/useApi";
import { imageFileToDataUrl } from "@/lib/imageUtils";
import type { DashboardStats, UpdateWorkerProfileRequest } from "@/types";
import {
  AlertCircle,
  Calendar,
  Camera,
  CheckCircle2,
  Edit3,
  Globe,
  HardHat,
  Loader2,
  Moon,
  Package,
  Phone,
  Shield,
  Upload,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ---------- stat tile ----------
interface StatTileProps {
  icon: React.ElementType;
  label: string;
  value: number | string;
  ocid: string;
}
function StatTile({ icon: Icon, label, value, ocid }: StatTileProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-1.5 bg-muted/40 rounded-lg p-4 stat-card transition-smooth hover:bg-muted/60"
      data-ocid={ocid}
    >
      <Icon className="w-5 h-5 text-primary" />
      <span className="font-display font-bold text-xl text-foreground leading-none">
        {value}
      </span>
      <span className="text-[11px] text-muted-foreground text-center">
        {label}
      </span>
    </div>
  );
}

// ---------- row item ----------
interface InfoRowProps {
  label: string;
  value: React.ReactNode;
}
function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground text-right max-w-[55%] break-words">
        {value}
      </span>
    </div>
  );
}

// ---------- section card ----------
interface SectionCardProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  ocid?: string;
}
function SectionCard({ icon: Icon, title, children, ocid }: SectionCardProps) {
  return (
    <Card className="bg-card border-border overflow-hidden" data-ocid={ocid}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <Icon className="w-4 h-4 text-primary shrink-0" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          {title}
        </h3>
      </div>
      <div className="divide-y divide-border">{children}</div>
    </Card>
  );
}

// ---------- stats ----------
function StatsSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-24 rounded-lg" />
      ))}
    </div>
  );
}

function AppStats({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid grid-cols-3 gap-3" data-ocid="stats-grid">
      <StatTile
        icon={Package}
        label="Équipements"
        value={Number(stats.totalEquipment)}
        ocid="stat-equipment"
      />
      <StatTile
        icon={Calendar}
        label="Réservations"
        value={Number(stats.activeBookings)}
        ocid="stat-bookings"
      />
      <StatTile
        icon={Wrench}
        label="Maintenances"
        value={Number(stats.pendingMaintenance)}
        ocid="stat-maintenance"
      />
    </div>
  );
}

// ---------- edit profile form ----------
interface EditProfileFormProps {
  /** Current saved values — passed fresh each render from parent query data */
  currentName: string;
  currentPhone: string;
  currentJobTitle: string;
  currentDepartment: string;
  currentBio: string;
  currentPhotoUrl: string;
  onClose: () => void;
  /** When true, hides the close/cancel buttons (used for forced first-time setup) */
  isSetup?: boolean;
}

function EditProfileForm({
  currentName,
  currentPhone,
  currentJobTitle,
  currentDepartment,
  currentBio,
  currentPhotoUrl,
  onClose,
  isSetup = false,
}: EditProfileFormProps) {
  const [name, setName] = useState(currentName);
  const [phone, setPhone] = useState(currentPhone);
  const [jobTitle, setJobTitle] = useState(currentJobTitle);
  const [department, setDepartment] = useState(currentDepartment);
  const [bio, setBio] = useState(currentBio);
  const [photoPreview, setPhotoPreview] = useState(currentPhotoUrl || "");
  const [photoDataUrl, setPhotoDataUrl] = useState(currentPhotoUrl || "");
  const [photoUploading, setPhotoUploading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateProfile = useUpdateMyWorkerProfile();

  // Sync form fields if parent data changes (e.g. after invalidate+refetch)
  // but only when not actively saving (saveSuccess guards this)
  useEffect(() => {
    if (saveSuccess) return;
    setName(currentName);
    setPhone(currentPhone);
    setJobTitle(currentJobTitle);
    setDepartment(currentDepartment);
    setBio(currentBio);
    setPhotoPreview(currentPhotoUrl || "");
    setPhotoDataUrl(currentPhotoUrl || "");
  }, [
    saveSuccess,
    currentName,
    currentPhone,
    currentJobTitle,
    currentDepartment,
    currentBio,
    currentPhotoUrl,
  ]);

  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("L'image ne doit pas dépasser 5 Mo.");
      return;
    }
    setPhotoUploading(true);
    try {
      const dataUrl = await imageFileToDataUrl(file);
      setPhotoPreview(dataUrl);
      setPhotoDataUrl(dataUrl);
    } catch {
      toast.error("Impossible de traiter l'image.");
    } finally {
      setPhotoUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      toast.error("Le nom complet est obligatoire.");
      return;
    }
    const req: UpdateWorkerProfileRequest = {
      name: trimmedName,
      phone: phone.trim() || undefined,
      jobTitle: jobTitle.trim() || undefined,
      department: department.trim() || undefined,
      bio: bio.trim() || undefined,
      photoUrl: photoDataUrl || undefined,
    };
    try {
      await updateProfile.mutateAsync(req);
      setSaveSuccess(true);
      toast.success("Profil mis à jour avec succès ✓");
      setTimeout(() => {
        setSaveSuccess(false);
        onClose();
      }, 1200);
    } catch {
      toast.error(
        "Erreur lors de la mise à jour du profil. Veuillez réessayer.",
      );
    }
  }

  return (
    <Card
      className="bg-card border-border overflow-hidden"
      data-ocid="edit-profile-card"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Edit3 className="w-4 h-4 text-primary shrink-0" />
          <h3 className="font-display font-semibold text-sm text-foreground">
            {isSetup ? "Créer votre profil" : "Modifier mon profil"}
          </h3>
        </div>
        {!isSetup && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-muted/60 transition-colors text-muted-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <form onSubmit={handleSave} className="px-4 py-4 space-y-4">
        {/* Photo */}
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            className="relative w-20 h-20 rounded-full overflow-hidden bg-muted/50 border-2 border-dashed border-border flex items-center justify-center hover:border-primary/60 transition-colors"
            onClick={() => !photoUploading && fileInputRef.current?.click()}
            aria-label="Changer la photo de profil"
            data-ocid="edit-photo-btn"
          >
            {photoPreview ? (
              <>
                <img
                  src={photoPreview}
                  alt={name || "Aperçu du profil"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Camera className="w-5 h-5 text-white" />
                </div>
              </>
            ) : photoUploading ? (
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            ) : (
              <Camera className="w-7 h-7 text-muted-foreground" />
            )}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors"
            disabled={photoUploading}
          >
            <Upload className="w-3.5 h-3.5" />
            {photoPreview ? "Changer la photo" : "Ajouter une photo"}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </div>

        {/* Name — required, prominent */}
        <div className="space-y-1.5">
          <Label
            htmlFor="edit-name"
            className="text-sm font-semibold text-foreground flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-primary" />
            Nom complet <span className="text-destructive ml-0.5">*</span>
          </Label>
          <Input
            id="edit-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Entrez votre nom complet"
            required
            autoFocus={isSetup}
            className="bg-background border-input focus-visible:ring-primary/50 text-foreground font-medium"
            data-ocid="edit-name-input"
          />
          {!name.trim() && (
            <p className="text-xs text-destructive flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Ce champ est obligatoire
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <Label
            htmlFor="edit-phone"
            className="text-sm font-medium text-foreground flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-primary" />
            Identifiant de contact
          </Label>
          <Input
            id="edit-phone"
            type="tel"
            placeholder="ex. +213 555 123 456"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-background border-input"
            data-ocid="edit-phone-input"
          />
        </div>

        {/* Job title */}
        <div className="space-y-1.5">
          <Label
            htmlFor="edit-jobtitle"
            className="text-sm font-medium text-muted-foreground"
          >
            Poste
          </Label>
          <Input
            id="edit-jobtitle"
            placeholder="ex. Technicien de maintenance"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="bg-background border-input"
            data-ocid="edit-jobtitle-input"
          />
        </div>

        {/* Department */}
        <div className="space-y-1.5">
          <Label
            htmlFor="edit-department"
            className="text-sm font-medium text-muted-foreground"
          >
            Département
          </Label>
          <Input
            id="edit-department"
            placeholder="ex. Production"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="bg-background border-input"
            data-ocid="edit-department-input"
          />
        </div>

        {/* Bio */}
        <div className="space-y-1.5">
          <Label
            htmlFor="edit-bio"
            className="text-sm font-medium text-muted-foreground"
          >
            Bio
          </Label>
          <Textarea
            id="edit-bio"
            placeholder="Quelques mots sur vous…"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="bg-background border-input resize-none"
            data-ocid="edit-bio-input"
          />
        </div>

        <div className="flex gap-2 pt-1">
          {!isSetup && (
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="edit-cancel-btn"
            >
              Annuler
            </Button>
          )}
          <Button
            type="submit"
            className={isSetup ? "w-full" : "flex-1"}
            disabled={updateProfile.isPending || !name.trim() || saveSuccess}
            data-ocid="edit-save-btn"
          >
            {updateProfile.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                Enregistrement…
              </>
            ) : saveSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-1.5 text-green-400" />
                Enregistré
              </>
            ) : isSetup ? (
              "Créer mon profil"
            ) : (
              "Enregistrer"
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}

// ---------- no-name banner ----------
interface NoNameBannerProps {
  onOpenEdit: () => void;
}
function NoNameBanner({ onOpenEdit }: NoNameBannerProps) {
  return (
    <div
      className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3"
      data-ocid="no-name-banner"
      role="alert"
    >
      <AlertCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground">
          Veuillez définir votre nom
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Votre profil n'a pas encore de nom complet. Complétez-le pour que vos
          collègues puissent vous identifier.
        </p>
      </div>
      <Button
        size="sm"
        variant="outline"
        className="shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={onOpenEdit}
        data-ocid="no-name-set-btn"
      >
        Définir
      </Button>
    </div>
  );
}

// ---------- main page ----------
export default function Profil() {
  const [editOpen, setEditOpen] = useState(false);
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: isAdmin } = useIsAdmin();
  const { data: workerProfile, isLoading: profileLoading } =
    useGetMyWorkerProfile();

  // Auto-open edit form when profile has no name
  const hasNoName =
    !profileLoading &&
    workerProfile !== undefined &&
    !workerProfile?.name?.trim();
  useEffect(() => {
    if (hasNoName) setEditOpen(true);
  }, [hasNoName]);

  const rawName = workerProfile?.name?.trim();
  const hasName = !!rawName;
  const displayName = rawName || (isAdmin ? "Administrateur" : "Utilisateur");
  const roleLabel = isAdmin ? "Administrateur" : "Employé";
  const initials = displayName
    .split(" ")
    .map((w: string) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const photoUrl = workerProfile?.photoUrl;

  // For "setup mode": profile exists but name is blank
  const isSetupMode = workerProfile !== undefined && !hasName && editOpen;

  // Show skeleton only while loading for the very first time
  if (profileLoading && !workerProfile) {
    return (
      <div className="space-y-5 max-w-2xl animate-fade-in">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-40 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-2xl animate-fade-in">
      {/* ---- Page title ---- */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Profil
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Informations du compte et paramètres de l'application
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setEditOpen((v) => !v)}
          className="gap-1.5 shrink-0"
          data-ocid="edit-profile-toggle-btn"
        >
          <Edit3 className="w-3.5 h-3.5" />
          {editOpen ? "Fermer" : "Modifier"}
        </Button>
      </div>

      {/* ---- No-name alert banner (only when profile exists but name is missing) ---- */}
      {!profileLoading && !hasName && workerProfile && !editOpen && (
        <NoNameBanner onOpenEdit={() => setEditOpen(true)} />
      )}

      {/* ---- Avatar + name ---- */}
      <Card className="bg-card border-border p-5" data-ocid="profile-hero-card">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-primary/20 border-2 border-primary/40 flex items-center justify-center shrink-0">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-primary font-display font-bold text-xl select-none">
                {initials}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display font-bold text-lg text-foreground leading-tight">
                {hasName ? (
                  rawName
                ) : (
                  <span className="text-muted-foreground italic text-base">
                    Nom non défini
                  </span>
                )}
              </h2>
              {!hasName && (
                <button
                  type="button"
                  onClick={() => setEditOpen(true)}
                  className="text-xs text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                  data-ocid="inline-set-name-link"
                >
                  Définir
                </button>
              )}
            </div>
            {workerProfile?.jobTitle && (
              <p className="text-muted-foreground text-xs mt-0.5">
                {workerProfile.jobTitle}
              </p>
            )}
            {workerProfile?.department && (
              <p className="text-muted-foreground text-xs">
                {workerProfile.department}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <Badge
                variant="outline"
                className="text-[11px] border-primary/30 text-primary bg-primary/10 gap-1"
                data-ocid="role-badge"
              >
                <Shield className="w-3 h-3" />
                {roleLabel}
              </Badge>
              <Badge
                variant="outline"
                className="text-[11px] border-border text-muted-foreground gap-1"
              >
                <HardHat className="w-3 h-3" />
                MA
              </Badge>
            </div>
            {workerProfile?.bio && (
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">
                {workerProfile.bio}
              </p>
            )}
          </div>
        </div>

        {/* Contact info row */}
        {(workerProfile?.phone || workerProfile?.department) && (
          <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-4">
            {workerProfile?.phone && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Phone className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground font-medium">
                  {workerProfile.phone}
                </span>
              </div>
            )}
            {workerProfile?.department && (
              <div className="text-xs text-muted-foreground">
                <span className="text-foreground font-medium">🏢 </span>
                {workerProfile.department}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* ---- Edit profile form (inline) — always shown when editOpen, even if profile is null ---- */}
      {editOpen && (
        <EditProfileForm
          currentName={workerProfile?.name ?? ""}
          currentPhone={workerProfile?.phone ?? ""}
          currentJobTitle={workerProfile?.jobTitle ?? ""}
          currentDepartment={workerProfile?.department ?? ""}
          currentBio={workerProfile?.bio ?? ""}
          currentPhotoUrl={workerProfile?.photoUrl ?? ""}
          onClose={() => setEditOpen(false)}
          isSetup={isSetupMode}
        />
      )}

      {/* ---- Paramètres ---- */}
      <SectionCard icon={User} title="Paramètres" ocid="section-settings">
        <InfoRow
          label="Thème"
          value={
            <span className="flex items-center gap-1.5 justify-end">
              <Moon className="w-3.5 h-3.5 text-primary" />
              Sombre (Firefox)
            </span>
          }
        />
        <InfoRow
          label="Langue"
          value={
            <span className="flex items-center gap-1.5 justify-end">
              <Globe className="w-3.5 h-3.5 text-primary" />
              Français
            </span>
          }
        />
        <InfoRow label="Rôle" value={roleLabel} />
      </SectionCard>

      {/* ---- Statistiques ---- */}
      <div data-ocid="section-stats">
        <div className="flex items-center gap-2 mb-2 px-1">
          <Package className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-sm text-foreground">
            Statistiques
          </h3>
        </div>
        {statsLoading || !stats ? (
          <StatsSkeleton />
        ) : (
          <AppStats stats={stats} />
        )}
      </div>

      <Separator className="bg-border" />
    </div>
  );
}
