import { c as createLucideIcon, j as jsxRuntimeExports, F as cn, f as useIsAdmin, i as useNavigate, r as reactExports, S as Skeleton, I as Shield, O as useListPendingWorkers, g as useApproveWorker, h as useRejectWorker, P as useListAllRequests, e as useListAllWorkers, Q as useAdminUpdateBookingStatus, B as BookingStatus, n as useListEquipment, R as useAdminForceCheckout, T as useAdminForceReturn, V as LogOut, E as EquipmentStatus, l as useAdminUpdateWorkerProfile } from "./index-xCKZxBCG.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-BoyJFzXD.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-BkvlOKpn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-VptuWniF.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { L as Label, u as ue } from "./index-EyWq358I.js";
import { T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-4U2LcxMb.js";
import { T as Textarea } from "./textarea-DBUre_fU.js";
import { C as CircleX } from "./circle-x-BSwGNsHx.js";
import { P as Pencil } from "./pencil-DxtIzrUM.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
import "./index-BMbOf1XO.js";
import "./index-CuaBjr9k.js";
import "./index-tIaqeGoJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
async function adminImageFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 800;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) {
          height = Math.round(height * MAX / width);
          width = MAX;
        } else {
          width = Math.round(width * MAX / height);
          height = MAX;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Image load error"));
    };
    img.src = url;
  });
}
function WorkerStatusBadge({ status }) {
  const map = {
    pending: {
      label: "En attente",
      className: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
    },
    approved: {
      label: "Approuvé",
      className: "bg-green-500/20 text-green-300 border-green-500/30"
    },
    rejected: {
      label: "Rejeté",
      className: "bg-red-500/20 text-red-300 border-red-500/30"
    }
  };
  const s = map[status] ?? map.pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${s.className}`,
      children: s.label
    }
  );
}
function BookingStatusBadge({ status }) {
  const map = {
    [BookingStatus.pending]: {
      label: "En attente",
      className: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
    },
    [BookingStatus.confirmed]: {
      label: "Confirmé",
      className: "bg-green-500/20 text-green-300 border-green-500/30"
    },
    [BookingStatus.completed]: {
      label: "Terminé",
      className: "bg-blue-500/20 text-blue-300 border-blue-500/30"
    },
    [BookingStatus.cancelled]: {
      label: "Annulé",
      className: "bg-red-500/20 text-red-300 border-red-500/30"
    }
  };
  const s = map[status] ?? map[BookingStatus.pending];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${s.className}`,
      children: s.label
    }
  );
}
function EquipmentStatusBadge({ status }) {
  const map = {
    [EquipmentStatus.available]: {
      label: "Disponible",
      className: "bg-blue-500/20 text-blue-300 border-blue-500/30"
    },
    [EquipmentStatus.inUse]: {
      label: "En cours",
      className: "bg-orange-500/20 text-orange-300 border-orange-500/30"
    },
    [EquipmentStatus.checkedOut]: {
      label: "Sorti",
      className: "bg-purple-500/20 text-purple-300 border-purple-500/30"
    },
    [EquipmentStatus.maintenance]: {
      label: "En maintenance",
      className: "bg-muted-foreground/20 text-muted-foreground border-border"
    }
  };
  const s = map[status] ?? map[EquipmentStatus.available];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${s.className}`,
      children: s.label
    }
  );
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}
function workerInitials(name) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}
function WorkerProfileModal({ worker, onClose }) {
  var _a;
  const updateWorker = useAdminUpdateWorkerProfile();
  const [editMode, setEditMode] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({});
  reactExports.useEffect(() => {
    if (worker) {
      setForm({
        name: worker.name,
        phone: worker.phone,
        jobTitle: worker.jobTitle,
        department: worker.department,
        bio: worker.bio,
        photoUrl: worker.photoUrl
      });
      setEditMode(false);
    }
  }, [worker]);
  function set(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }
  async function handleSave() {
    if (!worker) return;
    try {
      await updateWorker.mutateAsync({ workerId: worker.id, req: form });
      ue.success("Profil mis à jour");
      setEditMode(false);
    } catch {
      ue.error("Erreur lors de la mise à jour");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open: !!worker,
      onOpenChange: (v) => {
        if (!v) {
          onClose();
          setEditMode(false);
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        DialogContent,
        {
          className: "bg-card border-border max-w-md",
          "data-ocid": "worker-profile-modal",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: editMode ? "Modifier le profil" : "Profil de l'employé" }) }),
            worker && !editMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-16 h-16 shrink-0", children: [
                  worker.photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: worker.photoUrl, alt: worker.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary font-display font-bold text-lg", children: workerInitials(worker.name) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground truncate", children: worker.name }),
                  worker.jobTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: worker.jobTitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WorkerStatusBadge, { status: worker.status }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
                worker.department && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Département" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: worker.department })
                ] }),
                worker.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Téléphone" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: worker.phone })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Inscrit le" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: formatDate(worker.registeredAt) })
                ] }),
                worker.reviewedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Examiné le" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: formatDate(worker.reviewedAt) })
                ] })
              ] }),
              worker.bio && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Bio" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 leading-relaxed bg-background rounded-md p-3 border border-border", children: worker.bio })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", onClick: onClose, children: "Fermer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => setEditMode(true),
                    "data-ocid": "worker-edit-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5 mr-1.5" }),
                      "Modifier"
                    ]
                  }
                )
              ] })
            ] }),
            worker && editMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-foreground/80 font-medium", children: "Nom complet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.name ?? "",
                      onChange: (e) => set("name", e.target.value),
                      className: "bg-background border-input text-foreground",
                      "data-ocid": "worker-edit-name"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-foreground/80 font-medium", children: "Téléphone" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.phone ?? "",
                      onChange: (e) => set("phone", e.target.value || void 0),
                      placeholder: "+33 6 00 00 00 00",
                      className: "bg-background border-input text-foreground",
                      "data-ocid": "worker-edit-phone"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-foreground/80 font-medium", children: "Poste" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.jobTitle ?? "",
                      onChange: (e) => set("jobTitle", e.target.value || void 0),
                      placeholder: "Ex. Technicien",
                      className: "bg-background border-input text-foreground",
                      "data-ocid": "worker-edit-jobtitle"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-foreground/80 font-medium", children: "Département" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.department ?? "",
                      onChange: (e) => set("department", e.target.value || void 0),
                      placeholder: "Ex. Maintenance",
                      className: "bg-background border-input text-foreground",
                      "data-ocid": "worker-edit-department"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-foreground/80 font-medium", children: "Photo" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    form.photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-12 h-12 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: form.photoUrl }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: ((_a = form.name) == null ? void 0 : _a.charAt(0)) ?? "?" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "file",
                        accept: "image/*",
                        className: "bg-background border-input text-foreground cursor-pointer",
                        "data-ocid": "worker-edit-photo",
                        onChange: async (e) => {
                          var _a2;
                          const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
                          if (!file) return;
                          try {
                            const dataUrl = await adminImageFileToDataUrl(file);
                            set("photoUrl", dataUrl);
                          } catch {
                            ue.error("Impossible de traiter l'image");
                          }
                        }
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-foreground/80 font-medium", children: "Bio" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      value: form.bio ?? "",
                      onChange: (e) => set("bio", e.target.value || void 0),
                      rows: 3,
                      className: "bg-background border-input text-foreground resize-none",
                      "data-ocid": "worker-edit-bio"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    onClick: () => setEditMode(false),
                    disabled: updateWorker.isPending,
                    children: "Annuler"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: handleSave,
                    disabled: updateWorker.isPending,
                    "data-ocid": "worker-save-btn",
                    children: updateWorker.isPending ? "Enregistrement…" : "Enregistrer"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function PendingWorkers({
  onViewProfile
}) {
  const { data: workers, isLoading, refetch } = useListPendingWorkers();
  const approve = useApproveWorker();
  const reject = useRejectWorker();
  async function handleApprove(id) {
    try {
      await approve.mutateAsync(id);
      ue.success("Employé approuvé");
      refetch();
    } catch {
      ue.error("Erreur lors de l'approbation");
    }
  }
  async function handleReject(id) {
    try {
      await reject.mutateAsync(id);
      ue.success("Employé rejeté");
      refetch();
    } catch {
      ue.error("Erreur lors du rejet");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", "data-ocid": "admin-pending-workers", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-3 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-5 h-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Employés en attente" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        workers && workers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-xs",
            children: workers.length
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-7 w-7",
            onClick: () => refetch(),
            "aria-label": "Actualiser",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) }) : !workers || workers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-10 text-center gap-2",
        "data-ocid": "pending-workers-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-10 h-10 text-green-400/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Aucun employé en attente d'approbation" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: workers.map((worker) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "pending-worker-row",
        className: "flex items-center gap-3 p-3 rounded-lg bg-background border border-border hover:border-primary/30 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-9 h-9 shrink-0", children: [
            worker.photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: worker.photoUrl, alt: worker.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary text-xs font-bold", children: workerInitials(worker.name) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: worker.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "Inscrit le ",
              formatDate(worker.registeredAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WorkerStatusBadge, { status: worker.status }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-8 px-2 text-xs text-muted-foreground hover:text-foreground",
                onClick: () => onViewProfile(worker),
                "data-ocid": "view-worker-profile-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5 mr-1" }),
                  "Voir profil"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 px-3 bg-green-600 hover:bg-green-500 text-white text-xs",
                onClick: () => handleApprove(worker.id),
                disabled: approve.isPending,
                "data-ocid": "approve-worker-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-3.5 h-3.5 mr-1" }),
                  "Approuver"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "destructive",
                className: "h-8 px-3 text-xs",
                onClick: () => handleReject(worker.id),
                disabled: reject.isPending,
                "data-ocid": "reject-worker-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-3.5 h-3.5 mr-1" }),
                  "Rejeter"
                ]
              }
            )
          ] })
        ]
      },
      worker.id.toString()
    )) }) })
  ] });
}
const BOOKING_TABS = [
  { value: "all", label: "Tous" },
  { value: BookingStatus.pending, label: "En attente" },
  { value: BookingStatus.confirmed, label: "Confirmés" },
  { value: BookingStatus.completed, label: "Terminés" },
  { value: BookingStatus.cancelled, label: "Annulés" }
];
function BookingRequests() {
  const { data: requests, isLoading, refetch } = useListAllRequests();
  const { data: allWorkers } = useListAllWorkers();
  const updateStatus = useAdminUpdateBookingStatus();
  const [tab, setTab] = reactExports.useState("all");
  const filtered = (requests ?? []).filter(
    (b) => tab === "all" ? true : b.status === tab
  );
  async function handleStatusChange(booking, status) {
    const workerId = booking.workerId;
    if (!workerId) {
      const fallback = (allWorkers ?? []).find((w) => w.status === "approved");
      if (!fallback) {
        ue.error("Aucun employé approuvé trouvé");
        return;
      }
      try {
        await updateStatus.mutateAsync({
          id: booking.id,
          workerId: fallback.id,
          status
        });
        ue.success("Statut mis à jour");
        refetch();
      } catch {
        ue.error("Erreur lors de la mise à jour");
      }
      return;
    }
    try {
      await updateStatus.mutateAsync({ id: booking.id, workerId, status });
      ue.success("Statut mis à jour");
      refetch();
    } catch {
      ue.error("Erreur lors de la mise à jour");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "bg-card border-border", "data-ocid": "admin-booking-requests", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-3 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Gestion des demandes" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        requests && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: requests.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-7 w-7",
            onClick: () => refetch(),
            "aria-label": "Actualiser",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: tab, onValueChange: setTab, className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TabsList, { className: "bg-background border border-border h-8 p-0.5 gap-0.5", children: BOOKING_TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        TabsTrigger,
        {
          value: t.value,
          "data-ocid": `booking-tab-${t.value}`,
          className: "text-xs h-7 px-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
          children: t.label
        },
        t.value
      )) }) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-10 text-center gap-2",
          "data-ocid": "booking-requests-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-10 h-10 text-muted-foreground/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Aucune demande dans cette catégorie" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border hover:bg-transparent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Équipement" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Employé" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Date début" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Date fin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Statut actuel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-muted-foreground text-xs", children: "Changer statut" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filtered.map((booking) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            "data-ocid": "booking-row",
            className: "border-border hover:bg-accent/20 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-sm font-medium text-foreground py-2.5", children: [
                "#",
                booking.equipmentId.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground py-2.5 max-w-[120px] truncate", children: booking.workerName || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-muted-foreground py-2.5 whitespace-nowrap", children: formatDate(booking.startDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-muted-foreground py-2.5 whitespace-nowrap", children: formatDate(booking.endDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingStatusBadge, { status: booking.status }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  className: "text-xs bg-background border border-input rounded-md px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary",
                  value: booking.status,
                  onChange: (e) => handleStatusChange(
                    booking,
                    e.target.value
                  ),
                  "data-ocid": "booking-status-select",
                  "aria-label": "Changer le statut",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: BookingStatus.pending, children: "En attente" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: BookingStatus.confirmed, children: "Confirmé" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: BookingStatus.completed, children: "Terminé" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: BookingStatus.cancelled, children: "Annulé" })
                  ]
                }
              ) })
            ]
          },
          booking.id.toString()
        )) })
      ] }) })
    ] })
  ] });
}
function EquipmentCheckout() {
  const {
    data: equipment,
    isLoading: equipLoading,
    refetch
  } = useListEquipment();
  const { data: allWorkers, isLoading: workersLoading } = useListAllWorkers();
  const forceCheckout = useAdminForceCheckout();
  const forceReturn = useAdminForceReturn();
  const [selectedWorker, setSelectedWorker] = reactExports.useState(
    {}
  );
  const approvedWorkers = (allWorkers ?? []).filter(
    (w) => w.status === "approved"
  );
  const isLoading = equipLoading || workersLoading;
  function setWorker(equipId, principalStr) {
    setSelectedWorker((prev) => ({ ...prev, [equipId]: principalStr }));
  }
  async function handleCheckout(item) {
    const principalStr = selectedWorker[item.id.toString()];
    if (!principalStr) {
      ue.error("Veuillez sélectionner un employé");
      return;
    }
    const worker = approvedWorkers.find(
      (w) => w.id.toString() === principalStr
    );
    if (!worker) {
      ue.error("Employé introuvable");
      return;
    }
    try {
      await forceCheckout.mutateAsync({
        equipmentId: item.id,
        workerId: worker.id
      });
      ue.success(`${item.name} marqué comme sorti`);
      setSelectedWorker((prev) => ({ ...prev, [item.id.toString()]: "" }));
      refetch();
    } catch {
      ue.error("Erreur lors de la sortie");
    }
  }
  async function handleReturn(item) {
    try {
      await forceReturn.mutateAsync(item.id);
      ue.success(`${item.name} marqué comme retourné`);
      refetch();
    } catch {
      ue.error("Erreur lors du retour");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "bg-card border-border",
      "data-ocid": "admin-equipment-checkout",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-3 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Sorties matériel" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            equipment && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: equipment.length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7",
                onClick: () => refetch(),
                "aria-label": "Actualiser",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)) }) : !equipment || equipment.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-10 text-center gap-2",
            "data-ocid": "equipment-checkout-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-10 h-10 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Aucun équipement disponible" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: equipment.map((item) => {
          const id = item.id.toString();
          const canCheckout = item.status === EquipmentStatus.available;
          const canReturn = item.status === EquipmentStatus.checkedOut || item.status === EquipmentStatus.inUse;
          const noApprovedWorkers = approvedWorkers.length === 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "equipment-checkout-row",
              className: "flex items-center gap-3 p-3 rounded-lg bg-background border border-border hover:border-primary/30 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: item.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: item.category })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(EquipmentStatusBadge, { status: item.status }),
                canCheckout && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      className: "text-xs bg-background border border-input rounded-md px-2 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed w-40",
                      value: selectedWorker[id] ?? "",
                      onChange: (e) => setWorker(id, e.target.value),
                      disabled: noApprovedWorkers,
                      "data-ocid": "checkout-worker-select",
                      "aria-label": "Sélectionner un employé",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: noApprovedWorkers ? "Aucun employé approuvé" : "Choisir un employé" }),
                        approvedWorkers.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: w.id.toString(), children: w.name }, w.id.toString()))
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      className: "h-8 px-3 text-xs bg-purple-600 hover:bg-purple-500 text-white",
                      onClick: () => handleCheckout(item),
                      disabled: forceCheckout.isPending || noApprovedWorkers || !selectedWorker[id],
                      "data-ocid": "force-checkout-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5 mr-1" }),
                        "Forcer sortie"
                      ]
                    }
                  )
                ] }),
                canReturn && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    className: "h-8 px-3 text-xs bg-green-600 hover:bg-green-500 text-white shrink-0",
                    onClick: () => handleReturn(item),
                    disabled: forceReturn.isPending,
                    "data-ocid": "force-return-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 mr-1" }),
                      "Forcer retour"
                    ]
                  }
                )
              ]
            },
            id
          );
        }) }) })
      ]
    }
  );
}
function Admin() {
  const { data: isAdmin, isLoading } = useIsAdmin();
  const navigate = useNavigate();
  const [profileWorker, setProfileWorker] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!isLoading && isAdmin === false) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isLoading, navigate]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-64" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" })
    ] });
  }
  if (!isAdmin) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: "Administration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Panneau de contrôle administrateur" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PendingWorkers, { onViewProfile: setProfileWorker }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BookingRequests, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EquipmentCheckout, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      WorkerProfileModal,
      {
        worker: profileWorker,
        onClose: () => setProfileWorker(null)
      }
    )
  ] });
}
export {
  Admin as default
};
