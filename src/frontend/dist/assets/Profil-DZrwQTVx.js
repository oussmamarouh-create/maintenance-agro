import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, F as cn, u as useDashboardStats, f as useIsAdmin, H as useGetMyWorkerProfile, S as Skeleton, I as Shield, J as User, K as useUpdateMyWorkerProfile, X, L as LoaderCircle, W as Wrench } from "./index-xCKZxBCG.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { C as Card } from "./card-BkvlOKpn.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { L as Label, u as ue } from "./index-EyWq358I.js";
import { P as Primitive } from "./index-DBkPIU5K.js";
import { T as Textarea } from "./textarea-DBUre_fU.js";
import { C as Camera, i as imageFileToDataUrl } from "./imageUtils-w4cPnWPA.js";
import { P as Phone } from "./phone-B2BT-5bO.js";
import { P as Package } from "./package-BIKOmbo4.js";
import { U as Upload } from "./upload-3x12G4uD.js";
import { C as CircleCheck } from "./circle-check-rPRnnT4Y.js";
import { C as Calendar } from "./calendar-3xb369Uj.js";
import "./index-BMbOf1XO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5", key: "1p9q5i" }],
  ["path", { d: "M14 6a6 6 0 0 1 6 6v3", key: "1hnv84" }],
  ["path", { d: "M4 15v-3a6 6 0 0 1 6-6", key: "9ciidu" }],
  ["rect", { x: "2", y: "15", width: "20", height: "4", rx: "1", key: "g3x8cw" }]
];
const HardHat = createLucideIcon("hard-hat", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
];
const Moon = createLucideIcon("moon", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function StatTile({ icon: Icon, label, value, ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center gap-1.5 bg-muted/40 rounded-lg p-4 stat-card transition-smooth hover:bg-muted/60",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl text-foreground leading-none", children: value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground text-center", children: label })
      ]
    }
  );
}
function InfoRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground text-right max-w-[55%] break-words", children: value })
  ] });
}
function SectionCard({ icon: Icon, title, children, ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border overflow-hidden", "data-ocid": ocid, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children })
  ] });
}
function StatsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-lg" }, i)) });
}
function AppStats({ stats }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", "data-ocid": "stats-grid", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      StatTile,
      {
        icon: Package,
        label: "Équipements",
        value: Number(stats.totalEquipment),
        ocid: "stat-equipment"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      StatTile,
      {
        icon: Calendar,
        label: "Réservations",
        value: Number(stats.activeBookings),
        ocid: "stat-bookings"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      StatTile,
      {
        icon: Wrench,
        label: "Maintenances",
        value: Number(stats.pendingMaintenance),
        ocid: "stat-maintenance"
      }
    )
  ] });
}
function EditProfileForm({
  currentName,
  currentPhone,
  currentJobTitle,
  currentDepartment,
  currentBio,
  currentPhotoUrl,
  onClose,
  isSetup = false
}) {
  const [name, setName] = reactExports.useState(currentName);
  const [phone, setPhone] = reactExports.useState(currentPhone);
  const [jobTitle, setJobTitle] = reactExports.useState(currentJobTitle);
  const [department, setDepartment] = reactExports.useState(currentDepartment);
  const [bio, setBio] = reactExports.useState(currentBio);
  const [photoPreview, setPhotoPreview] = reactExports.useState(currentPhotoUrl || "");
  const [photoDataUrl, setPhotoDataUrl] = reactExports.useState(currentPhotoUrl || "");
  const [photoUploading, setPhotoUploading] = reactExports.useState(false);
  const [saveSuccess, setSaveSuccess] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const updateProfile = useUpdateMyWorkerProfile();
  reactExports.useEffect(() => {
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
    currentPhotoUrl
  ]);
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
  async function handleSave(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      ue.error("Le nom complet est obligatoire.");
      return;
    }
    const req = {
      name: trimmedName,
      phone: phone.trim() || void 0,
      jobTitle: jobTitle.trim() || void 0,
      department: department.trim() || void 0,
      bio: bio.trim() || void 0,
      photoUrl: photoDataUrl || void 0
    };
    try {
      await updateProfile.mutateAsync(req);
      setSaveSuccess(true);
      ue.success("Profil mis à jour avec succès ✓");
      setTimeout(() => {
        setSaveSuccess(false);
        onClose();
      }, 1200);
    } catch {
      ue.error(
        "Erreur lors de la mise à jour du profil. Veuillez réessayer."
      );
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "bg-card border-border overflow-hidden",
      "data-ocid": "edit-profile-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4 text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: isSetup ? "Créer votre profil" : "Modifier mon profil" })
          ] }),
          !isSetup && /* @__PURE__ */ jsxRuntimeExports.jsx(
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "px-4 py-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "relative w-20 h-20 rounded-full overflow-hidden bg-muted/50 border-2 border-dashed border-border flex items-center justify-center hover:border-primary/60 transition-colors",
                onClick: () => {
                  var _a;
                  return !photoUploading && ((_a = fileInputRef.current) == null ? void 0 : _a.click());
                },
                "aria-label": "Changer la photo de profil",
                "data-ocid": "edit-photo-btn",
                children: photoPreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: photoPreview,
                      alt: name || "Aperçu du profil",
                      className: "w-full h-full object-cover"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-5 h-5 text-white" }) })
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
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                  photoPreview ? "Changer la photo" : "Ajouter une photo"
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
                onChange: handlePhotoChange
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "edit-name",
                className: "text-sm font-semibold text-foreground flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-primary" }),
                  "Nom complet ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-0.5", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-name",
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "Entrez votre nom complet",
                required: true,
                autoFocus: isSetup,
                className: "bg-background border-input focus-visible:ring-primary/50 text-foreground font-medium",
                "data-ocid": "edit-name-input"
              }
            ),
            !name.trim() && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
              "Ce champ est obligatoire"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "edit-phone",
                className: "text-sm font-medium text-foreground flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5 text-primary" }),
                  "Identifiant de contact"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-phone",
                type: "tel",
                placeholder: "ex. +213 555 123 456",
                value: phone,
                onChange: (e) => setPhone(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "edit-phone-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "edit-jobtitle",
                className: "text-sm font-medium text-muted-foreground",
                children: "Poste"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-jobtitle",
                placeholder: "ex. Technicien de maintenance",
                value: jobTitle,
                onChange: (e) => setJobTitle(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "edit-jobtitle-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "edit-department",
                className: "text-sm font-medium text-muted-foreground",
                children: "Département"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "edit-department",
                placeholder: "ex. Production",
                value: department,
                onChange: (e) => setDepartment(e.target.value),
                className: "bg-background border-input",
                "data-ocid": "edit-department-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "edit-bio",
                className: "text-sm font-medium text-muted-foreground",
                children: "Bio"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "edit-bio",
                placeholder: "Quelques mots sur vous…",
                value: bio,
                onChange: (e) => setBio(e.target.value),
                rows: 3,
                className: "bg-background border-input resize-none",
                "data-ocid": "edit-bio-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            !isSetup && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                onClick: onClose,
                "data-ocid": "edit-cancel-btn",
                children: "Annuler"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: isSetup ? "w-full" : "flex-1",
                disabled: updateProfile.isPending || !name.trim() || saveSuccess,
                "data-ocid": "edit-save-btn",
                children: updateProfile.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-1.5 animate-spin" }),
                  "Enregistrement…"
                ] }) : saveSuccess ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 mr-1.5 text-green-400" }),
                  "Enregistré"
                ] }) : isSetup ? "Créer mon profil" : "Enregistrer"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function NoNameBanner({ onOpenEdit }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3",
      "data-ocid": "no-name-banner",
      role: "alert",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive mt-0.5 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Veuillez définir votre nom" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Votre profil n'a pas encore de nom complet. Complétez-le pour que vos collègues puissent vous identifier." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive",
            onClick: onOpenEdit,
            "data-ocid": "no-name-set-btn",
            children: "Définir"
          }
        )
      ]
    }
  );
}
function Profil() {
  var _a, _b;
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: isAdmin } = useIsAdmin();
  const { data: workerProfile, isLoading: profileLoading } = useGetMyWorkerProfile();
  const hasNoName = !profileLoading && workerProfile !== void 0 && !((_a = workerProfile == null ? void 0 : workerProfile.name) == null ? void 0 : _a.trim());
  reactExports.useEffect(() => {
    if (hasNoName) setEditOpen(true);
  }, [hasNoName]);
  const rawName = (_b = workerProfile == null ? void 0 : workerProfile.name) == null ? void 0 : _b.trim();
  const hasName = !!rawName;
  const displayName = rawName || (isAdmin ? "Administrateur" : "Utilisateur");
  const roleLabel = isAdmin ? "Administrateur" : "Employé";
  const initials = displayName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  const photoUrl = workerProfile == null ? void 0 : workerProfile.photoUrl;
  const isSetupMode = workerProfile !== void 0 && !hasName && editOpen;
  if (profileLoading && !workerProfile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 max-w-2xl animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-xl" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 max-w-2xl animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Profil" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Informations du compte et paramètres de l'application" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => setEditOpen((v) => !v),
          className: "gap-1.5 shrink-0",
          "data-ocid": "edit-profile-toggle-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-3.5 h-3.5" }),
            editOpen ? "Fermer" : "Modifier"
          ]
        }
      )
    ] }),
    !profileLoading && !hasName && workerProfile && !editOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(NoNameBanner, { onOpenEdit: () => setEditOpen(true) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border p-5", "data-ocid": "profile-hero-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full overflow-hidden bg-primary/20 border-2 border-primary/40 flex items-center justify-center shrink-0", children: photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: photoUrl,
            alt: displayName,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-display font-bold text-xl select-none", children: initials }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground leading-tight", children: hasName ? rawName : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic text-base", children: "Nom non défini" }) }),
            !hasName && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setEditOpen(true),
                className: "text-xs text-primary underline underline-offset-2 hover:text-primary/80 transition-colors",
                "data-ocid": "inline-set-name-link",
                children: "Définir"
              }
            )
          ] }),
          (workerProfile == null ? void 0 : workerProfile.jobTitle) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: workerProfile.jobTitle }),
          (workerProfile == null ? void 0 : workerProfile.department) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: workerProfile.department }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-[11px] border-primary/30 text-primary bg-primary/10 gap-1",
                "data-ocid": "role-badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
                  roleLabel
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-[11px] border-border text-muted-foreground gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(HardHat, { className: "w-3 h-3" }),
                  "MA"
                ]
              }
            )
          ] }),
          (workerProfile == null ? void 0 : workerProfile.bio) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2", children: workerProfile.bio })
        ] })
      ] }),
      ((workerProfile == null ? void 0 : workerProfile.phone) || (workerProfile == null ? void 0 : workerProfile.department)) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-4 border-t border-border flex flex-wrap gap-4", children: [
        (workerProfile == null ? void 0 : workerProfile.phone) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: workerProfile.phone })
        ] }),
        (workerProfile == null ? void 0 : workerProfile.department) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "🏢 " }),
          workerProfile.department
        ] })
      ] })
    ] }),
    editOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditProfileForm,
      {
        currentName: (workerProfile == null ? void 0 : workerProfile.name) ?? "",
        currentPhone: (workerProfile == null ? void 0 : workerProfile.phone) ?? "",
        currentJobTitle: (workerProfile == null ? void 0 : workerProfile.jobTitle) ?? "",
        currentDepartment: (workerProfile == null ? void 0 : workerProfile.department) ?? "",
        currentBio: (workerProfile == null ? void 0 : workerProfile.bio) ?? "",
        currentPhotoUrl: (workerProfile == null ? void 0 : workerProfile.photoUrl) ?? "",
        onClose: () => setEditOpen(false),
        isSetup: isSetupMode
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { icon: User, title: "Paramètres", ocid: "section-settings", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        InfoRow,
        {
          label: "Thème",
          value: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-3.5 h-3.5 text-primary" }),
            "Sombre (Firefox)"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        InfoRow,
        {
          label: "Langue",
          value: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-3.5 h-3.5 text-primary" }),
            "Français"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Rôle", value: roleLabel })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "section-stats", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2 px-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Statistiques" })
      ] }),
      statsLoading || !stats ? /* @__PURE__ */ jsxRuntimeExports.jsx(StatsSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(AppStats, { stats })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" })
  ] });
}
export {
  Profil as default
};
