import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegisterWorker, useUpdateMyWorkerProfile } from "@/hooks/useApi";
import { imageFileToDataUrl } from "@/lib/imageUtils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Camera,
  CheckCircle2,
  Loader2,
  Phone,
  Upload,
  UserPlus,
  Wrench,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ---------- Microsoft colored icon ----------
function MicrosoftIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 21 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Microsoft"
    >
      <title>Microsoft</title>
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  );
}

// ---------- Google colored G icon ----------
function GoogleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Google"
    >
      <title>Google</title>
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

// ---------- Phone info modal ----------
interface PhoneInfoModalProps {
  onConfirm: () => void;
  onClose: () => void;
}
function PhoneInfoModal({ onConfirm, onClose }: PhoneInfoModalProps) {
  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-transparent border-none max-w-none w-full h-full m-0"
      aria-label="Connexion par numéro de téléphone"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Fermer le modal"
      />
      {/* Panel */}
      <div className="relative w-full max-w-sm rounded-2xl bg-card border border-border p-6 space-y-4 shadow-2xl z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
              <Phone className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-display font-bold text-base text-foreground">
              Connexion par téléphone
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-muted/60 transition-colors text-muted-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          La connexion par numéro de téléphone utilise notre système d'identité
          sécurisé.{" "}
          <strong className="text-foreground">
            Vous serez redirigé vers la page d'authentification
          </strong>{" "}
          où vous pourrez vous connecter en toute sécurité.
        </p>
        <div className="rounded-lg bg-primary/10 border border-primary/20 px-3 py-2.5 text-xs text-primary/80 leading-relaxed">
          🔒 Vos données sont protégées par le système d'identité Internet
          Computer — aucun mot de passe requis.
        </div>
        <div className="flex gap-2 pt-1">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            data-ocid="phone-modal-cancel"
          >
            Annuler
          </Button>
          <Button
            className="flex-1"
            onClick={onConfirm}
            data-ocid="phone-modal-confirm"
          >
            Continuer
          </Button>
        </div>
      </div>
    </dialog>
  );
}

export default function Signup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const registerWorker = useRegisterWorker();
  const updateProfile = useUpdateMyWorkerProfile();

  const isLoggedIn = loginStatus === "success";
  const isPending = registerWorker.isPending || updateProfile.isPending;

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

  function removePhoto() {
    setPhotoPreview(null);
    setPhotoDataUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await registerWorker.mutateAsync({ name: name.trim() });
      const hasExtras = phone || jobTitle || department || photoDataUrl;
      if (hasExtras) {
        await updateProfile.mutateAsync({
          name: name.trim(),
          phone: phone || undefined,
          jobTitle: jobTitle || undefined,
          department: department || undefined,
          photoUrl: photoDataUrl || undefined,
          bio: undefined,
        });
      }
      setSubmitted(true);
    } catch {
      toast.error("Erreur lors de l'inscription. Veuillez réessayer.");
    }
  }

  /* ── Success screen ─────────────────────────────────────────── */
  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card
          className="max-w-sm w-full bg-card border-border p-8 text-center space-y-5 shadow-elevated"
          data-ocid="signup-success"
        >
          <div className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Inscription soumise !
            </h2>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Votre demande est{" "}
              <strong className="text-foreground">
                en attente d'approbation
              </strong>
              . Un administrateur examinera votre demande et vous accordera
              l'accès.
            </p>
          </div>
          <div className="rounded-lg bg-yellow-400/10 border border-yellow-400/20 px-4 py-3 text-xs text-yellow-300/80">
            Rechargez la page une fois approuvé pour accéder à l'application.
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate({ to: "/" })}
            data-ocid="signup-back-btn"
          >
            Retour à l'accueil
          </Button>
        </Card>
      </div>
    );
  }

  /* ── Landing / login screen ─────────────────────────────────── */
  if (!isLoggedIn && !showRegisterForm) {
    return (
      <>
        {showPhoneModal && (
          <PhoneInfoModal
            onConfirm={() => {
              setShowPhoneModal(false);
              login();
            }}
            onClose={() => setShowPhoneModal(false)}
          />
        )}

        <div
          className="min-h-screen flex flex-col"
          style={{ background: "oklch(0.1 0.035 244)" }}
          data-ocid="login-screen"
        >
          {/* Top decoration */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-10"
              style={{ background: "oklch(0.58 0.155 258)" }}
            />
            <div
              className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full opacity-10"
              style={{ background: "oklch(0.58 0.155 258)" }}
            />
          </div>

          {/* Main content */}
          <div className="relative flex-1 flex flex-col items-center justify-center px-5 py-12 text-center">
            {/* Logo mark */}
            <div className="mb-6">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl mx-auto"
                style={{ background: "oklch(0.58 0.155 258)" }}
              >
                <Wrench className="w-10 h-10 text-white" />
              </div>
            </div>

            {/* Brand name */}
            <div className="mb-2 space-y-0">
              <h1
                className="font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight"
                style={{ color: "oklch(0.92 0.008 244)" }}
              >
                MAINTENANCE
              </h1>
              <h1
                className="font-display font-black text-3xl sm:text-4xl tracking-[0.2em] leading-tight"
                style={{ color: "oklch(0.58 0.155 258)" }}
              >
                AGRO
              </h1>
            </div>

            {/* Tagline */}
            <p
              className="text-sm max-w-xs leading-relaxed mb-10 mt-3"
              style={{ color: "oklch(0.56 0.02 244)" }}
            >
              Gestion professionnelle de vos équipements agricoles — inventaire,
              réservations et maintenance.
            </p>

            {/* Login options card */}
            <div
              className="w-full max-w-xs rounded-2xl border p-5 space-y-3"
              style={{
                background: "oklch(0.15 0.035 244)",
                borderColor: "oklch(0.26 0.025 244)",
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-wider mb-4"
                style={{ color: "oklch(0.56 0.02 244)" }}
              >
                Choisissez votre méthode de connexion
              </p>

              {/* Microsoft */}
              <button
                type="button"
                onClick={() => login()}
                className="w-full h-11 rounded-xl flex items-center gap-3 px-4 font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                style={{ background: "#ffffff", color: "#1a1a1a" }}
                data-ocid="login-microsoft-btn"
              >
                <MicrosoftIcon size={18} />
                Continuer avec Microsoft
              </button>

              {/* Google */}
              <button
                type="button"
                onClick={() => login()}
                className="w-full h-11 rounded-xl flex items-center gap-3 px-4 font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                style={{
                  background: "#ffffff",
                  color: "#1a1a1a",
                  border: "1px solid #e0e0e0",
                }}
                data-ocid="login-google-btn"
              >
                <GoogleIcon size={18} />
                Continuer avec Google
              </button>

              {/* Divider */}
              <div className="flex items-center gap-2 py-1">
                <div
                  className="flex-1 h-px"
                  style={{ background: "oklch(0.26 0.025 244)" }}
                />
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.56 0.02 244)" }}
                >
                  ou
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: "oklch(0.26 0.025 244)" }}
                />
              </div>

              {/* Phone */}
              <button
                type="button"
                onClick={() => setShowPhoneModal(true)}
                className="w-full h-11 rounded-xl flex items-center gap-3 px-4 font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                style={{
                  background: "oklch(0.2 0.03 244)",
                  color: "oklch(0.92 0.008 244)",
                  border: "1px solid oklch(0.26 0.025 244)",
                }}
                data-ocid="login-phone-btn"
              >
                <Phone
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(0.58 0.155 258)" }}
                />
                Continuer avec un numéro de téléphone
              </button>

              {/* New account */}
              <button
                type="button"
                onClick={() => {
                  login();
                  setShowRegisterForm(true);
                }}
                className="w-full h-11 rounded-xl flex items-center gap-3 px-4 font-bold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.58 0.155 258), oklch(0.65 0.17 162))",
                  color: "#ffffff",
                }}
                data-ocid="login-register-btn"
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                Créer un nouveau compte
              </button>
            </div>

            {/* Feature chips */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {[
                "📦 Inventaire",
                "📅 Réservations",
                "🔧 Maintenance",
                "👥 Équipe",
              ].map((f) => (
                <span
                  key={f}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "oklch(0.15 0.035 244)",
                    color: "oklch(0.56 0.02 244)",
                    border: "1px solid oklch(0.26 0.025 244)",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div
            className="relative border-t py-4 text-center"
            style={{ borderColor: "oklch(0.26 0.025 244)" }}
          >
            <p className="text-xs" style={{ color: "oklch(0.45 0.015 244)" }}>
              © {new Date().getFullYear()} MAINTENANCE AGRO. Tous droits
              réservés.
            </p>
          </div>
        </div>
      </>
    );
  }

  /* ── Registration form (after login) ───────────────────────── */
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-sm w-full space-y-6">
        {/* Brand */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto shadow-md">
            <Wrench className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
              MAINTENANCE AGRO
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Demandez l'accès à l'application
            </p>
          </div>
        </div>

        {/* Form card */}
        <Card
          className="bg-card border-border p-6 shadow-elevated"
          data-ocid="signup-card"
        >
          {!isLoggedIn ? (
            <div className="space-y-4 text-center">
              <p className="text-sm text-muted-foreground">
                Connectez-vous d'abord avec votre identité Internet pour
                soumettre votre demande d'accès.
              </p>
              <Button
                className="w-full"
                onClick={() => login()}
                data-ocid="signup-login-btn"
              >
                Se connecter
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Photo upload */}
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  className="relative w-20 h-20 rounded-full overflow-hidden bg-muted/50 border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary/60 transition-colors"
                  onClick={() =>
                    !photoUploading && fileInputRef.current?.click()
                  }
                  aria-label="Choisir une photo de profil"
                  data-ocid="photo-upload-area"
                >
                  {photoPreview ? (
                    <>
                      <img
                        src={photoPreview}
                        alt="Aperçu"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removePhoto();
                        }}
                        className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-destructive flex items-center justify-center"
                        aria-label="Supprimer la photo"
                      >
                        <X className="w-3 h-3 text-destructive-foreground" />
                      </button>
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
                  data-ocid="photo-upload-btn"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {photoPreview
                    ? "Changer la photo"
                    : "Ajouter une photo (optionnel)"}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                  data-ocid="photo-file-input"
                />
                {photoUploading && (
                  <p className="text-xs text-muted-foreground animate-pulse">
                    Traitement en cours…
                  </p>
                )}
              </div>

              {/* Name — required */}
              <div className="space-y-1.5">
                <Label htmlFor="worker-name" className="text-sm font-medium">
                  Nom complet <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="worker-name"
                  type="text"
                  placeholder="ex. Ahmed Benali"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-background border-input"
                  data-ocid="signup-name-input"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="worker-phone"
                  className="text-sm font-medium text-foreground"
                >
                  Numéro de téléphone{" "}
                  <span className="text-xs text-muted-foreground">
                    (optionnel)
                  </span>
                </Label>
                <Input
                  id="worker-phone"
                  type="tel"
                  placeholder="ex. +213 555 123 456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-background border-input"
                  data-ocid="signup-phone-input"
                />
              </div>

              {/* Job title */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="worker-jobtitle"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Poste <span className="text-xs">(optionnel)</span>
                </Label>
                <Input
                  id="worker-jobtitle"
                  type="text"
                  placeholder="ex. Technicien de maintenance"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="bg-background border-input"
                  data-ocid="signup-jobtitle-input"
                />
              </div>

              {/* Department */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="worker-department"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Département <span className="text-xs">(optionnel)</span>
                </Label>
                <Input
                  id="worker-department"
                  type="text"
                  placeholder="ex. Production"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="bg-background border-input"
                  data-ocid="signup-department-input"
                />
              </div>

              {/* Role info */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-muted-foreground">
                  Rôle demandé
                </Label>
                <div className="rounded-lg bg-muted/40 border border-border px-3 py-2.5 text-sm text-muted-foreground">
                  Employé (sujet à approbation)
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isPending || !name.trim() || photoUploading}
                data-ocid="signup-submit-btn"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Envoi en cours…
                  </>
                ) : (
                  "Soumettre la demande"
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Votre demande sera examinée par un administrateur avant
                approbation.
              </p>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
