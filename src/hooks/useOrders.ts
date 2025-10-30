
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useKeycloak } from "@react-keycloak/web";
import {
    getRestaurantOrders,
    getPendingOrders,
    getOrder,
    acceptOrder,
    rejectOrder,
    markOrderReady,
    markOrderPreparing,
} from "../services/orderService";

export function useRestaurantOrders(restaurantId?: string) {
    const { keycloak } = useKeycloak();

    return useQuery({
        queryKey: ["orders", restaurantId],
        queryFn: () => {
            if (!keycloak.token || !restaurantId) {
                throw new Error("Missing token or restaurant ID");
            }
            return getRestaurantOrders(restaurantId, keycloak.token);
        },
        enabled: !!keycloak.token && !!restaurantId,
        refetchInterval: 5000, // Poll every 5 seconds for real-time updates
    });
}

export function usePendingOrders(restaurantId?: string) {
    const { keycloak } = useKeycloak();

    return useQuery({
        queryKey: ["orders", "pending", restaurantId],
        queryFn: () => {
            if (!keycloak.token || !restaurantId) {
                throw new Error("Missing token or restaurant ID");
            }
            return getPendingOrders(restaurantId, keycloak.token);
        },
        enabled: !!keycloak.token && !!restaurantId,
        refetchInterval: 3000, // Poll every 3 seconds - critical for 5-minute deadline
    });
}

export function useOrder(orderId?: string) {
    const { keycloak } = useKeycloak();

    return useQuery({
        queryKey: ["order", orderId],
        queryFn: () => {
            if (!keycloak.token || !orderId) {
                throw new Error("Missing token or order ID");
            }
            return getOrder(orderId, keycloak.token);
        },
        enabled: !!keycloak.token && !!orderId,
        refetchInterval: 5000,
    });
}

export function useAcceptOrder() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return acceptOrder(orderId, keycloak.token);
        },
        onSuccess: (updatedOrder) => {
            // Invalidate and refetch orders
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.setQueryData(["order", updatedOrder.id], updatedOrder);
        },
    });
}

export function useRejectOrder() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ orderId, reason }: { orderId: string; reason: string }) => {
            if (!keycloak.token) throw new Error("Token not available");
            return rejectOrder(orderId, reason, keycloak.token);
        },
        onSuccess: (updatedOrder) => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.setQueryData(["order", updatedOrder.id], updatedOrder);
        },
    });
}

export function useMarkOrderPreparing() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return markOrderPreparing(orderId, keycloak.token);
        },
        onSuccess: (updatedOrder) => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.setQueryData(["order", updatedOrder.id], updatedOrder);
        },
    });
}

export function useMarkOrderReady() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return markOrderReady(orderId, keycloak.token);
        },
        onSuccess: (updatedOrder) => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.setQueryData(["order", updatedOrder.id], updatedOrder);
        },
    });
}

