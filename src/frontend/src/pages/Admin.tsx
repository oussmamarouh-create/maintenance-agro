import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminForceCheckout,
  useAdminForceReturn,
  useAdminUpdateBookingStatus,
  useAdminUpdateWorkerProfile,
  useApproveWorker,
  useIsAdmin,
  useListAllRequests,
  useListAllWorkers,
  useListEquipment,
  useListPendingWorkers,
  useRejectWorker,
} from "@/hooks/useApi";
import {
  type Booking,
  BookingStatus,
  type Equipment,
  EquipmentStatus,
  type UpdateWorkerProfileRequest,
  type Worker,
} from "@/types";
import type { Principal } from "@icp-sdk/core/principal";
import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle,
  Eye,
  LogOut,
  Pencil,
  RefreshCw,
  Shield,
  UserCheck,
  UserX,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ---- Image compression helper (max 800px, JPEG q=0.75) ----
async function adminImageFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 800;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) {
          height = Math.round((height * MAX) / width);
          width = MAX;
        } else {
          width = Math.round((width * MAX) / height);
          height = MAX;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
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

// ---- Status badge helpers ----
function WorkerStatusBadge({ status }: { status: Worker["status"] }) {
  const map: Record<string, { label: string; className: string }> = {
    pending: {
      label: "En attente",
      className: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    },
    approved: {
      label: "Approuvé",
      className: "bg-green-500/20 text-green-300 border-green-500/30",
    },
    rejected: {
      label: "Rejeté",
      className: "bg-red-500/20 text-red-300 border-red-500/30",
    },
  };
  const s = map[status] ?? map.pending;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${s.className}`}
    >
      {s.label}
    </span>
  );
}

function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const map: Record<BookingStatus, { label: string; className: string }> = {
    [BookingStatus.pending]: {
      label: "En attente",
      className: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    },
    [BookingStatus.confirmed]: {
      label: "Confirmé",
      className: "bg-green-500/20 text-green-300 border-green-500/30",
    },
    [BookingStatus.completed]: {
      label: "Terminé",
      className: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    },
    [BookingStatus.cancelled]: {
      label: "Annulé",
      className: "bg-red-500/20 text-red-300 border-red-500/30",
    },
  };
  const s = map[status] ?? map[BookingStatus.pending];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${s.className}`}
    >
      {s.label}
    </span>
  );
}

function EquipmentStatusBadge({ status }: { status: EquipmentStatus }) {
  const map: Record<EquipmentStatus, { label: string; className: string }> = {
    [EquipmentStatus.available]: {
      label: "Disponible",
      className: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    },
    [EquipmentStatus.inUse]: {
      label: "En cours",
      className: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    },
    [EquipmentStatus.checkedOut]: {
      label: "Sorti",
      className: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    },
    [EquipmentStatus.maintenance]: {
      label: "En maintenance",
      className: "bg-muted-foreground/20 text-muted-foreground border-border",
    },
  };
  const s = map[status] ?? map[EquipmentStatus.available];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${s.className}`}
    >
      {s.label}
    </span>
  );
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function workerInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ---- Worker Profile Modal ----
interface WorkerProfileModalProps {
  worker: Worker | null;
  onClose: () => void;
}

function WorkerProfileModal({ worker, onClose }: WorkerProfileModalProps) {
  const updateWorker = useAdminUpdateWorkerProfile();
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<UpdateWorkerProfileRequest>({});

  useEffect(() => {
    if (worker) {
      setForm({
        name: worker.name,
        phone: worker.phone,
        jobTitle: worker.jobTitle,
        department: worker.department,
        bio: worker.bio,
        photoUrl: worker.photoUrl,
      });
      setEditMode(false);
    }
  }, [worker]);

  function set<K extends keyof UpdateWorkerProfileRequest>(
    key: K,
    val: UpdateWorkerProfileRequest[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  async function handleSave() {
    if (!worker) return;
    try {
      await updateWorker.mutateAsync({ workerId: worker.id, req: form });
      toast.success("Profil mis à jour");
      setEditMode(false);
    } catch {
      toast.error("Erreur lors de la mise à jour");
    }
  }

  return (
    <Dialog
      open={!!worker}
      onOpenChange={(v) => {
        if (!v) {
          onClose();
          setEditMode(false);
        }
      }}
    >
      <DialogContent
        className="bg-card border-border max-w-md"
        data-ocid="worker-profile-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            {editMode ? "Modifier le profil" : "Profil de l'employé"}
          </DialogTitle>
        </DialogHeader>

        {worker && !editMode && (
          <div className="space-y-4 py-1">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16 shrink-0">
                {worker.photoUrl && (
                  <AvatarImage src={worker.photoUrl} alt={worker.name} />
                )}
                <AvatarFallback className="bg-primary/20 text-primary font-display font-bold text-lg">
                  {workerInitials(worker.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="font-display font-bold text-lg text-foreground truncate">
                  {worker.name}
                </p>
                {worker.jobTitle && (
                  <p className="text-sm text-muted-foreground truncate">
                    {worker.jobTitle}
                  </p>
                )}
                <div className="mt-1">
                  <WorkerStatusBadge status={worker.status} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {worker.department && (
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    Département
                  </p>
                  <p className="text-foreground font-medium">
                    {worker.department}
                  </p>
                </div>
              )}
              {worker.phone && (
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    Téléphone
                  </p>
                  <p className="text-foreground font-medium">{worker.phone}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">
                  Inscrit le
                </p>
                <p className="text-foreground font-medium">
                  {formatDate(worker.registeredAt)}
                </p>
              </div>
              {worker.reviewedAt && (
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    Examiné le
                  </p>
                  <p className="text-foreground font-medium">
                    {formatDate(worker.reviewedAt)}
                  </p>
                </div>
              )}
            </div>

            {worker.bio && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Bio</p>
                <p className="text-sm text-foreground/90 leading-relaxed bg-background rounded-md p-3 border border-border">
                  {worker.bio}
                </p>
              </div>
            )}

            <DialogFooter>
              <Button variant="ghost" onClick={onClose}>
                Fermer
              </Button>
              <Button
                onClick={() => setEditMode(true)}
                data-ocid="worker-edit-btn"
              >
                <Pencil className="w-3.5 h-3.5 mr-1.5" />
                Modifier
              </Button>
            </DialogFooter>
          </div>
        )}

        {worker && editMode && (
          <div className="space-y-3 py-1">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5 col-span-2">
                <Label className="text-xs text-foreground/80 font-medium">
                  Nom complet
                </Label>
                <Input
                  value={form.name ?? ""}
                  onChange={(e) => set("name", e.target.value)}
                  className="bg-background border-input text-foreground"
                  data-ocid="worker-edit-name"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-foreground/80 font-medium">
                  Téléphone
                </Label>
                <Input
                  value={form.phone ?? ""}
                  onChange={(e) => set("phone", e.target.value || undefined)}
                  placeholder="+33 6 00 00 00 00"
                  className="bg-background border-input text-foreground"
                  data-ocid="worker-edit-phone"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-foreground/80 font-medium">
                  Poste
                </Label>
                <Input
                  value={form.jobTitle ?? ""}
                  onChange={(e) => set("jobTitle", e.target.value || undefined)}
                  placeholder="Ex. Technicien"
                  className="bg-background border-input text-foreground"
                  data-ocid="worker-edit-jobtitle"
                />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label className="text-xs text-foreground/80 font-medium">
                  Département
                </Label>
                <Input
                  value={form.department ?? ""}
                  onChange={(e) =>
                    set("department", e.target.value || undefined)
                  }
                  placeholder="Ex. Maintenance"
                  className="bg-background border-input text-foreground"
                  data-ocid="worker-edit-department"
                />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label className="text-xs text-foreground/80 font-medium">
                  Photo
                </Label>
                <div className="flex items-center gap-3">
                  {form.photoUrl && (
                    <Avatar className="w-12 h-12 shrink-0">
                      <AvatarImage src={form.photoUrl} />
                      <AvatarFallback>
                        {form.name?.charAt(0) ?? "?"}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <Input
                    type="file"
                    accept="image/*"
                    className="bg-background border-input text-foreground cursor-pointer"
                    data-ocid="worker-edit-photo"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const dataUrl = await adminImageFileToDataUrl(file);
                        set("photoUrl", dataUrl);
                      } catch {
                        toast.error("Impossible de traiter l'image");
                      }
                    }}
                  />
                </div>
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label className="text-xs text-foreground/80 font-medium">
                  Bio
                </Label>
                <Textarea
                  value={form.bio ?? ""}
                  onChange={(e) => set("bio", e.target.value || undefined)}
                  rows={3}
                  className="bg-background border-input text-foreground resize-none"
                  data-ocid="worker-edit-bio"
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="ghost"
                onClick={() => setEditMode(false)}
                disabled={updateWorker.isPending}
              >
                Annuler
              </Button>
              <Button
                onClick={handleSave}
                disabled={updateWorker.isPending}
                data-ocid="worker-save-btn"
              >
                {updateWorker.isPending ? "Enregistrement…" : "Enregistrer"}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ---- Section 1: Pending Workers ----
function PendingWorkers({
  onViewProfile,
}: { onViewProfile: (w: Worker) => void }) {
  const { data: workers, isLoading, refetch } = useListPendingWorkers();
  const approve = useApproveWorker();
  const reject = useRejectWorker();

  async function handleApprove(id: Principal) {
    try {
      await approve.mutateAsync(id);
      toast.success("Employé approuvé");
      refetch();
    } catch {
      toast.error("Erreur lors de l'approbation");
    }
  }

  async function handleReject(id: Principal) {
    try {
      await reject.mutateAsync(id);
      toast.success("Employé rejeté");
      refetch();
    } catch {
      toast.error("Erreur lors du rejet");
    }
  }

  return (
    <Card className="bg-card border-border" data-ocid="admin-pending-workers">
      <CardHeader className="flex flex-row items-center justify-between pb-3 gap-2">
        <div className="flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-primary" />
          <CardTitle className="text-base font-semibold text-foreground">
            Employés en attente
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          {workers && workers.length > 0 && (
            <Badge
              variant="secondary"
              className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-xs"
            >
              {workers.length}
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => refetch()}
            aria-label="Actualiser"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : !workers || workers.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 text-center gap-2"
            data-ocid="pending-workers-empty"
          >
            <CheckCircle className="w-10 h-10 text-green-400/50" />
            <p className="text-sm text-muted-foreground">
              Aucun employé en attente d'approbation
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {workers.map((worker) => (
              <div
                key={worker.id.toString()}
                data-ocid="pending-worker-row"
                className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border hover:border-primary/30 transition-colors"
              >
                <Avatar className="w-9 h-9 shrink-0">
                  {worker.photoUrl && (
                    <AvatarImage src={worker.photoUrl} alt={worker.name} />
                  )}
                  <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                    {workerInitials(worker.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {worker.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Inscrit le {formatDate(worker.registeredAt)}
                  </p>
                </div>
                <WorkerStatusBadge status={worker.status} />
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => onViewProfile(worker)}
                    data-ocid="view-worker-profile-btn"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1" />
                    Voir profil
                  </Button>
                  <Button
                    size="sm"
                    className="h-8 px-3 bg-green-600 hover:bg-green-500 text-white text-xs"
                    onClick={() => handleApprove(worker.id)}
                    disabled={approve.isPending}
                    data-ocid="approve-worker-btn"
                  >
                    <UserCheck className="w-3.5 h-3.5 mr-1" />
                    Approuver
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="h-8 px-3 text-xs"
                    onClick={() => handleReject(worker.id)}
                    disabled={reject.isPending}
                    data-ocid="reject-worker-btn"
                  >
                    <UserX className="w-3.5 h-3.5 mr-1" />
                    Rejeter
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Section 2: All Booking Requests ----
const BOOKING_TABS = [
  { value: "all", label: "Tous" },
  { value: BookingStatus.pending, label: "En attente" },
  { value: BookingStatus.confirmed, label: "Confirmés" },
  { value: BookingStatus.completed, label: "Terminés" },
  { value: BookingStatus.cancelled, label: "Annulés" },
] as const;

function BookingRequests() {
  const { data: requests, isLoading, refetch } = useListAllRequests();
  const { data: allWorkers } = useListAllWorkers();
  const updateStatus = useAdminUpdateBookingStatus();
  const [tab, setTab] = useState<string>("all");

  const filtered: Booking[] = (requests ?? []).filter((b) =>
    tab === "all" ? true : b.status === tab,
  );

  async function handleStatusChange(booking: Booking, status: BookingStatus) {
    const workerId = booking.workerId;
    if (!workerId) {
      const fallback = (allWorkers ?? []).find((w) => w.status === "approved");
      if (!fallback) {
        toast.error("Aucun employé approuvé trouvé");
        return;
      }
      try {
        await updateStatus.mutateAsync({
          id: booking.id,
          workerId: fallback.id,
          status,
        });
        toast.success("Statut mis à jour");
        refetch();
      } catch {
        toast.error("Erreur lors de la mise à jour");
      }
      return;
    }
    try {
      await updateStatus.mutateAsync({ id: booking.id, workerId, status });
      toast.success("Statut mis à jour");
      refetch();
    } catch {
      toast.error("Erreur lors de la mise à jour");
    }
  }

  return (
    <Card className="bg-card border-border" data-ocid="admin-booking-requests">
      <CardHeader className="flex flex-row items-center justify-between pb-3 gap-2">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-primary" />
          <CardTitle className="text-base font-semibold text-foreground">
            Gestion des demandes
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          {requests && (
            <Badge variant="secondary" className="text-xs">
              {requests.length}
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => refetch()}
            aria-label="Actualiser"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={tab} onValueChange={setTab} className="mb-4">
          <TabsList className="bg-background border border-border h-8 p-0.5 gap-0.5">
            {BOOKING_TABS.map((t) => (
              <TabsTrigger
                key={t.value}
                value={t.value}
                data-ocid={`booking-tab-${t.value}`}
                className="text-xs h-7 px-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-10 rounded" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 text-center gap-2"
            data-ocid="booking-requests-empty"
          >
            <CheckCircle className="w-10 h-10 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              Aucune demande dans cette catégorie
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">
                    Équipement
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Employé
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Date début
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Date fin
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Statut actuel
                  </TableHead>
                  <TableHead className="text-muted-foreground text-xs">
                    Changer statut
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((booking) => (
                  <TableRow
                    key={booking.id.toString()}
                    data-ocid="booking-row"
                    className="border-border hover:bg-accent/20 transition-colors"
                  >
                    <TableCell className="text-sm font-medium text-foreground py-2.5">
                      #{booking.equipmentId.toString()}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground py-2.5 max-w-[120px] truncate">
                      {booking.workerName || "—"}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground py-2.5 whitespace-nowrap">
                      {formatDate(booking.startDate)}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground py-2.5 whitespace-nowrap">
                      {formatDate(booking.endDate)}
                    </TableCell>
                    <TableCell className="py-2.5">
                      <BookingStatusBadge status={booking.status} />
                    </TableCell>
                    <TableCell className="py-2">
                      <select
                        className="text-xs bg-background border border-input rounded-md px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                        value={booking.status}
                        onChange={(e) =>
                          handleStatusChange(
                            booking,
                            e.target.value as BookingStatus,
                          )
                        }
                        data-ocid="booking-status-select"
                        aria-label="Changer le statut"
                      >
                        <option value={BookingStatus.pending}>
                          En attente
                        </option>
                        <option value={BookingStatus.confirmed}>
                          Confirmé
                        </option>
                        <option value={BookingStatus.completed}>Terminé</option>
                        <option value={BookingStatus.cancelled}>Annulé</option>
                      </select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Section 3: Equipment Checkout/Return ----
function EquipmentCheckout() {
  const {
    data: equipment,
    isLoading: equipLoading,
    refetch,
  } = useListEquipment();
  const { data: allWorkers, isLoading: workersLoading } = useListAllWorkers();
  const forceCheckout = useAdminForceCheckout();
  const forceReturn = useAdminForceReturn();
  const [selectedWorker, setSelectedWorker] = useState<Record<string, string>>(
    {},
  );

  const approvedWorkers = (allWorkers ?? []).filter(
    (w) => w.status === "approved",
  );
  const isLoading = equipLoading || workersLoading;

  function setWorker(equipId: string, principalStr: string) {
    setSelectedWorker((prev) => ({ ...prev, [equipId]: principalStr }));
  }

  async function handleCheckout(item: Equipment) {
    const principalStr = selectedWorker[item.id.toString()];
    if (!principalStr) {
      toast.error("Veuillez sélectionner un employé");
      return;
    }
    const worker = approvedWorkers.find(
      (w) => w.id.toString() === principalStr,
    );
    if (!worker) {
      toast.error("Employé introuvable");
      return;
    }
    try {
      await forceCheckout.mutateAsync({
        equipmentId: item.id,
        workerId: worker.id,
      });
      toast.success(`${item.name} marqué comme sorti`);
      setSelectedWorker((prev) => ({ ...prev, [item.id.toString()]: "" }));
      refetch();
    } catch {
      toast.error("Erreur lors de la sortie");
    }
  }

  async function handleReturn(item: Equipment) {
    try {
      await forceReturn.mutateAsync(item.id);
      toast.success(`${item.name} marqué comme retourné`);
      refetch();
    } catch {
      toast.error("Erreur lors du retour");
    }
  }

  return (
    <Card
      className="bg-card border-border"
      data-ocid="admin-equipment-checkout"
    >
      <CardHeader className="flex flex-row items-center justify-between pb-3 gap-2">
        <div className="flex items-center gap-2">
          <LogOut className="w-5 h-5 text-primary" />
          <CardTitle className="text-base font-semibold text-foreground">
            Sorties matériel
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          {equipment && (
            <Badge variant="secondary" className="text-xs">
              {equipment.length}
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => refetch()}
            aria-label="Actualiser"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : !equipment || equipment.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 text-center gap-2"
            data-ocid="equipment-checkout-empty"
          >
            <XCircle className="w-10 h-10 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">
              Aucun équipement disponible
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {equipment.map((item) => {
              const id = item.id.toString();
              const canCheckout = item.status === EquipmentStatus.available;
              const canReturn =
                item.status === EquipmentStatus.checkedOut ||
                item.status === EquipmentStatus.inUse;
              const noApprovedWorkers = approvedWorkers.length === 0;
              return (
                <div
                  key={id}
                  data-ocid="equipment-checkout-row"
                  className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {item.category}
                    </p>
                  </div>
                  <EquipmentStatusBadge status={item.status} />
                  {canCheckout && (
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        className="text-xs bg-background border border-input rounded-md px-2 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed w-40"
                        value={selectedWorker[id] ?? ""}
                        onChange={(e) => setWorker(id, e.target.value)}
                        disabled={noApprovedWorkers}
                        data-ocid="checkout-worker-select"
                        aria-label="Sélectionner un employé"
                      >
                        <option value="">
                          {noApprovedWorkers
                            ? "Aucun employé approuvé"
                            : "Choisir un employé"}
                        </option>
                        {approvedWorkers.map((w) => (
                          <option key={w.id.toString()} value={w.id.toString()}>
                            {w.name}
                          </option>
                        ))}
                      </select>
                      <Button
                        size="sm"
                        className="h-8 px-3 text-xs bg-purple-600 hover:bg-purple-500 text-white"
                        onClick={() => handleCheckout(item)}
                        disabled={
                          forceCheckout.isPending ||
                          noApprovedWorkers ||
                          !selectedWorker[id]
                        }
                        data-ocid="force-checkout-btn"
                      >
                        <LogOut className="w-3.5 h-3.5 mr-1" />
                        Forcer sortie
                      </Button>
                    </div>
                  )}
                  {canReturn && (
                    <Button
                      size="sm"
                      className="h-8 px-3 text-xs bg-green-600 hover:bg-green-500 text-white shrink-0"
                      onClick={() => handleReturn(item)}
                      disabled={forceReturn.isPending}
                      data-ocid="force-return-btn"
                    >
                      <CheckCircle className="w-3.5 h-3.5 mr-1" />
                      Forcer retour
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---- Main Admin Page ----
export default function Admin() {
  const { data: isAdmin, isLoading } = useIsAdmin();
  const navigate = useNavigate();
  const [profileWorker, setProfileWorker] = useState<Worker | null>(null);

  useEffect(() => {
    if (!isLoading && isAdmin === false) {
      navigate({ to: "/" });
    }
  }, [isAdmin, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="space-y-6" data-ocid="admin-page">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            Administration
          </h1>
          <p className="text-sm text-muted-foreground">
            Panneau de contrôle administrateur
          </p>
        </div>
      </div>

      <PendingWorkers onViewProfile={setProfileWorker} />
      <BookingRequests />
      <EquipmentCheckout />

      <WorkerProfileModal
        worker={profileWorker}
        onClose={() => setProfileWorker(null)}
      />
    </div>
  );
}
