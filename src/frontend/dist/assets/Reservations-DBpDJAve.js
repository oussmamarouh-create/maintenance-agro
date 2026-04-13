import { c as createLucideIcon, m as useListBookings, n as useListEquipment, r as reactExports, j as jsxRuntimeExports, S as Skeleton, C as CalendarCheck, X, o as useCreateBooking, p as useUpdateBooking, B as BookingStatus, q as useDeleteBooking, E as EquipmentStatus } from "./index-xCKZxBCG.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-VptuWniF.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { L as Label, u as ue } from "./index-EyWq358I.js";
import { P as Plus, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D-CjMplS.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-4U2LcxMb.js";
import { T as Textarea } from "./textarea-DBUre_fU.js";
import { T as Trash2 } from "./trash-2-CcW2LTJp.js";
import { S as Search } from "./search-DSNSHY3V.js";
import { C as Check } from "./check-DgTLJzl1.js";
import "./index-BMbOf1XO.js";
import "./index-CuaBjr9k.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
import "./index-tIaqeGoJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
];
const List = createLucideIcon("list", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const STATUS_LABELS = {
  [BookingStatus.confirmed]: "Confirmé",
  [BookingStatus.pending]: "En Attente",
  [BookingStatus.completed]: "Complété",
  [BookingStatus.cancelled]: "Annulé"
};
const STATUS_COLORS = {
  [BookingStatus.confirmed]: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  [BookingStatus.pending]: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  [BookingStatus.completed]: "bg-primary/15 text-primary border-primary/25",
  [BookingStatus.cancelled]: "bg-destructive/15 text-destructive border-destructive/25"
};
const EQUIPMENT_STATUS_LABELS = {
  [EquipmentStatus.available]: "Disponible",
  [EquipmentStatus.inUse]: "En cours",
  [EquipmentStatus.maintenance]: "En maintenance",
  [EquipmentStatus.checkedOut]: "Sorti"
};
const EQUIPMENT_STATUS_COLORS = {
  [EquipmentStatus.available]: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  [EquipmentStatus.inUse]: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  [EquipmentStatus.maintenance]: "bg-muted-foreground/15 text-muted-foreground border-border",
  [EquipmentStatus.checkedOut]: "bg-purple-500/15 text-purple-400 border-purple-500/25"
};
function tsToInputDate(ts) {
  return new Date(Number(ts) / 1e6).toISOString().split("T")[0];
}
function inputDateToTs(s) {
  return BigInt(new Date(s).getTime() * 1e6);
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function equipmentName(eq, id) {
  var _a;
  return ((_a = eq == null ? void 0 : eq.find((e) => e.id === id)) == null ? void 0 : _a.name) ?? `#${id}`;
}
function EquipmentCombobox({
  value,
  onChange,
  equipment,
  showAll = false
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [search, setSearch] = reactExports.useState("");
  const [showAllLocal, setShowAllLocal] = reactExports.useState(showAll);
  const containerRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  const listRef = reactExports.useRef(null);
  const [highlighted, setHighlighted] = reactExports.useState(0);
  const selected = equipment == null ? void 0 : equipment.find((e) => e.id.toString() === value);
  const filtered = (equipment ?? []).filter((eq) => {
    const matchSearch = !search.trim() || eq.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchStatus = showAllLocal || eq.status === EquipmentStatus.available;
    return matchSearch && matchStatus;
  });
  const prevSearch = reactExports.useRef(search);
  if (prevSearch.current !== search) {
    prevSearch.current = search;
    if (highlighted !== 0) setHighlighted(0);
  }
  reactExports.useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);
  function handleKeyDown(e) {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter") {
        setOpen(true);
        e.preventDefault();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      setHighlighted((h) => Math.max(h - 1, 0));
      e.preventDefault();
    } else if (e.key === "Enter") {
      if (filtered[highlighted]) {
        onChange(filtered[highlighted].id.toString());
        setOpen(false);
        setSearch("");
      }
      e.preventDefault();
    } else if (e.key === "Escape") {
      setOpen(false);
      setSearch("");
    }
  }
  function handleSelect(eq) {
    onChange(eq.id.toString());
    setOpen(false);
    setSearch("");
  }
  function handleOpenToggle() {
    setOpen((v) => !v);
    if (!open) {
      setTimeout(() => {
        var _a;
        return (_a = inputRef.current) == null ? void 0 : _a.focus();
      }, 50);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, className: "relative", "data-ocid": "equipment-combobox", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-input bg-secondary text-sm text-foreground hover:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary transition-colors",
        onClick: handleOpenToggle,
        "aria-expanded": open,
        "aria-haspopup": "listbox",
        "data-ocid": "booking-equipment-select",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: selected ? "text-foreground" : "text-muted-foreground",
              children: selected ? selected.name : "Sélectionner un équipement…"
            }
          ),
          selected ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-[10px] border shrink-0 ${EQUIPMENT_STATUS_COLORS[selected.status]}`,
              children: EQUIPMENT_STATUS_LABELS[selected.status]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: listRef,
        className: "absolute z-50 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: inputRef,
                type: "text",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                onKeyDown: handleKeyDown,
                placeholder: "Rechercher un équipement…",
                className: "w-full pl-8 pr-3 py-1.5 text-xs bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary",
                "aria-label": "Rechercher un équipement"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-1.5 border-b border-border flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowAllLocal((v) => !v),
              className: `text-[11px] px-2 py-0.5 rounded-full border transition-colors ${showAllLocal ? "bg-primary/20 border-primary/40 text-primary" : "bg-muted border-border text-muted-foreground hover:text-foreground"}`,
              children: showAllLocal ? "Tous les équipements" : "Disponibles seulement"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-52 overflow-y-auto", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-4 text-center text-sm text-muted-foreground", children: "Aucun équipement trouvé" }) : filtered.map((eq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "aria-pressed": eq.id.toString() === value,
              onClick: () => handleSelect(eq),
              onMouseEnter: () => setHighlighted(idx),
              className: `w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left transition-colors ${idx === highlighted ? "bg-accent/30" : "hover:bg-muted/30"} ${eq.id.toString() === value ? "text-foreground" : "text-foreground/90"}`,
              "data-ocid": "equipment-option",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                  eq.id.toString() === value ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-primary shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium", children: eq.name }),
                  eq.category && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground truncate hidden sm:inline", children: [
                    "· ",
                    eq.category
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-[10px] border shrink-0 ${EQUIPMENT_STATUS_COLORS[eq.status]}`,
                    children: EQUIPMENT_STATUS_LABELS[eq.status]
                  }
                )
              ]
            },
            eq.id.toString()
          )) })
        ]
      }
    )
  ] });
}
const defaultForm = () => ({
  equipmentId: "",
  startDate: "",
  endDate: "",
  status: BookingStatus.pending,
  notes: ""
});
function BookingFormDialog({
  open,
  onClose,
  editing,
  equipment
}) {
  const createBooking = useCreateBooking();
  const updateBooking = useUpdateBooking();
  const [form, setForm] = reactExports.useState(defaultForm());
  reactExports.useEffect(() => {
    if (open) {
      if (editing) {
        setForm({
          equipmentId: editing.equipmentId.toString(),
          startDate: tsToInputDate(editing.startDate),
          endDate: tsToInputDate(editing.endDate),
          status: editing.status,
          notes: editing.notes
        });
      } else {
        setForm(defaultForm());
      }
    }
  }, [open, editing]);
  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const isValid = form.equipmentId && form.startDate && form.endDate && form.startDate <= form.endDate;
  async function handleSubmit() {
    if (!isValid) return;
    try {
      if (editing) {
        const req = {
          id: editing.id,
          equipmentId: BigInt(form.equipmentId),
          startDate: inputDateToTs(form.startDate),
          endDate: inputDateToTs(form.endDate),
          status: form.status,
          notes: form.notes
        };
        await updateBooking.mutateAsync(req);
        ue.success("Réservation mise à jour");
      } else {
        const req = {
          equipmentId: BigInt(form.equipmentId),
          startDate: inputDateToTs(form.startDate),
          endDate: inputDateToTs(form.endDate),
          status: form.status,
          notes: form.notes
        };
        await createBooking.mutateAsync(req);
        ue.success("Réservation créée");
      }
      onClose();
    } catch {
      ue.error("Une erreur est survenue");
    }
  }
  const busy = createBooking.isPending || updateBooking.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: editing ? "Modifier la réservation" : "Nouvelle réservation" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground/80 text-xs font-medium", children: "Équipement" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EquipmentCombobox,
          {
            value: form.equipmentId,
            onChange: (v) => set("equipmentId", v),
            equipment
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground/80 text-xs font-medium", children: "Date début" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "date",
              value: form.startDate,
              onChange: (e) => set("startDate", e.target.value),
              className: "bg-secondary border-border",
              "data-ocid": "booking-start-date"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground/80 text-xs font-medium", children: "Date fin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "date",
              value: form.endDate,
              min: form.startDate,
              onChange: (e) => set("endDate", e.target.value),
              className: "bg-secondary border-border",
              "data-ocid": "booking-end-date"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground/80 text-xs font-medium", children: "Statut" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.status,
            onValueChange: (v) => set("status", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "bg-secondary border-border",
                  "data-ocid": "booking-status-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: Object.values(BookingStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: STATUS_LABELS[s] }, s)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground/80 text-xs font-medium", children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            placeholder: "Notes optionnelles…",
            value: form.notes,
            onChange: (e) => set("notes", e.target.value),
            className: "bg-secondary border-border resize-none",
            rows: 3,
            "data-ocid": "booking-notes"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 sm:gap-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", onClick: onClose, disabled: busy, children: "Annuler" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleSubmit,
          disabled: !isValid || busy,
          "data-ocid": "booking-submit-btn",
          children: busy ? "Enregistrement…" : editing ? "Enregistrer" : "Créer"
        }
      )
    ] })
  ] }) });
}
function DeleteDialog({
  booking,
  equipment,
  onClose
}) {
  const deleteBooking = useDeleteBooking();
  async function handleDelete() {
    if (!booking) return;
    try {
      await deleteBooking.mutateAsync(booking.id);
      ue.success("Réservation supprimée");
      onClose();
    } catch {
      ue.error("Impossible de supprimer");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!booking, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Supprimer la réservation ?" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
      "La réservation de",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: booking ? equipmentName(equipment, booking.equipmentId) : "" }),
      " ",
      "sera définitivement supprimée."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 sm:gap-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          onClick: onClose,
          disabled: deleteBooking.isPending,
          children: "Annuler"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "destructive",
          onClick: handleDelete,
          disabled: deleteBooking.isPending,
          "data-ocid": "booking-delete-confirm-btn",
          children: deleteBooking.isPending ? "Suppression…" : "Supprimer"
        }
      )
    ] })
  ] }) });
}
function BookingTable({
  bookings,
  equipment,
  isLoading,
  onEdit,
  onDelete,
  onAdd
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, n)) });
  }
  if (!bookings || bookings.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-3 text-center",
        "data-ocid": "bookings-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-8 h-8 text-primary/60" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Aucune réservation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Créez votre première réservation d'équipement." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "mt-1 gap-1.5",
              onClick: onAdd,
              "data-ocid": "add-first-booking-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Nouvelle réservation"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [
      "Équipement",
      "Date Début",
      "Date Fin",
      "Statut",
      "Notes",
      "Actions"
    ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "th",
      {
        className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap",
        children: col
      },
      col
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: bookings.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "hover:bg-muted/20 transition-colors group",
        "data-ocid": "booking-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground whitespace-nowrap", children: equipmentName(equipment, b.equipmentId) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: formatDate(b.startDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: formatDate(b.endDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-[11px] border ${STATUS_COLORS[b.status]} whitespace-nowrap`,
              children: STATUS_LABELS[b.status]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground max-w-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: b.notes || "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7 text-muted-foreground hover:text-foreground",
                onClick: () => onEdit(b),
                "aria-label": "Modifier",
                "data-ocid": "booking-edit-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7 text-muted-foreground hover:text-destructive",
                onClick: () => onDelete(b),
                "aria-label": "Supprimer",
                "data-ocid": "booking-delete-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ] }) })
        ]
      },
      b.id.toString()
    )) })
  ] }) });
}
function CalendarView({
  bookings,
  equipment,
  isLoading
}) {
  const today = /* @__PURE__ */ new Date();
  const [year, setYear] = reactExports.useState(today.getFullYear());
  const [month, setMonth] = reactExports.useState(today.getMonth());
  const [selectedDate, setSelectedDate] = reactExports.useState(null);
  const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const MONTHS = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre"
  ];
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;
  function prevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
    setSelectedDate(null);
  }
  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
    setSelectedDate(null);
  }
  function dateKey(d) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  function bookingsOnDate(dateStr) {
    if (!bookings) return [];
    const d = new Date(dateStr).getTime();
    return bookings.filter((b) => {
      const start = Number(b.startDate) / 1e6;
      const end = Number(b.endDate) / 1e6;
      return d >= start && d <= end;
    });
  }
  const selectedBookings = selectedDate ? bookingsOnDate(selectedDate) : [];
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[420px] rounded-lg" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-card border border-border rounded-lg p-4 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: prevMonth,
            "aria-label": "Mois précédent",
            "data-ocid": "cal-prev-btn",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-semibold text-foreground text-sm", children: [
          MONTHS[month],
          " ",
          year
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: nextMonth,
            "aria-label": "Mois suivant",
            "data-ocid": "cal-next-btn",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 mb-1", children: DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center text-[10px] font-semibold text-muted-foreground uppercase py-1",
          children: d
        },
        d
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-0.5", children: [
        Array.from(
          { length: startOffset },
          (_, i) => `blank-${year}-${month}-${i}`
        ).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, k)),
        Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
          const key = dateKey(d);
          const hasBookings = bookingsOnDate(key).length > 0;
          const isToday = key === todayKey;
          const isSelected = key === selectedDate;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setSelectedDate(isSelected ? null : key),
              "data-ocid": "cal-day-cell",
              className: [
                "relative flex flex-col items-center justify-start rounded-md p-1 min-h-[40px] text-xs transition-colors",
                isSelected ? "bg-primary text-primary-foreground" : isToday ? "border border-primary/60 text-foreground" : "text-foreground/80 hover:bg-muted/30"
              ].join(" "),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium leading-none", children: d }),
                hasBookings && !isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" }),
                hasBookings && isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 w-1.5 h-1.5 rounded-full bg-primary-foreground/80 shrink-0" })
              ]
            },
            d
          );
        })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "lg:w-72 bg-card border border-border rounded-lg p-4 flex flex-col gap-3",
        "data-ocid": "cal-side-panel",
        children: selectedDate ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: new Date(selectedDate).toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long"
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedDate(null),
                className: "text-muted-foreground hover:text-foreground transition-colors",
                "aria-label": "Fermer",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          selectedBookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-6", children: "Aucune réservation ce jour." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 overflow-y-auto scrollbar-thin max-h-80", children: selectedBookings.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-secondary rounded-md p-3 space-y-1",
              "data-ocid": "cal-booking-item",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: equipmentName(equipment, b.equipmentId) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-[10px] border shrink-0 ${STATUS_COLORS[b.status]}`,
                      children: STATUS_LABELS[b.status]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  formatDate(b.startDate),
                  " → ",
                  formatDate(b.endDate)
                ] }),
                b.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: b.notes })
              ]
            },
            b.id.toString()
          )) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full py-8 gap-2 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-8 h-8 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Cliquez sur une date pour voir les réservations." })
        ] })
      }
    )
  ] });
}
function Reservations() {
  const { data: bookings, isLoading: loadingBookings } = useListBookings();
  const { data: equipment } = useListEquipment();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editingBooking, setEditingBooking] = reactExports.useState(null);
  const [deletingBooking, setDeletingBooking] = reactExports.useState(null);
  function openCreate() {
    setEditingBooking(null);
    setFormOpen(true);
  }
  function openEdit(b) {
    setEditingBooking(b);
    setFormOpen(true);
  }
  function closeForm() {
    setFormOpen(false);
    setEditingBooking(null);
  }
  const count = (bookings == null ? void 0 : bookings.length) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Réservations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
          count,
          " réservation",
          count !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-2",
          onClick: openCreate,
          "data-ocid": "add-booking-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Nouvelle réservation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Nouvelle" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "liste", className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TabsList,
        {
          className: "bg-secondary border border-border h-9",
          "data-ocid": "reservations-tabs",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "liste",
                className: "gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                "data-ocid": "tab-liste",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-3.5 h-3.5" }),
                  "Liste"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "calendrier",
                className: "gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                "data-ocid": "tab-calendrier",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5" }),
                  "Calendrier"
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "liste", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookingTable,
        {
          bookings,
          equipment,
          isLoading: loadingBookings,
          onEdit: openEdit,
          onDelete: setDeletingBooking,
          onAdd: openCreate
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "calendrier", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CalendarView,
        {
          bookings,
          equipment,
          isLoading: loadingBookings
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookingFormDialog,
      {
        open: formOpen,
        onClose: closeForm,
        editing: editingBooking,
        equipment
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteDialog,
      {
        booking: deletingBooking,
        equipment,
        onClose: () => setDeletingBooking(null)
      }
    )
  ] });
}
export {
  Reservations as default
};
