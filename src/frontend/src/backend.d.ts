import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface CreateMaintenanceTaskRequest {
    status: MaintenanceStatus;
    lastCompletedDate?: Timestamp;
    taskDescription: string;
    dueDate: Timestamp;
    frequency: MaintenanceFrequency;
    equipmentId: EntityId;
}
export interface RecentActivity {
    id: EntityId;
    kind: ActivityKind;
    description: string;
    timestamp: Timestamp;
}
export type EntityId = bigint;
export interface Equipment {
    id: EntityId;
    status: EquipmentStatus;
    name: string;
    createdAt: Timestamp;
    description: string;
    imageUrl: string;
    category: string;
}
export type UpdateWorkerProfileResult = {
    __kind__: "ok";
    ok: Worker;
} | {
    __kind__: "err";
    err: string;
};
export interface UpdateMaintenanceTaskRequest {
    id: EntityId;
    status: MaintenanceStatus;
    lastCompletedDate?: Timestamp;
    taskDescription: string;
    dueDate: Timestamp;
    frequency: MaintenanceFrequency;
    equipmentId: EntityId;
}
export interface CreateMachineRequest {
    status: MachineStatus;
    name: string;
    description: string;
    category: string;
}
export interface SendMessageRequest {
    content: string;
    recipientId: EntityId;
}
export interface Post {
    id: EntityId;
    content: string;
    authorId: EntityId;
    createdAt: Timestamp;
    authorName: string;
    authorPhotoUrl?: string;
    imageUrl?: string;
    commentsCount: bigint;
    likesCount: bigint;
}
export interface UpdateBookingRequest {
    id: EntityId;
    status: BookingStatus;
    endDate: Timestamp;
    notes: string;
    equipmentId: EntityId;
    startDate: Timestamp;
}
export interface CreatePostRequest {
    content: string;
    imageUrl?: string;
}
export interface UpdateWorkerProfileRequest {
    bio?: string;
    name?: string;
    photoUrl?: string;
    jobTitle?: string;
    phone?: string;
    department?: string;
}
export interface CreateCommentRequest {
    content: string;
    postId: EntityId;
}
export interface Booking {
    id: EntityId;
    status: BookingStatus;
    workerId?: Principal;
    endDate: Timestamp;
    createdAt: Timestamp;
    notes: string;
    equipmentId: EntityId;
    workerName: string;
    startDate: Timestamp;
}
export interface Worker {
    id: Principal;
    bio?: string;
    status: WorkerStatus;
    name: string;
    photoUrl?: string;
    reviewedAt?: Timestamp;
    jobTitle?: string;
    phone?: string;
    department?: string;
    registeredAt: Timestamp;
}
export interface CreateBookingRequest {
    status: BookingStatus;
    endDate: Timestamp;
    notes: string;
    equipmentId: EntityId;
    startDate: Timestamp;
}
export interface Comment {
    id: EntityId;
    content: string;
    authorId: EntityId;
    createdAt: Timestamp;
    authorName: string;
    authorPhotoUrl?: string;
    postId: EntityId;
}
export interface Machine {
    id: EntityId;
    status: MachineStatus;
    name: string;
    createdAt: Timestamp;
    description: string;
    updatedAt: Timestamp;
    category: string;
}
export interface CreateEquipmentRequest {
    status: EquipmentStatus;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
}
export interface UpdateEquipmentRequest {
    id: EntityId;
    status: EquipmentStatus;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
}
export interface DashboardStats {
    totalEquipment: bigint;
    activeBookings: bigint;
    pendingMaintenance: bigint;
}
export interface MachineDocument {
    id: EntityId;
    objectKey: string;
    fileName: string;
    fileSize: bigint;
    fileType: DocumentFileType;
    machineId: EntityId;
    uploadedAt: Timestamp;
    uploadedBy: Principal;
}
export interface MaintenanceTask {
    id: EntityId;
    status: MaintenanceStatus;
    lastCompletedDate?: Timestamp;
    createdAt: Timestamp;
    taskDescription: string;
    dueDate: Timestamp;
    frequency: MaintenanceFrequency;
    equipmentId: EntityId;
}
export interface UpdateMachineRequest {
    id: EntityId;
    status: MachineStatus;
    name: string;
    description: string;
    category: string;
}
export interface CreateNotificationRequest {
    title: string;
    notifType: NotificationType;
    message: string;
}
export interface Notification {
    id: EntityId;
    title: string;
    notifType: NotificationType;
    isRead: boolean;
    message: string;
    timestamp: Timestamp;
    recipientId?: EntityId;
}
export interface AddDocumentRequest {
    objectKey: string;
    fileName: string;
    fileSize: bigint;
    fileType: DocumentFileType;
    machineId: EntityId;
}
export interface Message {
    id: EntityId;
    content: string;
    createdAt: Timestamp;
    isRead: boolean;
    recipientId: EntityId;
    senderId: EntityId;
}
export interface RegisterWorkerRequest {
    name: string;
}
export interface Conversation {
    workerId: EntityId;
    lastMessageAt: Timestamp;
    lastMessage?: string;
    unreadCount: bigint;
    workerPhotoUrl?: string;
    workerName: string;
}
export enum ActivityKind {
    equipment = "equipment",
    booking = "booking"
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum DocumentFileType {
    doc = "doc",
    jpg = "jpg",
    pdf = "pdf",
    xls = "xls",
    docx = "docx",
    jpeg = "jpeg",
    xlsx = "xlsx"
}
export enum EquipmentStatus {
    available = "available",
    maintenance = "maintenance",
    inUse = "inUse",
    checkedOut = "checkedOut"
}
export enum MachineStatus {
    active = "active",
    inactif = "inactif",
    en_panne = "en_panne",
    en_maintenance = "en_maintenance"
}
export enum MaintenanceFrequency {
    oneTime = "oneTime",
    quarterly = "quarterly",
    monthly = "monthly",
    yearly = "yearly",
    weekly = "weekly"
}
export enum MaintenanceStatus {
    pending = "pending",
    completed = "completed"
}
export enum NotificationType {
    systemAlert = "systemAlert",
    socialLike = "socialLike",
    bookingApproaching = "bookingApproaching",
    maintenanceReminder = "maintenanceReminder",
    socialFollow = "socialFollow",
    newMessage = "newMessage",
    socialComment = "socialComment"
}
export enum WorkerStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export interface backendInterface {
    addAdmin(principal: Principal): Promise<void>;
    addMachineDocument(req: AddDocumentRequest): Promise<{
        __kind__: "ok";
        ok: MachineDocument;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminForceCheckout(equipmentId: EntityId, workerId: Principal): Promise<Equipment | null>;
    adminForceReturn(equipmentId: EntityId): Promise<Equipment | null>;
    adminUpdateBookingStatus(id: EntityId, workerId: Principal, status: BookingStatus): Promise<Booking | null>;
    adminUpdateWorkerProfile(workerId: Principal, req: UpdateWorkerProfileRequest): Promise<UpdateWorkerProfileResult>;
    approveWorker(workerId: Principal): Promise<Worker | null>;
    clearAllNotifications(): Promise<void>;
    createBooking(req: CreateBookingRequest): Promise<Booking>;
    createComment(req: CreateCommentRequest): Promise<Comment | null>;
    createEquipment(req: CreateEquipmentRequest): Promise<Equipment>;
    createMachine(req: CreateMachineRequest): Promise<Machine>;
    createMaintenanceTask(req: CreateMaintenanceTaskRequest): Promise<MaintenanceTask>;
    createNotification(req: CreateNotificationRequest): Promise<Notification>;
    createPost(req: CreatePostRequest): Promise<Post | null>;
    deleteBooking(id: EntityId): Promise<boolean>;
    deleteComment(id: EntityId): Promise<boolean>;
    deleteEquipment(id: EntityId): Promise<boolean>;
    deleteMachine(machineId: EntityId): Promise<boolean>;
    deleteMachineDocument(documentId: EntityId): Promise<boolean>;
    deleteMaintenanceTask(id: EntityId): Promise<boolean>;
    deletePost(id: EntityId): Promise<boolean>;
    followWorker(targetId: EntityId): Promise<boolean>;
    getBooking(id: EntityId): Promise<Booking | null>;
    getDashboardStats(): Promise<DashboardStats>;
    getEquipment(id: EntityId): Promise<Equipment | null>;
    getFollowersCount(workerId: EntityId): Promise<bigint>;
    getFollowingCount(workerId: EntityId): Promise<bigint>;
    getMachine(machineId: EntityId): Promise<Machine | null>;
    getMaintenanceTask(id: EntityId): Promise<MaintenanceTask | null>;
    getMyWorkerProfile(): Promise<Worker | null>;
    getPost(id: EntityId): Promise<Post | null>;
    getPostLikesCount(postId: EntityId): Promise<bigint>;
    getRecentActivity(): Promise<Array<RecentActivity>>;
    hasLikedPost(postId: EntityId): Promise<boolean>;
    isAdmin(): Promise<boolean>;
    isApprovedWorker(): Promise<boolean>;
    isFollowing(targetId: EntityId): Promise<boolean>;
    likePost(postId: EntityId): Promise<boolean>;
    listAllRequests(): Promise<Array<Booking>>;
    listAllWorkers(): Promise<Array<Worker>>;
    listBookings(): Promise<Array<Booking>>;
    listComments(postId: EntityId): Promise<Array<Comment>>;
    listConversations(): Promise<Array<Conversation>>;
    listEquipment(): Promise<Array<Equipment>>;
    listFeedPosts(): Promise<Array<Post>>;
    listFollowers(workerId: EntityId): Promise<Array<EntityId>>;
    listFollowing(workerId: EntityId): Promise<Array<EntityId>>;
    listMachineDocuments(machineId: EntityId): Promise<Array<MachineDocument>>;
    listMachines(): Promise<Array<Machine>>;
    listMaintenanceTasks(): Promise<Array<MaintenanceTask>>;
    listMessages(otherWorkerId: EntityId): Promise<Array<Message>>;
    listNotifications(): Promise<Array<Notification>>;
    listPendingWorkers(): Promise<Array<Worker>>;
    markMessagesRead(otherWorkerId: EntityId): Promise<boolean>;
    markNotificationRead(id: EntityId, isRead: boolean): Promise<boolean>;
    registerWorker(req: RegisterWorkerRequest): Promise<Worker>;
    rejectWorker(workerId: Principal): Promise<Worker | null>;
    sendMessage(req: SendMessageRequest): Promise<Message | null>;
    unfollowWorker(targetId: EntityId): Promise<boolean>;
    updateBooking(req: UpdateBookingRequest): Promise<Booking | null>;
    updateEquipment(req: UpdateEquipmentRequest): Promise<Equipment | null>;
    updateMachine(req: UpdateMachineRequest): Promise<Machine | null>;
    updateMaintenanceTask(req: UpdateMaintenanceTaskRequest): Promise<MaintenanceTask | null>;
    updateMyWorkerProfile(req: UpdateWorkerProfileRequest): Promise<UpdateWorkerProfileResult>;
}
