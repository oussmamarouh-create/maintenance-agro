import { r as reactExports, Y as useInternetIdentity, i as useNavigate, Z as useRegisterWorker, K as useUpdateMyWorkerProfile, j as jsxRuntimeExports, W as Wrench, X, L as LoaderCircle } from "./index-xCKZxBCG.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { C as Card } from "./card-BkvlOKpn.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { L as Label, u as ue } from "./index-EyWq358I.js";
import { C as Camera, i as imageFileToDataUrl } from "./imageUtils-w4cPnWPA.js";
import { C as CircleCheck } from "./circle-check-rPRnnT4Y.js";
import { P as Phone } from "./phone-B2BT-5bO.js";
import { U as UserPlus } from "./user-plus-DMg_8MNW.js";
import { U as Upload } from "./upload-3x12G4uD.js";
import "./index-BMbOf1XO.js";
import "./index-DBkPIU5K.js";
function MicrosoftIcon({ size = 20 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 21 21",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-label": "Microsoft",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Microsoft" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "1", y: "1", width: "9", height: "9", fill: "#F25022" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "11", y: "1", width: "9", height: "9", fill: "#7FBA00" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "1", y: "11", width: "9", height: "9", fill: "#00A4EF" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "11", y: "11", width: "9", height: "9", fill: "#FFB900" })
      ]
    }
  );
}
function GoogleIcon({ size = 20 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-label": "Google",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Google" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
            fill: "#4285F4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
            fill: "#34A853"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
            fill: "#FBBC05"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
            fill: "#EA4335"
          }
        )
      ]
    }
  );
}
function PhoneInfoModal({ onConfirm, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-transparent border-none max-w-none w-full h-full m-0",
      "aria-label": "Connexion par numéro de téléphone",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-black/60 backdrop-blur-sm",
            onClick: onClose,
            onKeyDown: (e) => e.key === "Escape" && onClose(),
            role: "button",
            tabIndex: 0,
            "aria-label": "Fermer le modal"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-sm rounded-2xl bg-card border border-border p-6 space-y-4 shadow-2xl z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Connexion par téléphone" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "aria-label": "Fermer",
                className: "w-7 h-7 rounded-full flex items-center justify-center hover:bg-muted/60 transition-colors text-muted-foreground",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
            "La connexion par numéro de téléphone utilise notre système d'identité sécurisé.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Vous serez redirigé vers la page d'authentification" }),
            " ",
            "où vous pourrez vous connecter en toute sécurité."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 border border-primary/20 px-3 py-2.5 text-xs text-primary/80 leading-relaxed", children: "🔒 Vos données sont protégées par le système d'identité Internet Computer — aucun mot de passe requis." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "flex-1",
                onClick: onClose,
                "data-ocid": "phone-modal-cancel",
                children: "Annuler"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1",
                onClick: onConfirm,
                "data-ocid": "phone-modal-confirm",
                children: "Continuer"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function Signup() {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [jobTitle, setJobTitle] = reactExports.useState("");
  const [department, setDepartment] = reactExports.useState("");
  const [photoPreview, setPhotoPreview] = reactExports.useState(null);
  const [photoDataUrl, setPhotoDataUrl] = reactExports.useState(null);
  const [photoUploading, setPhotoUploading] = reactExports.useState(false);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [showRegisterForm, setShowRegisterForm] = reactExports.useState(false);
  const [showPhoneModal, setShowPhoneModal] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const { login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const registerWorker = useRegisterWorker();
  const updateProfile = useUpdateMyWorkerProfile();
  const isLoggedIn = loginStatus === "success";
  const isPending = registerWorker.isPending || updateProfile.isPending;
  async function handlePhotoChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      ue.error("L'image ne doit pas dépasser 5 Mo.");
      return;
    }
    setPhotoUploading(true);
    try {
      const dataUrl = await imageFileToDataUrl(file);
      setPhotoPreview(dataUrl);
      setPhotoDataUrl(dataUrl);
    } catch {
      ue.error("Impossible de traiter l'image.");
    } finally {
      setPhotoUploading(false);
    }
  }
  function removePhoto() {
    setPhotoPreview(null);
    setPhotoDataUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await registerWorker.mutateAsync({ name: name.trim() });
      const hasExtras = phone || jobTitle || department || photoDataUrl;
      if (hasExtras) {
        await updateProfile.mutateAsync({
          name: name.trim(),
          phone: phone || void 0,
          jobTitle: jobTitle || void 0,
          department: department || void 0,
          photoUrl: photoDataUrl || void 0,
          bio: void 0
        });
      }
      setSubmitted(true);
    } catch {
      ue.error("Erreur lors de l'inscription. Veuillez réessayer.");
    }
  }
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "max-w-sm w-full bg-card border-border p-8 text-center space-y-5 shadow-elevated",
        "data-ocid": "signup-success",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-green-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Inscription soumise !" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: [
              "Votre demande est",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "en attente d'approbation" }),
              ". Un administrateur examinera votre demande et vous accordera l'accès."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-yellow-400/10 border border-yellow-400/20 px-4 py-3 text-xs text-yellow-300/80", children: "Rechargez la page une fois approuvé pour accéder à l'application." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "w-full",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "signup-back-btn",
              children: "Retour à l'accueil"
            }
          )
        ]
      }
    ) });
  }
  if (!isLoggedIn && !showRegisterForm) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      showPhoneModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
        PhoneInfoModal,
        {
          onConfirm: () => {
            setShowPhoneModal(false);
            login();
          },
          onClose: () => setShowPhoneModal(false)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "min-h-screen flex flex-col",
          style: { background: "oklch(0.1 0.035 244)" },
          "data-ocid": "login-screen",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "absolute inset-0 pointer-events-none overflow-hidden",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-10",
                      style: { background: "oklch(0.58 0.155 258)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute -bottom-24 -right-24 w-72 h-72 rounded-full opacity-10",
                      style: { background: "oklch(0.58 0.155 258)" }
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 flex flex-col items-center justify-center px-5 py-12 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl mx-auto",
                  style: { background: "oklch(0.58 0.155 258)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-10 h-10 text-white" })
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 space-y-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight",
                    style: { color: "oklch(0.92 0.008 244)" },
                    children: "MAINTENANCE"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "font-display font-black text-3xl sm:text-4xl tracking-[0.2em] leading-tight",
                    style: { color: "oklch(0.58 0.155 258)" },
                    children: "AGRO"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm max-w-xs leading-relaxed mb-10 mt-3",
                  style: { color: "oklch(0.56 0.02 244)" },
                  children: "Gestion professionnelle de vos équipements agricoles — inventaire, réservations et maintenance."
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "w-full max-w-xs rounded-2xl border p-5 space-y-3",
                  style: {
                    background: "oklch(0.15 0.035 244)",
                    borderColor: "oklch(0.26 0.025 244)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs font-semibold uppercase tracking-wider mb-4",
                        style: { color: "oklch(0.56 0.02 244)" },
                        children: "Choisissez votre méthode de connexion"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => login(),
                        className: "w-full h-11 rounded-xl flex items-center gap-3 px-4 font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]",
                        style: { background: "#ffffff", color: "#1a1a1a" },
                        "data-ocid": "login-microsoft-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(MicrosoftIcon, { size: 18 }),
                          "Continuer avec Microsoft"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => login(),
                        className: "w-full h-11 rounded-xl flex items-center gap-3 px-4 font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]",
                        style: {
                          background: "#ffffff",
                          color: "#1a1a1a",
                          border: "1px solid #e0e0e0"
                        },
                        "data-ocid": "login-google-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(GoogleIcon, { size: 18 }),
                          "Continuer avec Google"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex-1 h-px",
                          style: { background: "oklch(0.26 0.025 244)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs",
                          style: { color: "oklch(0.56 0.02 244)" },
                          children: "ou"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex-1 h-px",
                          style: { background: "oklch(0.26 0.025 244)" }
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowPhoneModal(true),
                        className: "w-full h-11 rounded-xl flex items-center gap-3 px-4 font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]",
                        style: {
                          background: "oklch(0.2 0.03 244)",
                          color: "oklch(0.92 0.008 244)",
                          border: "1px solid oklch(0.26 0.025 244)"
                        },
                        "data-ocid": "login-phone-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Phone,
                            {
                              className: "w-4 h-4 shrink-0",
                              style: { color: "oklch(0.58 0.155 258)" }
                            }
                          ),
                          "Continuer avec un numéro de téléphone"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          login();
                          setShowRegisterForm(true);
                        },
                        className: "w-full h-11 rounded-xl flex items-center gap-3 px-4 font-bold text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.58 0.155 258), oklch(0.65 0.17 162))",
                          color: "#ffffff"
                        },
                        "data-ocid": "login-register-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 shrink-0" }),
                          "Créer un nouveau compte"
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 mt-8", children: [
                "📦 Inventaire",
                "📅 Réservations",
                "🔧 Maintenance",
                "👥 Équipe"
              ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "px-3 py-1 rounded-full text-xs font-medium",
                  style: {
                    background: "oklch(0.15 0.035 244)",
                    color: "oklch(0.56 0.02 244)",
                    border: "1px solid oklch(0.26 0.025 244)"
                  },
                  children: f
                },
                f
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "relative border-t py-4 text-center",
                style: { borderColor: "oklch(0.26 0.025 244)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs", style: { color: "oklch(0.45 0.015 244)" }, children: [
                  "© ",
                  (/* @__PURE__ */ new Date()).getFullYear(),
                  " MAINTENANCE AGRO. Tous droits réservés."
                ] })
              }
            )
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-sm w-full space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-7 h-7 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground tracking-tight", children: "MAINTENANCE AGRO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Demandez l'accès à l'application" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "bg-card border-border p-6 shadow-elevated",
        "data-ocid": "signup-card",
        children: !isLoggedIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Connectez-vous d'abord avec votre identité Internet pour soumettre votre demande d'accès." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full",
              onClick: () => login(),
              "data-ocid": "signup-login-btn",
              children: "Se connecter"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "relative w-20 h-20 rounded-full overflow-hidden bg-muted/50 border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary/60 transition-colors",
                onClick: () => {
                  var _a;
                  return !photoUploading && ((_a = fileInputRef.current) == null ? void 0 : _a.click());
                },
                "aria-label": "Choisir une photo de profil",
                "data-ocid": "photo-upload-area",
                children: photoPreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: photoPreview,
                      alt: "Aperçu",
                      className: "w-full h-full object-cover"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: (e) => {
                        e.stopPropagation();
                        removePhoto();
                      },
                      className: "absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-destructive flex items-center justify-center",
                      "aria-label": "Supprimer la photo",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3 text-destructive-foreground" })
                    }
                  )
                ] }) : photoUploading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-6 h-6 text-primary animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-7 h-7 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                className: "flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors",
                disabled: photoUploading,
                "data-ocid": "photo-upload-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                  photoPreview ? "Changer la photo" : "Ajouter une photo (optionnel)"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handlePhotoChange,
                "data-ocid": "photo-file-input"
              }
            ),
            photoUploading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground animate-pulse", children: "Traitement en cours…" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "worker-name", className: "text-sm font-medium", children: [
              "Nom complet ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "worker-name",
                type: "text",
                placeholder: "ex. Ahmed Benali",
                value: name,
                onChange: (e) => setName(e.target.value),
                required: true,
                className: "bg-background border-input",
                "data-ocid": "signup-name-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "worker-phone",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Numéro de téléphone",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(optionnel)" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "worker-phone",
                type: "tel",
                placeholder: "ex. +213 555 123 456",
                value: phone,
                onChange: (e) => setPhone(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "signup-phone-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "worker-jobtitle",
                className: "text-sm font-medium text-muted-foreground",
                children: [
                  "Poste ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "(optionnel)" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "worker-jobtitle",
                type: "text",
                placeholder: "ex. Technicien de maintenance",
                value: jobTitle,
                onChange: (e) => setJobTitle(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "signup-jobtitle-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "worker-department",
                className: "text-sm font-medium text-muted-foreground",
                children: [
                  "Département ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "(optionnel)" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "worker-department",
                type: "text",
                placeholder: "ex. Production",
                value: department,
                onChange: (e) => setDepartment(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "signup-department-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium text-muted-foreground", children: "Rôle demandé" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-muted/40 border border-border px-3 py-2.5 text-sm text-muted-foreground", children: "Employé (sujet à approbation)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "w-full",
              disabled: isPending || !name.trim() || photoUploading,
              "data-ocid": "signup-submit-btn",
              children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Envoi en cours…"
              ] }) : "Soumettre la demande"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Votre demande sera examinée par un administrateur avant approbation." })
        ] })
      }
    )
  ] }) });
}
export {
  Signup as default
};
