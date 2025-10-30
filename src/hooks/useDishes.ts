import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useKeycloak } from "@react-keycloak/web";
import {
    getDishById,
    getDishesByRestaurant,
    createDish,
    editDish,
    publishDish,
    unpublishDish,
    markOutOfStock,
    markInStock,
    applyAllPendingChanges,
    schedulePendingChanges,
} from "../services/dishService";
import type { CreateDishRequest, EditDishRequest, Dish } from "../model/dish";

export function useDishes(restaurantId?: string) {
    const { keycloak } = useKeycloak();
    return useQuery({
        queryKey: ["dishes", restaurantId],
        queryFn: async () => {
            if (!keycloak.token || !restaurantId) throw new Error("Missing token or restaurant ID");
            const dishes = await getDishesByRestaurant(restaurantId, keycloak.token);
            console.log("Fetched dishes from backend:", dishes); // Debug log
            return dishes;
        },
        enabled: !!keycloak.token && !!restaurantId,
    });
}

export function useDish(dishId?: string) {
    const { keycloak } = useKeycloak();
    return useQuery({
        queryKey: ["dish", dishId],
        queryFn: () => {
            if (!keycloak.token || !dishId) throw new Error("Missing token or dish ID");
            return getDishById(dishId, keycloak.token);
        },
        enabled: !!keycloak.token && !!dishId,
    });
}

export function useCreateDish() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateDishRequest) => {
            if (!keycloak.token) throw new Error("Token not available");
            return createDish(data, keycloak.token);
        },
        // Optimistic update
        onMutate: async (newDish) => {
            if (!newDish.restaurantId) return;

            // Cancel any outgoing refetches
            await queryClient.cancelQueries({ queryKey: ["dishes", newDish.restaurantId] });

            // Snapshot previous value
            const previousDishes = queryClient.getQueryData<Dish[]>(["dishes", newDish.restaurantId]);

            // Optimistically update cache
            queryClient.setQueryData<Dish[]>(["dishes", newDish.restaurantId], (old = []) => [
                ...old,
                {
                    id: "temp-id-" + Math.random().toString(36).substr(2, 9), // temporary id
                    restaurantId: newDish.restaurantId,
                    state: "UNPUBLISHED",
                    liveVersion: null,
                    draftVersion: {
                        name: newDish.name,
                        type: newDish.type,
                        foodTags: newDish.foodTags,
                        description: newDish.description,
                        price: newDish.price,
                        currency: "EUR",
                        pictureUrl: newDish.pictureUrl,
                    },
                    hasPendingChanges: true,
                },
            ]);

            return { previousDishes };
        },
        onError: (_err, newDish, context) => {
            if (newDish.restaurantId) {
                // Rollback
                queryClient.setQueryData(["dishes", newDish.restaurantId], context?.previousDishes);
            }
        },
        onSuccess: (createdDish, variables) => {
            // Replace temp dish with real one
            if (!variables.restaurantId) return;

            queryClient.setQueryData<Dish[]>(["dishes", variables.restaurantId], (old = []) =>
                old.map((d) => (d.id.startsWith("temp-id-") ? createdDish : d))
            );
        },
    });
}

export function useEditDish() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ dishId, data }: { dishId: string; data: EditDishRequest }) => {
            if (!keycloak.token) throw new Error("Token not available");
            return editDish(dishId, data, keycloak.token);
        },
        onSuccess: (updatedDish) => {
            // Update the cache manually
            queryClient.setQueryData<Dish[]>(["dishes", updatedDish.restaurantId], (old = []) =>
                old.map((d) => (d.id === updatedDish.id ? updatedDish : d))
            );
            queryClient.setQueryData<Dish>(["dish", updatedDish.id], updatedDish);
        },
    });
}


export function usePublishDish() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dishId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return publishDish(dishId, keycloak.token);
        },
        onSuccess: (updatedDish) => {
            console.log("Publish success, updated dish:", updatedDish); // Debug log

            // Update the cache manually
            queryClient.setQueryData<Dish[]>(["dishes", updatedDish.restaurantId], (old = []) => {
                const updated = old.map((d) => (d.id === updatedDish.id ? updatedDish : d));
                console.log("Updated dishes cache:", updated); // Debug log
                return updated;
            });
            queryClient.setQueryData<Dish>(["dish", updatedDish.id], updatedDish);
        },
    });
}

export function useUnpublishDish() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dishId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return unpublishDish(dishId, keycloak.token);
        },
        onSuccess: (updatedDish) => {
            console.log("Unpublish success, updated dish:", updatedDish); // Debug log

            // Update the cache manually
            queryClient.setQueryData<Dish[]>(["dishes", updatedDish.restaurantId], (old = []) => {
                const updated = old.map((d) => (d.id === updatedDish.id ? updatedDish : d));
                console.log("Updated dishes cache:", updated); // Debug log
                return updated;
            });
            queryClient.setQueryData<Dish>(["dish", updatedDish.id], updatedDish);
        },
    });
}

export function useMarkOutOfStock() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dishId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return markOutOfStock(dishId, keycloak.token);
        },
        onSuccess: (updatedDish) => {
            console.log("Mark out of stock success, updated dish:", updatedDish); // Debug log

            // Update the cache manually
            queryClient.setQueryData<Dish[]>(["dishes", updatedDish.restaurantId], (old = []) => {
                const updated = old.map((d) => (d.id === updatedDish.id ? updatedDish : d));
                console.log("Updated dishes cache:", updated); // Debug log
                return updated;
            });
            queryClient.setQueryData<Dish>(["dish", updatedDish.id], updatedDish);
        },
    });
}

export function useMarkInStock() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dishId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return markInStock(dishId, keycloak.token);
        },
        onSuccess: (updatedDish) => {
            console.log("Mark in stock success, updated dish:", updatedDish); // Debug log

            // Update the cache manually
            queryClient.setQueryData<Dish[]>(["dishes", updatedDish.restaurantId], (old = []) => {
                const updated = old.map((d) => (d.id === updatedDish.id ? updatedDish : d));
                console.log("Updated dishes cache:", updated); // Debug log
                return updated;
            });
            queryClient.setQueryData<Dish>(["dish", updatedDish.id], updatedDish);
        },
    });
}

export function useApplyAllPendingChanges() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (restaurantId: string) => {
            if (!keycloak.token) throw new Error("Token not available");
            return applyAllPendingChanges(restaurantId, keycloak.token);
        },
        onSuccess: (_, restaurantId) => {
            queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] });
        },
    });
}

export function useSchedulePendingChanges() {
    const { keycloak } = useKeycloak();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ restaurantId, scheduledTime }: { restaurantId: string; scheduledTime: string }) => {
            if (!keycloak.token) throw new Error("Token not available");
            return schedulePendingChanges(restaurantId, scheduledTime, keycloak.token);
        },
        onSuccess: (_, { restaurantId }) => {
            queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] });
        },
    });
}