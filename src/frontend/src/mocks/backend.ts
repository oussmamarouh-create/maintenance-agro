import type { backendInterface, Equipment, EquipmentStatus, Booking, BookingStatus, MaintenanceTask, MaintenanceStatus, MaintenanceFrequency, Notification, NotificationType, DashboardStats, RecentActivity, ActivityKind, Worker, WorkerStatus } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const now = BigInt(Date.now()) * BigInt(1_000_000);
const day = BigInt(86400) * BigInt(1_000_000_000);

const equipment: Equipment[] = [
  {
    id: BigInt(1),
    name: "Excavatrice Caterpillar 320",
    description: "Excavatrice hydraulique lourde pour travaux de terrassement",
    category: "Terrassement",
    status: "available" as EquipmentStatus,
    imageUrl: "https://placehold.co/400x300?text=Excavatrice",
    createdAt: now - day * BigInt(30),
  },
  {
    id: BigInt(2),
    name: "Grue à tour Liebherr 150EC",
    description: "Grue à tour pour construction de bâtiments",
    category: "Levage",
    status: "inUse" as EquipmentStatus,
    imageUrl: "https://placehold.co/400x300?text=Grue",
    createdAt: now - day * BigInt(60),
  },
  {
    id: BigInt(3),
    name: "Compacteur Dynapac CA250",
    description: "Compacteur pour routes et parkings",
    category: "Compactage",
    status: "maintenance" as EquipmentStatus,
    imageUrl: "https://placehold.co/400x300?text=Compacteur",
    createdAt: now - day * BigInt(15),
  },
  {
    id: BigInt(4),
    name: "Chargeuse JCB 456",
    description: "Chargeuse sur pneus polyvalente",
    category: "Manutention",
    status: "available" as EquipmentStatus,
    imageUrl: "https://placehold.co/400x300?text=Chargeuse",
    createdAt: now - day * BigInt(10),
  },
];

const bookings: Booking[] = [
  {
    id: BigInt(1),
    equipmentId: BigInt(1),
    status: "confirmed" as BookingStatus,
    startDate: now - day * BigInt(2),
    endDate: now + day * BigInt(5),
    notes: "Chantier de construction route nationale",
    createdAt: now - day * BigInt(7),
    workerName: "Ahmed Benali",
  },
  {
    id: BigInt(2),
    equipmentId: BigInt(2),
    status: "pending" as BookingStatus,
    startDate: now + day * BigInt(1),
    endDate: now + day * BigInt(10),
    notes: "Projet résidentiel quartier nord",
    createdAt: now - day * BigInt(3),
    workerName: "Karim Ouali",
  },
  {
    id: BigInt(3),
    equipmentId: BigInt(4),
    status: "completed" as BookingStatus,
    startDate: now - day * BigInt(10),
    endDate: now - day * BigInt(3),
    notes: "Réaménagement parking centre-ville",
    createdAt: now - day * BigInt(15),
    workerName: "Nadia Cherif",
  },
];

const maintenanceTasks: MaintenanceTask[] = [
  {
    id: BigInt(1),
    equipmentId: BigInt(3),
    taskDescription: "Révision complète moteur et hydraulique",
    status: "pending" as MaintenanceStatus,
    frequency: "monthly" as MaintenanceFrequency,
    dueDate: now + day * BigInt(3),
    createdAt: now - day * BigInt(5),
    lastCompletedDate: now - day * BigInt(30),
  },
  {
    id: BigInt(2),
    equipmentId: BigInt(1),
    taskDescription: "Changement filtres à huile et graissage",
    status: "pending" as MaintenanceStatus,
    frequency: "weekly" as MaintenanceFrequency,
    dueDate: now + day * BigInt(1),
    createdAt: now - day * BigInt(7),
  },
  {
    id: BigInt(3),
    equipmentId: BigInt(2),
    taskDescription: "Inspection câbles et poulies",
    status: "completed" as MaintenanceStatus,
    frequency: "quarterly" as MaintenanceFrequency,
    dueDate: now - day * BigInt(5),
    createdAt: now - day * BigInt(90),
    lastCompletedDate: now - day * BigInt(2),
  },
];

const notifications: Notification[] = [
  {
    id: BigInt(1),
    notifType: "maintenanceReminder" as NotificationType,
    title: "Rappel maintenance",
    message: "Maintenance programmée pour le Compacteur Dynapac CA250 dans 3 jours",
    isRead: false,
    timestamp: now - day * BigInt(1),
  },
  {
    id: BigInt(2),
    notifType: "bookingApproaching" as NotificationType,
    title: "Réservation à venir",
    message: "Réservation de la Grue Liebherr commence demain",
    isRead: false,
    timestamp: now - day * BigInt(0),
  },
  {
    id: BigInt(3),
    notifType: "systemAlert" as NotificationType,
    title: "Alerte système",
    message: "Mise à jour du système effectuée avec succès",
    isRead: true,
    timestamp: now - day * BigInt(2),
  },
];

const recentActivity: RecentActivity[] = [
  {
    id: BigInt(1),
    kind: "booking" as ActivityKind,
    description: "Nouvelle réservation créée pour l'Excavatrice Caterpillar 320",
    timestamp: now - day * BigInt(1),
  },
  {
    id: BigInt(2),
    kind: "equipment" as ActivityKind,
    description: "Compacteur Dynapac CA250 mis en maintenance",
    timestamp: now - day * BigInt(2),
  },
  {
    id: BigInt(3),
    kind: "booking" as ActivityKind,
    description: "Réservation de la Chargeuse JCB 456 terminée",
    timestamp: now - day * BigInt(3),
  },
];

export const mockBackend: backendInterface = {
  clearAllNotifications: async () => undefined,

  createBooking: async (req) => ({
    id: BigInt(Date.now()),
    ...req,
    workerName: "",
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  createEquipment: async (req) => ({
    id: BigInt(Date.now()),
    ...req,
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  createMaintenanceTask: async (req) => ({
    id: BigInt(Date.now()),
    ...req,
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  createNotification: async (req) => ({
    id: BigInt(Date.now()),
    ...req,
    isRead: false,
    timestamp: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  deleteBooking: async () => true,
  deleteEquipment: async () => true,
  deleteMaintenanceTask: async () => true,

  getBooking: async (id) => bookings.find((b) => b.id === id) ?? null,

  getDashboardStats: async (): Promise<DashboardStats> => ({
    totalEquipment: BigInt(equipment.length),
    activeBookings: BigInt(bookings.filter((b) => b.status === "confirmed").length),
    pendingMaintenance: BigInt(maintenanceTasks.filter((m) => m.status === "pending").length),
  }),

  getEquipment: async (id) => equipment.find((e) => e.id === id) ?? null,
  getMaintenanceTask: async (id) => maintenanceTasks.find((m) => m.id === id) ?? null,

  getRecentActivity: async () => recentActivity,

  listBookings: async () => bookings,
  listEquipment: async () => equipment,
  listMaintenanceTasks: async () => maintenanceTasks,
  listNotifications: async () => notifications,

  markNotificationRead: async () => true,

  updateBooking: async (req) => bookings.find((b) => b.id === req.id) ?? null,
  updateEquipment: async (req) => equipment.find((e) => e.id === req.id) ?? null,
  updateMaintenanceTask: async (req) => maintenanceTasks.find((m) => m.id === req.id) ?? null,

  // Admin methods
  addAdmin: async (_principal: Principal) => undefined,
  adminForceCheckout: async (equipmentId) => equipment.find((e) => e.id === equipmentId) ?? null,
  adminForceReturn: async (equipmentId) => equipment.find((e) => e.id === equipmentId) ?? null,
  adminUpdateBookingStatus: async (id) => bookings.find((b) => b.id === id) ?? null,
  approveWorker: async () => null,
  rejectWorker: async () => null,
  listPendingWorkers: async (): Promise<Worker[]> => [],
  listAllWorkers: async (): Promise<Worker[]> => [],
  listAllRequests: async () => bookings,
  getMyWorkerProfile: async () => null,
  isAdmin: async () => true,
  isApprovedWorker: async () => false,
  registerWorker: async (req) => ({
    id: { toString: () => "mock", toText: () => "mock", _arr: new Uint8Array() } as unknown as Principal,
    name: req.name,
    status: "pending" as WorkerStatus,
    registeredAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
  adminUpdateWorkerProfile: async () => null,
  updateMyWorkerProfile: async () => null,

  // Social: Posts
  createPost: async () => null,
  listFeedPosts: async () => [],
  getPost: async () => null,
  deletePost: async () => true,
  likePost: async () => true,
  hasLikedPost: async () => false,
  getPostLikesCount: async () => 0n,

  // Social: Comments
  createComment: async () => null,
  listComments: async () => [],
  deleteComment: async () => true,

  // Social: Follows
  followWorker: async () => true,
  unfollowWorker: async () => true,
  isFollowing: async () => false,
  getFollowersCount: async () => 0n,
  getFollowingCount: async () => 0n,
  listFollowers: async () => [],
  listFollowing: async () => [],

  // Social: Messages
  sendMessage: async () => null,
  listConversations: async () => [],
  listMessages: async () => [],
  markMessagesRead: async () => true,

  // Machines
  createMachine: async (req) => ({
    id: BigInt(Date.now()),
    ...req,
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
    updatedAt: BigInt(Date.now()) * BigInt(1_000_000),
    documents: [],
  }),
  listMachines: async () => [],
  getMachine: async () => null,
  updateMachine: async () => null,
  deleteMachine: async () => true,
  addMachineDocument: async () => ({ __kind__: "err" as const, err: "mock" }),
  deleteMachineDocument: async () => true,
  listMachineDocuments: async () => [],
};
