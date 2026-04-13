import { createActor } from "@/backend";
import type {
  Comment,
  Conversation,
  CreateBookingRequest,
  CreateCommentRequest,
  CreateEquipmentRequest,
  CreateMaintenanceTaskRequest,
  CreateNotificationRequest,
  CreatePostRequest,
  EntityId,
  Message,
  Post,
  SendMessageRequest,
  UpdateBookingRequest,
  UpdateEquipmentRequest,
  UpdateMaintenanceTaskRequest,
  UpdateWorkerProfileRequest,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AddDocumentRequest,
  CreateMachineRequest,
  Machine,
  MachineDocument,
  UpdateMachineRequest,
} from "../backend";

function useBackend() {
  return useActor(createActor);
}

// --- Equipment ---
export function useListEquipment() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["equipment"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEquipment();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetEquipment(id: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["equipment", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getEquipment(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateEquipment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateEquipmentRequest) => actor!.createEquipment(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["equipment"] }),
  });
}

export function useUpdateEquipment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: UpdateEquipmentRequest) => actor!.updateEquipment(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["equipment"] }),
  });
}

export function useDeleteEquipment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: EntityId) => actor!.deleteEquipment(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["equipment"] }),
  });
}

// --- Bookings ---
export function useListBookings() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBookings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
  });
}

export function useGetBooking(id: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["bookings", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBooking(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBooking() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateBookingRequest) => actor!.createBooking(req),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["bookings"], refetchType: "all" }),
  });
}

export function useUpdateBooking() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: UpdateBookingRequest) => actor!.updateBooking(req),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["bookings"], refetchType: "all" }),
  });
}

export function useDeleteBooking() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: EntityId) => actor!.deleteBooking(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["bookings"], refetchType: "all" }),
  });
}

// --- Maintenance ---
export function useListMaintenanceTasks() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["maintenance"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMaintenanceTasks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMaintenanceTask(id: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["maintenance", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMaintenanceTask(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMaintenanceTask() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateMaintenanceTaskRequest) =>
      actor!.createMaintenanceTask(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["maintenance"] }),
  });
}

export function useUpdateMaintenanceTask() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: UpdateMaintenanceTaskRequest) =>
      actor!.updateMaintenanceTask(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["maintenance"] }),
  });
}

export function useDeleteMaintenanceTask() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: EntityId) => actor!.deleteMaintenanceTask(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["maintenance"] }),
  });
}

// --- Notifications ---
export function useListNotifications() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotifications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkNotificationRead() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isRead }: { id: EntityId; isRead: boolean }) =>
      actor!.markNotificationRead(id, isRead),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useClearAllNotifications() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => actor!.clearAllNotifications(),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useCreateNotification() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateNotificationRequest) =>
      actor!.createNotification(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

// --- Admin ---
export function useListPendingWorkers() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["workers", "pending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingWorkers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListAllWorkers() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["workers", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllWorkers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApproveWorker() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (workerId: import("@icp-sdk/core/principal").Principal) =>
      actor!.approveWorker(workerId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workers"] });
    },
  });
}

export function useRejectWorker() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (workerId: import("@icp-sdk/core/principal").Principal) =>
      actor!.rejectWorker(workerId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workers"] });
    },
  });
}

export function useAdminUpdateWorkerProfile() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      workerId,
      req,
    }: {
      workerId: import("@icp-sdk/core/principal").Principal;
      req: UpdateWorkerProfileRequest;
    }) => actor!.adminUpdateWorkerProfile(workerId, req),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workers"] });
    },
  });
}

export function useListAllRequests() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["requests", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminUpdateBookingStatus() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      workerId,
      status,
    }: {
      id: import("@/types").EntityId;
      workerId: import("@icp-sdk/core/principal").Principal;
      status: import("@/types").BookingStatus;
    }) => actor!.adminUpdateBookingStatus(id, workerId, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["requests"] });
      qc.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useAdminForceCheckout() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      equipmentId,
      workerId,
    }: {
      equipmentId: import("@/types").EntityId;
      workerId: import("@icp-sdk/core/principal").Principal;
    }) => actor!.adminForceCheckout(equipmentId, workerId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["equipment"] });
    },
  });
}

export function useAdminForceReturn() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (equipmentId: import("@/types").EntityId) =>
      actor!.adminForceReturn(equipmentId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["equipment"] });
    },
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// --- Dashboard ---
export function useDashboardStats() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecentActivity() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["recentActivity"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentActivity();
    },
    enabled: !!actor && !isFetching,
  });
}

// --- Worker self-registration ---
export function useRegisterWorker() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: import("@/types").RegisterWorkerRequest) =>
      actor!.registerWorker(req),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myWorkerProfile"] });
      qc.invalidateQueries({ queryKey: ["isApprovedWorker"] });
    },
  });
}

export function useGetMyWorkerProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myWorkerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyWorkerProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: "always",
  });
}

export function useIsApprovedWorker() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["isApprovedWorker"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isApprovedWorker();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateMyWorkerProfile() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: UpdateWorkerProfileRequest) =>
      actor!.updateMyWorkerProfile(req),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["myWorkerProfile"],
        refetchType: "all",
      });
      qc.invalidateQueries({ queryKey: ["workers"], refetchType: "all" });
    },
  });
}

// --- Social: Posts ---
export function useListFeedPosts() {
  const { actor, isFetching } = useBackend();
  return useQuery<Post[]>({
    queryKey: ["feedPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeedPosts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: "always",
    refetchInterval: 30000,
  });
}

export function useGetPost(id: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<Post | null>({
    queryKey: ["post", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPost(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePost() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreatePostRequest) => actor!.createPost(req),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["feedPosts"], refetchType: "all" }),
  });
}

export function useDeletePost() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: EntityId) => actor!.deletePost(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feedPosts"] }),
  });
}

export function useLikePost() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (postId: EntityId) => actor!.likePost(postId),
    onSuccess: (_data, postId) => {
      qc.invalidateQueries({ queryKey: ["hasLikedPost", postId.toString()] });
      qc.invalidateQueries({ queryKey: ["postLikesCount", postId.toString()] });
      qc.invalidateQueries({ queryKey: ["feedPosts"] });
    },
  });
}

export function useHasLikedPost(postId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<boolean>({
    queryKey: ["hasLikedPost", postId.toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.hasLikedPost(postId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPostLikesCount(postId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<bigint>({
    queryKey: ["postLikesCount", postId.toString()],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getPostLikesCount(postId);
    },
    enabled: !!actor && !isFetching,
  });
}

// --- Social: Comments ---
export function useListComments(postId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<Comment[]>({
    queryKey: ["comments", postId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listComments(postId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateComment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateCommentRequest) => actor!.createComment(req),
    onSuccess: (_data, req) => {
      qc.invalidateQueries({
        queryKey: ["comments", req.postId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["feedPosts"] });
    },
  });
}

export function useDeleteComment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: EntityId) => actor!.deleteComment(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments"] });
      qc.invalidateQueries({ queryKey: ["feedPosts"] });
    },
  });
}

// --- Social: Follows ---
export function useFollowWorker() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (targetId: EntityId) => actor!.followWorker(targetId),
    onSuccess: (_data, targetId) => {
      qc.invalidateQueries({
        queryKey: ["isFollowing", targetId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["followersCount"] });
      qc.invalidateQueries({ queryKey: ["followingCount"] });
    },
  });
}

export function useUnfollowWorker() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (targetId: EntityId) => actor!.unfollowWorker(targetId),
    onSuccess: (_data, targetId) => {
      qc.invalidateQueries({
        queryKey: ["isFollowing", targetId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["followersCount"] });
      qc.invalidateQueries({ queryKey: ["followingCount"] });
    },
  });
}

export function useIsFollowing(targetId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<boolean>({
    queryKey: ["isFollowing", targetId.toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isFollowing(targetId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFollowersCount(workerId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<bigint>({
    queryKey: ["followersCount", workerId.toString()],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getFollowersCount(workerId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFollowingCount(workerId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<bigint>({
    queryKey: ["followingCount", workerId.toString()],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getFollowingCount(workerId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListFollowers(workerId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<EntityId[]>({
    queryKey: ["followers", workerId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFollowers(workerId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListFollowing(workerId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<EntityId[]>({
    queryKey: ["following", workerId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFollowing(workerId);
    },
    enabled: !!actor && !isFetching,
  });
}

// --- Social: Messages ---
export function useSendMessage() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: SendMessageRequest) => actor!.sendMessage(req),
    onSuccess: (_data, req) => {
      qc.invalidateQueries({
        queryKey: ["messages", req.recipientId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

export function useListConversations() {
  const { actor, isFetching } = useBackend();
  return useQuery<Conversation[]>({
    queryKey: ["conversations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listConversations();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useListMessages(otherWorkerId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<Message[]>({
    queryKey: ["messages", otherWorkerId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMessages(otherWorkerId);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

export function useMarkMessagesRead() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (otherWorkerId: EntityId) =>
      actor!.markMessagesRead(otherWorkerId),
    onSuccess: (_data, otherWorkerId) => {
      qc.invalidateQueries({
        queryKey: ["messages", otherWorkerId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

// --- Machines ---
export function useListMachines() {
  const { actor, isFetching } = useBackend();
  return useQuery<Machine[]>({
    queryKey: ["machines"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMachines();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMachine(id: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<Machine | null>({
    queryKey: ["machines", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMachine(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMachine() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateMachineRequest) => actor!.createMachine(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["machines"] }),
  });
}

export function useUpdateMachine() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: UpdateMachineRequest) => actor!.updateMachine(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["machines"] }),
  });
}

export function useDeleteMachine() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: EntityId) => actor!.deleteMachine(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["machines"] }),
  });
}

// --- Machine Documents ---
export function useListMachineDocuments(machineId: EntityId) {
  const { actor, isFetching } = useBackend();
  return useQuery<MachineDocument[]>({
    queryKey: ["machineDocuments", machineId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMachineDocuments(machineId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMachineDocument() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: AddDocumentRequest) => actor!.addMachineDocument(req),
    onSuccess: (_data, req) => {
      qc.invalidateQueries({
        queryKey: ["machineDocuments", req.machineId.toString()],
      });
    },
  });
}

export function useDeleteMachineDocument() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      machineId: _machineId,
      documentId,
    }: {
      machineId: EntityId;
      documentId: EntityId;
    }) => actor!.deleteMachineDocument(documentId),
    onSuccess: (_data, { machineId }) => {
      qc.invalidateQueries({
        queryKey: ["machineDocuments", machineId.toString()],
      });
    },
  });
}
