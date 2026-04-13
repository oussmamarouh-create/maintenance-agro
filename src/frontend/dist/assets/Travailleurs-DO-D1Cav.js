import { e as useListAllWorkers, f as useIsAdmin, g as useApproveWorker, h as useRejectWorker, i as useNavigate, r as reactExports, k as WorkerStatus, j as jsxRuntimeExports, X, U as Users, S as Skeleton, l as useAdminUpdateWorkerProfile, L as LoaderCircle } from "./index-xCKZxBCG.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-VptuWniF.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { u as ue, L as Label } from "./index-EyWq358I.js";
import { T as Textarea } from "./textarea-DBUre_fU.js";
import { S as Search } from "./search-DSNSHY3V.js";
import { P as Phone } from "./phone-B2BT-5bO.js";
import { P as Pencil } from "./pencil-DxtIzrUM.js";
import { C as Check } from "./check-DgTLJzl1.js";
import { U as Upload } from "./upload-3x12G4uD.js";
import "./index-BMbOf1XO.js";
import "./index-CuaBjr9k.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
const STATUS_LABELS = {
  [WorkerStatus.pending]: "En attente",
  [WorkerStatus.approved]: "Approuvé",
  [WorkerStatus.rejected]: "Rejeté"
};
const STATUS_COLORS = {
  [WorkerStatus.pending]: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  [WorkerStatus.approved]: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  [WorkerStatus.rejected]: "bg-red-500/15 text-red-400 border-red-500/30"
};
const AVATAR_COLORS = [
  "bg-blue-500/20 text-blue-400",
  "bg-purple-500/20 text-purple-400",
  "bg-emerald-500/20 text-emerald-400",
  "bg-amber-500/20 text-amber-400",
  "bg-rose-500/20 text-rose-400",
  "bg-cyan-500/20 text-cyan-400"
];
function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => {
    var _a;
    return ((_a = w[0]) == null ? void 0 : _a.toUpperCase()) ?? "";
  }).join("");
}
function getColorClass(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++)
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
async function compressImageToDataUrl(file, maxSize = 800) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      var _a;
      const img = document.createElement("img");
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round(height * maxSize / width);
            width = maxSize;
          } else {
            width = Math.round(width * maxSize / height);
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
      img.src = (_a = e.target) == null ? void 0 : _a.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function WorkerAvatar({
  worker,
  size = "md"
}) {
  const [imgError, setImgError] = reactExports.useState(false);
  const sizeClass = size === "lg" ? "w-16 h-16 text-xl" : size === "sm" ? "w-8 h-8 text-xs" : "w-12 h-12 text-sm";
  const colorClass = getColorClass(worker.name);
  const initials = getInitials(worker.name);
  if (worker.photoUrl && !imgError) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: worker.photoUrl,
        alt: worker.name,
        className: `${sizeClass} rounded-full object-cover border-2 border-border`,
        onError: () => setImgError(true)
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `${sizeClass} rounded-full flex items-center justify-center font-bold ${colorClass} border-2 border-border shrink-0`,
      children: initials || /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" })
    }
  );
}
function EditDialog({ worker, open, onClose }) {
  var _a;
  const updateMut = useAdminUpdateWorkerProfile();
  const fileRef = reactExports.useRef(null);
  const [uploading, setUploading] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    jobTitle: "",
    department: "",
    bio: "",
    photoUrl: ""
  });
  reactExports.useEffect(() => {
    if (open && worker) {
      setForm({
        name: worker.name,
        phone: worker.phone ?? "",
        jobTitle: worker.jobTitle ?? "",
        department: worker.department ?? "",
        bio: worker.bio ?? "",
        photoUrl: worker.photoUrl ?? ""
      });
    }
  }, [open, worker]);
  function set(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }
  async function handleFile(e) {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ue.error("Veuillez sélectionner un fichier image");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      ue.error("L'image ne doit pas dépasser 5 Mo");
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      set("photoUrl", dataUrl);
      ue.success("Photo chargée");
    } catch {
      ue.error("Erreur lors du chargement de la photo");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }
  async function handleSubmit(e) {
    var _a2;
    e.preventDefault();
    if (!worker) return;
    if (!((_a2 = form.name) == null ? void 0 : _a2.trim())) {
      ue.error("Le nom est obligatoire.");
      return;
    }
    try {
      await updateMut.mutateAsync({
        workerId: worker.id,
        req: form
      });
      ue.success("Profil du travailleur mis à jour.");
      onClose();
    } catch {
      ue.error("Une erreur s'est produite. Réessayez.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md bg-card border-border max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Modifier le profil" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground/80 text-xs font-medium", children: "Photo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          worker && /* @__PURE__ */ jsxRuntimeExports.jsx(
            WorkerAvatar,
            {
              worker: {
                ...worker,
                photoUrl: form.photoUrl || worker.photoUrl
              },
              size: "lg"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  var _a2;
                  return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
                },
                disabled: uploading,
                "data-ocid": "worker-photo-upload-btn",
                className: "w-full flex items-center justify-center gap-2 h-9 rounded-md border border-dashed border-input bg-background text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors disabled:opacity-50",
                children: uploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }),
                  "Chargement…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                  "Changer la photo"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: ((_a = form.photoUrl) == null ? void 0 : _a.startsWith("data:")) ? "" : form.photoUrl ?? "",
                onChange: (e) => set("photoUrl", e.target.value),
                placeholder: "https://exemple.com/photo.jpg",
                className: "bg-background border-input text-foreground placeholder:text-muted-foreground text-xs h-8",
                "data-ocid": "form-photourl"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileRef,
            type: "file",
            accept: "image/*",
            className: "hidden",
            onChange: handleFile,
            "aria-label": "Sélectionner une photo"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Label,
          {
            htmlFor: "w-name",
            className: "text-foreground/80 text-xs font-medium",
            children: [
              "Nom ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "w-name",
            value: form.name,
            onChange: (e) => set("name", e.target.value),
            placeholder: "Prénom et nom",
            className: "bg-background border-input text-foreground placeholder:text-muted-foreground",
            "data-ocid": "form-name"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "w-phone",
            className: "text-foreground/80 text-xs font-medium",
            children: "Téléphone"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "w-phone",
            value: form.phone ?? "",
            onChange: (e) => set("phone", e.target.value),
            placeholder: "+213 XX XX XX XX",
            className: "bg-background border-input text-foreground placeholder:text-muted-foreground",
            "data-ocid": "form-phone"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "w-jobtitle",
            className: "text-foreground/80 text-xs font-medium",
            children: "Poste / Fonction"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "w-jobtitle",
            value: form.jobTitle ?? "",
            onChange: (e) => set("jobTitle", e.target.value),
            placeholder: "Ex. Technicien agricole",
            className: "bg-background border-input text-foreground placeholder:text-muted-foreground",
            "data-ocid": "form-jobtitle"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "w-dept",
            className: "text-foreground/80 text-xs font-medium",
            children: "Département / Service"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "w-dept",
            value: form.department ?? "",
            onChange: (e) => set("department", e.target.value),
            placeholder: "Ex. Irrigation",
            className: "bg-background border-input text-foreground placeholder:text-muted-foreground",
            "data-ocid": "form-department"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "w-bio",
            className: "text-foreground/80 text-xs font-medium",
            children: "Biographie"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "w-bio",
            value: form.bio ?? "",
            onChange: (e) => set("bio", e.target.value),
            placeholder: "Courte description...",
            rows: 2,
            className: "bg-background border-input text-foreground placeholder:text-muted-foreground resize-none",
            "data-ocid": "form-bio"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            onClick: onClose,
            className: "text-muted-foreground hover:text-foreground",
            "data-ocid": "edit-cancel-btn",
            children: "Annuler"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: updateMut.isPending,
            "data-ocid": "edit-submit-btn",
            children: updateMut.isPending ? "Enregistrement..." : "Enregistrer"
          }
        )
      ] })
    ] })
  ] }) });
}
function WorkerCard({
  worker,
  isAdmin,
  onEdit,
  onApprove,
  onReject,
  onClick
}) {
  const approveMut = useApproveWorker();
  const rejectMut = useRejectWorker();
  const isPending = worker.status === WorkerStatus.pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-200 group flex flex-col ${!isAdmin ? "cursor-pointer hover:shadow-md" : ""}`,
      "data-ocid": "worker-card",
      onClick: !isAdmin ? () => onClick(worker) : void 0,
      role: !isAdmin ? "button" : void 0,
      tabIndex: !isAdmin ? 0 : void 0,
      onKeyDown: !isAdmin ? (e) => e.key === "Enter" && onClick(worker) : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WorkerAvatar, { worker, size: "md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground truncate", children: worker.name }),
            worker.jobTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: worker.jobTitle }),
            worker.department && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary/70 truncate", children: worker.department })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-[10px] shrink-0 border px-1.5 py-0.5 ${STATUS_COLORS[worker.status]}`,
              children: STATUS_LABELS[worker.status]
            }
          )
        ] }),
        isAdmin && worker.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-2 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate", children: worker.phone })
        ] }),
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto border-t border-border/60 px-3 py-2 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "flex-1 h-7 text-xs gap-1 text-muted-foreground hover:text-foreground hover:bg-muted",
              onClick: () => onEdit(worker),
              "data-ocid": "edit-worker-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3" }),
                " Modifier"
              ]
            }
          ),
          isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "flex-1 h-7 text-xs gap-1 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10",
                onClick: () => onApprove(worker),
                disabled: approveMut.isPending,
                "data-ocid": "approve-worker-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }),
                  " Approuver"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "flex-1 h-7 text-xs gap-1 text-destructive/70 hover:text-destructive hover:bg-destructive/10",
                onClick: () => onReject(worker),
                disabled: rejectMut.isPending,
                "data-ocid": "reject-worker-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                  " Rejeter"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function LoadingGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: ["a", "b", "c", "d", "e", "f"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-full shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-full" }) })
      ]
    },
    k
  )) });
}
const STATUS_FILTERS = [
  { value: "all", label: "Tous" },
  { value: WorkerStatus.pending, label: "En attente" },
  { value: WorkerStatus.approved, label: "Approuvés" },
  { value: WorkerStatus.rejected, label: "Rejetés" }
];
function Travailleurs() {
  const { data: allWorkers = [], isLoading } = useListAllWorkers();
  const { data: isAdmin = false } = useIsAdmin();
  const approveMut = useApproveWorker();
  const rejectMut = useRejectWorker();
  const navigate = useNavigate();
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const visibleWorkers = isAdmin ? allWorkers : allWorkers.filter((w) => w.status === WorkerStatus.approved);
  const filtered = visibleWorkers.filter((w) => {
    const matchSearch = !search.trim() || w.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchStatus = statusFilter === "all" || w.status === statusFilter;
    return matchSearch && matchStatus;
  });
  const pendingCount = allWorkers.filter(
    (w) => w.status === WorkerStatus.pending
  ).length;
  function openEdit(w) {
    setEditTarget(w);
    setEditOpen(true);
  }
  async function handleApprove(w) {
    try {
      await approveMut.mutateAsync(w.id);
      ue.success(`${w.name} a été approuvé.`);
    } catch {
      ue.error("Erreur lors de l'approbation. Réessayez.");
    }
  }
  async function handleReject(w) {
    try {
      await rejectMut.mutateAsync(w.id);
      ue.success(`${w.name} a été rejeté.`);
    } catch {
      ue.error("Erreur lors du rejet. Réessayez.");
    }
  }
  function handleWorkerClick(w) {
    navigate({
      to: "/workers/$workerId",
      params: { workerId: w.id.toString() }
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Travailleurs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: isAdmin ? `${allWorkers.length} travailleur${allWorkers.length !== 1 ? "s" : ""}${pendingCount > 0 ? ` · ${pendingCount} en attente d'approbation` : ""}` : `${visibleWorkers.length} travailleur${visibleWorkers.length !== 1 ? "s" : ""} approuvé${visibleWorkers.length !== 1 ? "s" : ""}` })
      ] }),
      isAdmin && pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-amber-400 font-medium", children: [
          pendingCount,
          " en attente"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[180px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Rechercher par nom...",
            className: "pl-8 h-8 text-xs bg-background border-input text-foreground placeholder:text-muted-foreground",
            "data-ocid": "worker-search-input"
          }
        )
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 p-0.5 rounded-lg bg-muted border border-border", children: STATUS_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setStatusFilter(f.value),
          "data-ocid": `filter-${f.value}`,
          className: `px-3 py-1 rounded-md text-xs font-medium transition-colors ${statusFilter === f.value ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
          children: f.label
        },
        f.value
      )) }),
      search && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "ghost",
          className: "h-8 px-2 text-xs text-muted-foreground hover:text-foreground gap-1",
          onClick: () => setSearch(""),
          "data-ocid": "clear-search-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
            " Effacer"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingGrid, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-3 text-center",
        "data-ocid": "workers-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 text-primary/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: search || statusFilter !== "all" ? "Aucun résultat" : "Aucun travailleur" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: search || statusFilter !== "all" ? "Aucun travailleur ne correspond à votre recherche." : "Aucun travailleur enregistré pour l'instant." }),
          (search || statusFilter !== "all") && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "mt-1 border-border text-foreground hover:bg-muted",
              onClick: () => {
                setSearch("");
                setStatusFilter("all");
              },
              "data-ocid": "clear-filters-empty-btn",
              children: "Effacer les filtres"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: filtered.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      WorkerCard,
      {
        worker: w,
        isAdmin,
        onEdit: openEdit,
        onApprove: handleApprove,
        onReject: handleReject,
        onClick: handleWorkerClick
      },
      w.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditDialog,
      {
        worker: editTarget,
        open: editOpen,
        onClose: () => {
          setEditOpen(false);
          setEditTarget(null);
        }
      }
    )
  ] });
}
export {
  Travailleurs as default
};
