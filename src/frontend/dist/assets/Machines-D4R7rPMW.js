import { c as createLucideIcon, af as useListMachines, f as useIsAdmin, ag as useDeleteMachine, r as reactExports, j as jsxRuntimeExports, ah as Settings2, S as Skeleton, ai as MachineStatus, aj as useCreateMachine, ak as useUpdateMachine, L as LoaderCircle, al as useListMachineDocuments, am as useAddMachineDocument, an as useDeleteMachineDocument, ao as useActor, ap as ExternalBlob, aq as DocumentFileType, ar as createActor } from "./index-xCKZxBCG.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { C as Card } from "./card-BkvlOKpn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-VptuWniF.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { u as ue, L as Label } from "./index-EyWq358I.js";
import { P as Plus, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp, e as ChevronDown } from "./select-D-CjMplS.js";
import { T as Textarea } from "./textarea-DBUre_fU.js";
import { S as Search } from "./search-DSNSHY3V.js";
import { T as TriangleAlert } from "./triangle-alert-js89Kb72.js";
import { C as CircleX } from "./circle-x-BSwGNsHx.js";
import { C as CircleCheck } from "./circle-check-rPRnnT4Y.js";
import { P as Pencil } from "./pencil-DxtIzrUM.js";
import { T as Trash2 } from "./trash-2-CcW2LTJp.js";
import { U as Upload } from "./upload-3x12G4uD.js";
import { I as Image } from "./image-ChQNLbc8.js";
import "./index-BMbOf1XO.js";
import "./index-CuaBjr9k.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
import "./index-tIaqeGoJ.js";
import "./check-DgTLJzl1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "10", x2: "10", y1: "15", y2: "9", key: "c1nkhi" }],
  ["line", { x1: "14", x2: "14", y1: "15", y2: "9", key: "h65svq" }]
];
const CirclePause = createLucideIcon("circle-pause", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M8 13h2", key: "yr2amv" }],
  ["path", { d: "M14 13h2", key: "un5t4a" }],
  ["path", { d: "M8 17h2", key: "2yhykz" }],
  ["path", { d: "M14 17h2", key: "10kma7" }]
];
const FileSpreadsheet = createLucideIcon("file-spreadsheet", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const STATUS_CONFIG = {
  [MachineStatus.active]: {
    label: "Actif",
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CircleCheck
  },
  [MachineStatus.en_panne]: {
    label: "En panne",
    color: "bg-red-500/15 text-red-400 border-red-500/30",
    icon: CircleX
  },
  [MachineStatus.en_maintenance]: {
    label: "En maintenance",
    color: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    icon: TriangleAlert
  },
  [MachineStatus.inactif]: {
    label: "Inactif",
    color: "bg-muted text-muted-foreground border-border",
    icon: CirclePause
  }
};
const FILE_CONFIG = {
  [DocumentFileType.pdf]: { label: "PDF", color: "text-red-400", icon: FileText },
  [DocumentFileType.xlsx]: {
    label: "Excel",
    color: "text-emerald-400",
    icon: FileSpreadsheet
  },
  [DocumentFileType.xls]: {
    label: "Excel",
    color: "text-emerald-400",
    icon: FileSpreadsheet
  },
  [DocumentFileType.docx]: { label: "Word", color: "text-blue-400", icon: FileText },
  [DocumentFileType.doc]: { label: "Word", color: "text-blue-400", icon: FileText },
  [DocumentFileType.jpg]: { label: "Image", color: "text-orange-400", icon: Image },
  [DocumentFileType.jpeg]: { label: "Image", color: "text-orange-400", icon: Image }
};
const ACCEPTED_TYPES = ".pdf,.xlsx,.xls,.docx,.doc,.jpg,.jpeg";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const SENTINEL = "!caf!";
function getFileType(file) {
  var _a;
  const ext = (_a = file.name.split(".").pop()) == null ? void 0 : _a.toLowerCase();
  const map = {
    pdf: DocumentFileType.pdf,
    xlsx: DocumentFileType.xlsx,
    xls: DocumentFileType.xls,
    docx: DocumentFileType.docx,
    doc: DocumentFileType.doc,
    jpg: DocumentFileType.jpg,
    jpeg: DocumentFileType.jpeg
  };
  return ext ? map[ext] ?? null : null;
}
function formatFileSize(bytes) {
  const b = Number(bytes);
  if (b < 1024) return `${b} o`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} Ko`;
  return `${(b / (1024 * 1024)).toFixed(1)} Mo`;
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function hashToBytes(hash) {
  return new TextEncoder().encode(SENTINEL + hash);
}
function DocumentCard({
  doc,
  isAdmin,
  onDelete
}) {
  const { actor } = useActor(createActor);
  const cfg = FILE_CONFIG[doc.fileType] ?? FILE_CONFIG[DocumentFileType.pdf];
  const Icon = cfg.icon;
  async function handleDownload() {
    if (!actor) {
      ue.error("Connectez-vous pour télécharger");
      return;
    }
    try {
      const internal = actor;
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
      ue.error("Impossible de télécharger le fichier");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 p-3 rounded-lg border border-border bg-card hover:bg-accent/30 transition-colors group",
      "data-ocid": "doc-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-md bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${cfg.color}` }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: doc.fileName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            cfg.label,
            " · ",
            formatFileSize(doc.fileSize),
            " ·",
            " ",
            formatDate(doc.uploadedAt)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7",
              onClick: handleDownload,
              "aria-label": "Télécharger",
              "data-ocid": "doc-download-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" })
            }
          ),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 text-destructive hover:text-destructive",
              onClick: onDelete,
              "aria-label": "Supprimer",
              "data-ocid": "doc-delete-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
function DocumentsPanel({
  machine,
  isAdmin
}) {
  const { data: docs = [], isLoading } = useListMachineDocuments(machine.id);
  const addDoc = useAddMachineDocument();
  const deleteDoc = useDeleteMachineDocument();
  const { actor } = useActor(createActor);
  const fileRef = reactExports.useRef(null);
  const [uploading, setUploading] = reactExports.useState(false);
  async function handleUpload(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    e.target.value = "";
    if (file.size > MAX_FILE_SIZE) {
      ue.error("Le fichier ne doit pas dépasser 50 Mo");
      return;
    }
    const fileType = getFileType(file);
    if (!fileType) {
      ue.error("Format non supporté. Utilisez PDF, Excel, Word ou JPG.");
      return;
    }
    if (!actor) {
      ue.error("Connectez-vous pour envoyer des fichiers");
      return;
    }
    setUploading(true);
    try {
      const internal = actor;
      const bytes = new Uint8Array(await file.arrayBuffer());
      const externalBlob = ExternalBlob.fromBytes(bytes);
      const hashBytes = await internal._uploadFile(externalBlob);
      const hashWithPrefix = new TextDecoder().decode(hashBytes);
      const objectKey = hashWithPrefix.startsWith(SENTINEL) ? hashWithPrefix.slice(SENTINEL.length) : hashWithPrefix;
      const result = await addDoc.mutateAsync({
        machineId: machine.id,
        objectKey,
        fileName: file.name,
        fileSize: BigInt(file.size),
        fileType
      });
      if (result && "__kind__" in result && result.__kind__ === "err") {
        throw new Error(result.err);
      }
      ue.success("Document ajouté avec succès");
    } catch (err) {
      console.error(err);
      ue.error("Échec de l'envoi du document");
    } finally {
      setUploading(false);
    }
  }
  async function handleDelete(doc) {
    try {
      await deleteDoc.mutateAsync({
        machineId: machine.id,
        documentId: doc.id
      });
      ue.success("Document supprimé");
    } catch {
      ue.error("Impossible de supprimer le document");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-muted/20 px-4 py-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground", children: [
        "Documents (",
        docs.length,
        ")"
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: () => {
              var _a;
              return (_a = fileRef.current) == null ? void 0 : _a.click();
            },
            disabled: uploading,
            "data-ocid": "doc-upload-btn",
            className: "h-7 text-xs",
            children: [
              uploading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 mr-1.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5 mr-1.5" }),
              uploading ? "Envoi…" : "Ajouter un document"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileRef,
            type: "file",
            accept: ACCEPTED_TYPES,
            className: "hidden",
            onChange: handleUpload
          }
        )
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) }) : docs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-6 text-center",
        "data-ocid": "docs-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-muted-foreground/40 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Aucun document" }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: "PDF, Excel, Word ou JPG · max 50 Mo" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: docs.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      DocumentCard,
      {
        doc,
        isAdmin,
        onDelete: () => handleDelete(doc)
      },
      doc.id.toString()
    )) })
  ] });
}
function MachineCard({
  machine,
  isAdmin,
  onEdit,
  onDelete
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const status = STATUS_CONFIG[machine.status] ?? STATUS_CONFIG[MachineStatus.inactif];
  const StatusIcon = status.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border border-border rounded-xl overflow-hidden bg-card transition-shadow hover:shadow-md",
      "data-ocid": "machine-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground truncate", children: machine.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "mt-1 text-xs text-muted-foreground border-border",
                  children: machine.category
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: `text-xs shrink-0 flex items-center gap-1 ${status.color}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { className: "w-3 h-3" }),
                  status.label
                ]
              }
            )
          ] }),
          machine.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 mt-2", children: machine.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 pt-3 border-t border-border/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setExpanded((p) => !p),
                className: "flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium transition-colors",
                "data-ocid": "machine-docs-toggle",
                children: [
                  expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }),
                  expanded ? "Masquer documents" : "Voir documents"
                ]
              }
            ),
            isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-7 w-7",
                  onClick: onEdit,
                  "aria-label": "Modifier",
                  "data-ocid": "machine-edit-btn",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-7 w-7 text-destructive hover:text-destructive",
                  onClick: onDelete,
                  "aria-label": "Supprimer",
                  "data-ocid": "machine-delete-btn",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ] })
        ] }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(DocumentsPanel, { machine, isAdmin })
      ]
    }
  );
}
function MachineFormDialog({
  open,
  onClose,
  machine
}) {
  const createMachine = useCreateMachine();
  const updateMachine = useUpdateMachine();
  const isEditing = !!machine;
  const defaultForm = {
    name: (machine == null ? void 0 : machine.name) ?? "",
    category: (machine == null ? void 0 : machine.category) ?? "",
    description: (machine == null ? void 0 : machine.description) ?? "",
    status: (machine == null ? void 0 : machine.status) ?? MachineStatus.active
  };
  const [form, setForm] = reactExports.useState(defaultForm);
  const prevOpen = reactExports.useRef(false);
  if (prevOpen.current !== open) {
    prevOpen.current = open;
    if (open) setForm(defaultForm);
  }
  function set(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return ue.error("Le nom est obligatoire");
    if (!form.category.trim())
      return ue.error("La catégorie est obligatoire");
    try {
      if (isEditing && machine) {
        await updateMachine.mutateAsync({
          id: machine.id,
          name: form.name.trim(),
          category: form.category.trim(),
          description: form.description.trim(),
          status: form.status
        });
        ue.success("Machine mise à jour");
      } else {
        await createMachine.mutateAsync({
          name: form.name.trim(),
          category: form.category.trim(),
          description: form.description.trim(),
          status: form.status
        });
        ue.success("Machine créée");
      }
      onClose();
    } catch {
      ue.error(
        isEditing ? "Impossible de mettre à jour" : "Impossible de créer"
      );
    }
  }
  const isPending = createMachine.isPending || updateMachine.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "machine-form-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: isEditing ? "Modifier la machine" : "Nouvelle machine" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "m-name", children: "Nom *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "m-name",
            value: form.name,
            onChange: (e) => set("name", e.target.value),
            placeholder: "Ex: Presse hydraulique HM-500",
            "data-ocid": "machine-name-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "m-cat", children: "Catégorie *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "m-cat",
            value: form.category,
            onChange: (e) => set("category", e.target.value),
            placeholder: "Ex: Hydraulique, Électrique, Pneumatique…",
            "data-ocid": "machine-category-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "m-desc", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "m-desc",
            value: form.description,
            onChange: (e) => set("description", e.target.value),
            placeholder: "Description, numéro de série, emplacement…",
            rows: 3,
            "data-ocid": "machine-description-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "m-status", children: "Statut" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.status,
            onValueChange: (v) => set("status", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "m-status", "data-ocid": "machine-status-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.entries(STATUS_CONFIG).map(([val, cfg]) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: val, children: cfg.label }, val)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            disabled: isPending,
            children: "Annuler"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "machine-form-submit",
            children: [
              isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
              isEditing ? "Enregistrer" : "Créer"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function DeleteDialog({
  open,
  machineName,
  onClose,
  onConfirm,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", "data-ocid": "machine-delete-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Supprimer la machine" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
      "Voulez-vous supprimer",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: machineName }),
      " ? Cette action supprimera aussi tous ses documents."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, disabled: isLoading, children: "Annuler" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "destructive",
          onClick: onConfirm,
          disabled: isLoading,
          "data-ocid": "machine-delete-confirm",
          children: [
            isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
            "Supprimer"
          ]
        }
      )
    ] })
  ] }) });
}
function Machines() {
  const { data: machines = [], isLoading } = useListMachines();
  const { data: isAdmin } = useIsAdmin();
  const deleteMachine = useDeleteMachine();
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState(
    "all"
  );
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editMachine, setEditMachine] = reactExports.useState(null);
  const [deletingMachine, setDeletingMachine] = reactExports.useState(null);
  const filtered = machines.filter((m) => {
    const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || m.status === statusFilter;
    return matchSearch && matchStatus;
  });
  async function handleDelete() {
    if (!deletingMachine) return;
    try {
      await deleteMachine.mutateAsync(deletingMachine.id);
      ue.success("Machine supprimée");
      setDeletingMachine(null);
    } catch {
      ue.error("Impossible de supprimer la machine");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-6 h-6 text-primary" }),
          "Machines"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Gestion des machines et de leurs documents" })
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            setEditMachine(null);
            setFormOpen(true);
          },
          "data-ocid": "machine-add-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            "Nouvelle machine"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Rechercher une machine…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9",
            "data-ocid": "machine-search-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: statusFilter,
          onValueChange: (v) => setStatusFilter(v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-44", "data-ocid": "machine-status-filter", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Tous les statuts" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "Tous les statuts" }),
              Object.entries(STATUS_CONFIG).map(([val, cfg]) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: val, children: cfg.label }, val))
            ] })
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-xl" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "flex flex-col items-center justify-center py-16 text-center",
        "data-ocid": "machines-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-12 h-12 text-muted-foreground/30 mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-1", children: search || statusFilter !== "all" ? "Aucun résultat" : "Aucune machine" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: search || statusFilter !== "all" ? "Essayez d'autres termes ou modifiez le filtre." : isAdmin ? "Ajoutez votre première machine en cliquant sur « Nouvelle machine »." : "Aucune machine n'a encore été enregistrée." }),
          isAdmin && !search && statusFilter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "mt-4",
              onClick: () => {
                setEditMachine(null);
                setFormOpen(true);
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
                "Nouvelle machine"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: filtered.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      MachineCard,
      {
        machine: m,
        isAdmin: !!isAdmin,
        onEdit: () => {
          setEditMachine(m);
          setFormOpen(true);
        },
        onDelete: () => setDeletingMachine(m)
      },
      m.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MachineFormDialog,
      {
        open: formOpen,
        onClose: () => {
          setFormOpen(false);
          setEditMachine(null);
        },
        machine: editMachine
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteDialog,
      {
        open: !!deletingMachine,
        machineName: (deletingMachine == null ? void 0 : deletingMachine.name) ?? "",
        onClose: () => setDeletingMachine(null),
        onConfirm: handleDelete,
        isLoading: deleteMachine.isPending
      }
    )
  ] });
}
export {
  Machines as default
};
