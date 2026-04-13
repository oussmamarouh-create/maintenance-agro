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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateBooking,
  useDeleteBooking,
  useListBookings,
  useListEquipment,
  useUpdateBooking,
} from "@/hooks/useApi";
import type {
  Booking,
  CreateBookingRequest,
  Equipment,
  UpdateBookingRequest,
} from "@/types";
import { BookingStatus, EquipmentStatus } from "@/types";
import {
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Edit2,
  List,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

/* ── helpers ─────────────────────────────────────────────────── */

const STATUS_LABELS: Record<BookingStatus, string> = {
  [BookingStatus.confirmed]: "Confirmé",
  [BookingStatus.pending]: "En Attente",
  [BookingStatus.completed]: "Complété",
  [BookingStatus.cancelled]: "Annulé",
};

const STATUS_COLORS: Record<BookingStatus, string> = {
  [BookingStatus.confirmed]:
    "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  [BookingStatus.pending]: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  [BookingStatus.completed]: "bg-primary/15 text-primary border-primary/25",
  [BookingStatus.cancelled]:
    "bg-destructive/15 text-destructive border-destructive/25",
};

const EQUIPMENT_STATUS_LABELS: Record<EquipmentStatus, string> = {
  [EquipmentStatus.available]: "Disponible",
  [EquipmentStatus.inUse]: "En cours",
  [EquipmentStatus.maintenance]: "En maintenance",
  [EquipmentStatus.checkedOut]: "Sorti",
};

const EQUIPMENT_STATUS_COLORS: Record<EquipmentStatus, string> = {
  [EquipmentStatus.available]:
    "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  [EquipmentStatus.inUse]: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  [EquipmentStatus.maintenance]:
    "bg-muted-foreground/15 text-muted-foreground border-border",
  [EquipmentStatus.checkedOut]:
    "bg-purple-500/15 text-purple-400 border-purple-500/25",
};

function tsToInputDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toISOString().split("T")[0];
}

function inputDateToTs(s: string): bigint {
  return BigInt(new Date(s).getTime() * 1_000_000);
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function equipmentName(eq: Equipment[] | undefined, id: bigint): string {
  return eq?.find((e) => e.id === id)?.name ?? `#${id}`;
}

/* ── Equipment Combobox ──────────────────────────────────────── */

interface EquipmentComboboxProps {
  value: string;
  onChange: (v: string) => void;
  equipment: Equipment[] | undefined;
  showAll?: boolean;
}

function EquipmentCombobox({
  value,
  onChange,
  equipment,
  showAll = false,
}: EquipmentComboboxProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showAllLocal, setShowAllLocal] = useState(showAll);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [highlighted, setHighlighted] = useState(0);

  const selected = equipment?.find((e) => e.id.toString() === value);

  const filtered = (equipment ?? []).filter((eq) => {
    const matchSearch =
      !search.trim() ||
      eq.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchStatus = showAllLocal || eq.status === EquipmentStatus.available;
    return matchSearch && matchStatus;
  });

  // Reset highlighted on search change
  const prevSearch = useRef(search);
  if (prevSearch.current !== search) {
    prevSearch.current = search;
    if (highlighted !== 0) setHighlighted(0);
  }

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent) {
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

  function handleSelect(eq: Equipment) {
    onChange(eq.id.toString());
    setOpen(false);
    setSearch("");
  }

  function handleOpenToggle() {
    setOpen((v) => !v);
    if (!open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }

  return (
    <div ref={containerRef} className="relative" data-ocid="equipment-combobox">
      {/* Trigger button */}
      <button
        type="button"
        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-input bg-secondary text-sm text-foreground hover:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
        onClick={handleOpenToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        data-ocid="booking-equipment-select"
      >
        <span
          className={selected ? "text-foreground" : "text-muted-foreground"}
        >
          {selected ? selected.name : "Sélectionner un équipement…"}
        </span>
        {selected ? (
          <Badge
            variant="outline"
            className={`text-[10px] border shrink-0 ${EQUIPMENT_STATUS_COLORS[selected.status]}`}
          >
            {EQUIPMENT_STATUS_LABELS[selected.status]}
          </Badge>
        ) : (
          <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          ref={listRef}
          className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg overflow-hidden"
        >
          {/* Search input */}
          <div className="p-2 border-b border-border">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Rechercher un équipement…"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                aria-label="Rechercher un équipement"
              />
            </div>
          </div>

          {/* Toggle show all */}
          <div className="px-2 py-1.5 border-b border-border flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowAllLocal((v) => !v)}
              className={`text-[11px] px-2 py-0.5 rounded-full border transition-colors ${
                showAllLocal
                  ? "bg-primary/20 border-primary/40 text-primary"
                  : "bg-muted border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {showAllLocal ? "Tous les équipements" : "Disponibles seulement"}
            </button>
          </div>

          {/* Options list */}
          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-muted-foreground">
                Aucun équipement trouvé
              </div>
            ) : (
              filtered.map((eq, idx) => (
                <button
                  type="button"
                  key={eq.id.toString()}
                  aria-pressed={eq.id.toString() === value}
                  onClick={() => handleSelect(eq)}
                  onMouseEnter={() => setHighlighted(idx)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left transition-colors ${
                    idx === highlighted ? "bg-accent/30" : "hover:bg-muted/30"
                  } ${eq.id.toString() === value ? "text-foreground" : "text-foreground/90"}`}
                  data-ocid="equipment-option"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {eq.id.toString() === value ? (
                      <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                    ) : (
                      <span className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span className="truncate font-medium">{eq.name}</span>
                    {eq.category && (
                      <span className="text-xs text-muted-foreground truncate hidden sm:inline">
                        · {eq.category}
                      </span>
                    )}
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[10px] border shrink-0 ${EQUIPMENT_STATUS_COLORS[eq.status]}`}
                  >
                    {EQUIPMENT_STATUS_LABELS[eq.status]}
                  </Badge>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── form state ──────────────────────────────────────────────── */

interface FormState {
  equipmentId: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  notes: string;
}

const defaultForm = (): FormState => ({
  equipmentId: "",
  startDate: "",
  endDate: "",
  status: BookingStatus.pending,
  notes: "",
});

/* ── BookingForm dialog ──────────────────────────────────────── */

function BookingFormDialog({
  open,
  onClose,
  editing,
  equipment,
}: {
  open: boolean;
  onClose: () => void;
  editing: Booking | null;
  equipment: Equipment[] | undefined;
}) {
  const createBooking = useCreateBooking();
  const updateBooking = useUpdateBooking();
  const [form, setForm] = useState<FormState>(defaultForm());

  useEffect(() => {
    if (open) {
      if (editing) {
        setForm({
          equipmentId: editing.equipmentId.toString(),
          startDate: tsToInputDate(editing.startDate),
          endDate: tsToInputDate(editing.endDate),
          status: editing.status,
          notes: editing.notes,
        });
      } else {
        setForm(defaultForm());
      }
    }
  }, [open, editing]);

  const set = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const isValid =
    form.equipmentId &&
    form.startDate &&
    form.endDate &&
    form.startDate <= form.endDate;

  async function handleSubmit() {
    if (!isValid) return;
    try {
      if (editing) {
        const req: UpdateBookingRequest = {
          id: editing.id,
          equipmentId: BigInt(form.equipmentId),
          startDate: inputDateToTs(form.startDate),
          endDate: inputDateToTs(form.endDate),
          status: form.status,
          notes: form.notes,
        };
        await updateBooking.mutateAsync(req);
        toast.success("Réservation mise à jour");
      } else {
        const req: CreateBookingRequest = {
          equipmentId: BigInt(form.equipmentId),
          startDate: inputDateToTs(form.startDate),
          endDate: inputDateToTs(form.endDate),
          status: form.status,
          notes: form.notes,
        };
        await createBooking.mutateAsync(req);
        toast.success("Réservation créée");
      }
      onClose();
    } catch {
      toast.error("Une erreur est survenue");
    }
  }

  const busy = createBooking.isPending || updateBooking.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-card border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            {editing ? "Modifier la réservation" : "Nouvelle réservation"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Équipement — searchable combobox */}
          <div className="space-y-1.5">
            <Label className="text-foreground/80 text-xs font-medium">
              Équipement
            </Label>
            <EquipmentCombobox
              value={form.equipmentId}
              onChange={(v) => set("equipmentId", v)}
              equipment={equipment}
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-foreground/80 text-xs font-medium">
                Date début
              </Label>
              <Input
                type="date"
                value={form.startDate}
                onChange={(e) => set("startDate", e.target.value)}
                className="bg-secondary border-border"
                data-ocid="booking-start-date"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-foreground/80 text-xs font-medium">
                Date fin
              </Label>
              <Input
                type="date"
                value={form.endDate}
                min={form.startDate}
                onChange={(e) => set("endDate", e.target.value)}
                className="bg-secondary border-border"
                data-ocid="booking-end-date"
              />
            </div>
          </div>

          {/* Statut */}
          <div className="space-y-1.5">
            <Label className="text-foreground/80 text-xs font-medium">
              Statut
            </Label>
            <Select
              value={form.status}
              onValueChange={(v) => set("status", v as BookingStatus)}
            >
              <SelectTrigger
                className="bg-secondary border-border"
                data-ocid="booking-status-select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {Object.values(BookingStatus).map((s) => (
                  <SelectItem key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <Label className="text-foreground/80 text-xs font-medium">
              Notes
            </Label>
            <Textarea
              placeholder="Notes optionnelles…"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              className="bg-secondary border-border resize-none"
              rows={3}
              data-ocid="booking-notes"
            />
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={onClose} disabled={busy}>
            Annuler
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!isValid || busy}
            data-ocid="booking-submit-btn"
          >
            {busy ? "Enregistrement…" : editing ? "Enregistrer" : "Créer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ── DeleteConfirm dialog ────────────────────────────────────── */

function DeleteDialog({
  booking,
  equipment,
  onClose,
}: {
  booking: Booking | null;
  equipment: Equipment[] | undefined;
  onClose: () => void;
}) {
  const deleteBooking = useDeleteBooking();

  async function handleDelete() {
    if (!booking) return;
    try {
      await deleteBooking.mutateAsync(booking.id);
      toast.success("Réservation supprimée");
      onClose();
    } catch {
      toast.error("Impossible de supprimer");
    }
  }

  return (
    <Dialog open={!!booking} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-card border-border max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Supprimer la réservation ?
          </DialogTitle>
        </DialogHeader>
        <p className="text-muted-foreground text-sm">
          La réservation de{" "}
          <span className="text-foreground font-medium">
            {booking ? equipmentName(equipment, booking.equipmentId) : ""}
          </span>{" "}
          sera définitivement supprimée.
        </p>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={deleteBooking.isPending}
          >
            Annuler
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteBooking.isPending}
            data-ocid="booking-delete-confirm-btn"
          >
            {deleteBooking.isPending ? "Suppression…" : "Supprimer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ── List view ───────────────────────────────────────────────── */

function BookingTable({
  bookings,
  equipment,
  isLoading,
  onEdit,
  onDelete,
  onAdd,
}: {
  bookings: Booking[] | undefined;
  equipment: Equipment[] | undefined;
  isLoading: boolean;
  onEdit: (b: Booking) => void;
  onDelete: (b: Booking) => void;
  onAdd: () => void;
}) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 gap-3 text-center"
        data-ocid="bookings-empty"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
          <CalendarCheck className="w-8 h-8 text-primary/60" />
        </div>
        <p className="font-display font-semibold text-foreground">
          Aucune réservation
        </p>
        <p className="text-muted-foreground text-sm max-w-xs">
          Créez votre première réservation d&apos;équipement.
        </p>
        <Button
          size="sm"
          className="mt-1 gap-1.5"
          onClick={onAdd}
          data-ocid="add-first-booking-btn"
        >
          <Plus className="w-4 h-4" />
          Nouvelle réservation
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {[
              "Équipement",
              "Date Début",
              "Date Fin",
              "Statut",
              "Notes",
              "Actions",
            ].map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bookings.map((b) => (
            <tr
              key={b.id.toString()}
              className="hover:bg-muted/20 transition-colors group"
              data-ocid="booking-row"
            >
              <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                {equipmentName(equipment, b.equipmentId)}
              </td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                {formatDate(b.startDate)}
              </td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                {formatDate(b.endDate)}
              </td>
              <td className="px-4 py-3">
                <Badge
                  variant="outline"
                  className={`text-[11px] border ${STATUS_COLORS[b.status]} whitespace-nowrap`}
                >
                  {STATUS_LABELS[b.status]}
                </Badge>
              </td>
              <td className="px-4 py-3 text-muted-foreground max-w-[200px]">
                <span className="line-clamp-1">{b.notes || "—"}</span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-foreground"
                    onClick={() => onEdit(b)}
                    aria-label="Modifier"
                    data-ocid="booking-edit-btn"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    onClick={() => onDelete(b)}
                    aria-label="Supprimer"
                    data-ocid="booking-delete-btn"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Calendar view ───────────────────────────────────────────── */

function CalendarView({
  bookings,
  equipment,
  isLoading,
}: {
  bookings: Booking[] | undefined;
  equipment: Equipment[] | undefined;
  isLoading: boolean;
}) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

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
    "Décembre",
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

  function dateKey(d: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  function bookingsOnDate(dateStr: string): Booking[] {
    if (!bookings) return [];
    const d = new Date(dateStr).getTime();
    return bookings.filter((b) => {
      const start = Number(b.startDate) / 1_000_000;
      const end = Number(b.endDate) / 1_000_000;
      return d >= start && d <= end;
    });
  }

  const selectedBookings = selectedDate ? bookingsOnDate(selectedDate) : [];
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (isLoading) return <Skeleton className="h-[420px] rounded-lg" />;

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <div className="flex-1 bg-card border border-border rounded-lg p-4 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={prevMonth}
            aria-label="Mois précédent"
            data-ocid="cal-prev-btn"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="font-display font-semibold text-foreground text-sm">
            {MONTHS[month]} {year}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={nextMonth}
            aria-label="Mois suivant"
            data-ocid="cal-next-btn"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-7 mb-1">
          {DAYS.map((d) => (
            <div
              key={d}
              className="text-center text-[10px] font-semibold text-muted-foreground uppercase py-1"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-0.5">
          {Array.from(
            { length: startOffset },
            (_, i) => `blank-${year}-${month}-${i}`,
          ).map((k) => (
            <div key={k} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
            const key = dateKey(d);
            const hasBookings = bookingsOnDate(key).length > 0;
            const isToday = key === todayKey;
            const isSelected = key === selectedDate;
            return (
              <button
                type="button"
                key={d}
                onClick={() => setSelectedDate(isSelected ? null : key)}
                data-ocid="cal-day-cell"
                className={[
                  "relative flex flex-col items-center justify-start rounded-md p-1 min-h-[40px] text-xs transition-colors",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : isToday
                      ? "border border-primary/60 text-foreground"
                      : "text-foreground/80 hover:bg-muted/30",
                ].join(" ")}
              >
                <span className="font-medium leading-none">{d}</span>
                {hasBookings && !isSelected && (
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                )}
                {hasBookings && isSelected && (
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-primary-foreground/80 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="lg:w-72 bg-card border border-border rounded-lg p-4 flex flex-col gap-3"
        data-ocid="cal-side-panel"
      >
        {selectedDate ? (
          <>
            <div className="flex items-center justify-between">
              <p className="font-display font-semibold text-foreground text-sm">
                {new Date(selectedDate).toLocaleDateString("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </p>
              <button
                type="button"
                onClick={() => setSelectedDate(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {selectedBookings.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-6">
                Aucune réservation ce jour.
              </p>
            ) : (
              <div className="space-y-2 overflow-y-auto scrollbar-thin max-h-80">
                {selectedBookings.map((b) => (
                  <div
                    key={b.id.toString()}
                    className="bg-secondary rounded-md p-3 space-y-1"
                    data-ocid="cal-booking-item"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-foreground truncate">
                        {equipmentName(equipment, b.equipmentId)}
                      </p>
                      <Badge
                        variant="outline"
                        className={`text-[10px] border shrink-0 ${STATUS_COLORS[b.status]}`}
                      >
                        {STATUS_LABELS[b.status]}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(b.startDate)} → {formatDate(b.endDate)}
                    </p>
                    {b.notes && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {b.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full py-8 gap-2 text-center">
            <CalendarDays className="w-8 h-8 text-muted-foreground/40" />
            <p className="text-muted-foreground text-sm">
              Cliquez sur une date pour voir les réservations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main page ───────────────────────────────────────────────── */

export default function Reservations() {
  const { data: bookings, isLoading: loadingBookings } = useListBookings();
  const { data: equipment } = useListEquipment();

  const [formOpen, setFormOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [deletingBooking, setDeletingBooking] = useState<Booking | null>(null);

  function openCreate() {
    setEditingBooking(null);
    setFormOpen(true);
  }

  function openEdit(b: Booking) {
    setEditingBooking(b);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingBooking(null);
  }

  const count = bookings?.length ?? 0;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            Réservations
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {count} réservation{count !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          size="sm"
          className="gap-2"
          onClick={openCreate}
          data-ocid="add-booking-btn"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Nouvelle réservation</span>
          <span className="sm:hidden">Nouvelle</span>
        </Button>
      </div>

      <Tabs defaultValue="liste" className="space-y-4">
        <TabsList
          className="bg-secondary border border-border h-9"
          data-ocid="reservations-tabs"
        >
          <TabsTrigger
            value="liste"
            className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            data-ocid="tab-liste"
          >
            <List className="w-3.5 h-3.5" />
            Liste
          </TabsTrigger>
          <TabsTrigger
            value="calendrier"
            className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            data-ocid="tab-calendrier"
          >
            <CalendarDays className="w-3.5 h-3.5" />
            Calendrier
          </TabsTrigger>
        </TabsList>

        <TabsContent value="liste">
          <BookingTable
            bookings={bookings}
            equipment={equipment}
            isLoading={loadingBookings}
            onEdit={openEdit}
            onDelete={setDeletingBooking}
            onAdd={openCreate}
          />
        </TabsContent>

        <TabsContent value="calendrier">
          <CalendarView
            bookings={bookings}
            equipment={equipment}
            isLoading={loadingBookings}
          />
        </TabsContent>
      </Tabs>

      <BookingFormDialog
        open={formOpen}
        onClose={closeForm}
        editing={editingBooking}
        equipment={equipment}
      />

      <DeleteDialog
        booking={deletingBooking}
        equipment={equipment}
        onClose={() => setDeletingBooking(null)}
      />
    </div>
  );
}
