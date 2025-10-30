import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    getBasket,
    addItemToBasket,
    updateBasketItem,
    removeItemFromBasket,
    clearBasket,
    validateBasket,
    checkoutBasket
} from "../services/basketService";
import type {
    AddItemToBasketRequest,
    UpdateBasketItemRequest,
    CheckoutRequest
} from "../model/basket";

// Get customer ID from localStorage or generate one for guest users
export function useCustomerId(): string {
    const stored = localStorage.getItem("customerId");
    if (stored) return stored;

    const newId = crypto.randomUUID();
    localStorage.setItem("customerId", newId);
    return newId;
}

export function useBasket() {
    const customerId = useCustomerId();

    return useQuery({
        queryKey: ["basket", customerId],
        queryFn: () => getBasket(customerId),
        refetchInterval: 10000, // Poll every 10 seconds to check dish availability (Use Case #21)
        staleTime: 5000,
    });
}

export function useAddItemToBasket() {
    const customerId = useCustomerId();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: AddItemToBasketRequest) =>
            addItemToBasket(customerId, data),
        onSuccess: (updatedBasket) => {
            queryClient.setQueryData(["basket", customerId], updatedBasket);
        },
    });
}

export function useUpdateBasketItem() {
    const customerId = useCustomerId();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ dishId, data }: { dishId: string; data: UpdateBasketItemRequest }) =>
            updateBasketItem(customerId, dishId, data),
        onSuccess: (updatedBasket) => {
            queryClient.setQueryData(["basket", customerId], updatedBasket);
        },
    });
}

export function useRemoveItemFromBasket() {
    const customerId = useCustomerId();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dishId: string) => removeItemFromBasket(customerId, dishId),
        onSuccess: (updatedBasket) => {
            queryClient.setQueryData(["basket", customerId], updatedBasket);
        },
    });
}

export function useClearBasket() {
    const customerId = useCustomerId();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => clearBasket(customerId),
        onSuccess: () => {
            queryClient.setQueryData(["basket", customerId], null);
        },
    });
}

export function useValidateBasket() {
    const customerId = useCustomerId();

    return useQuery({
        queryKey: ["basket-validation", customerId],
        queryFn: () => validateBasket(customerId),
        enabled: false, // Only run when explicitly called
    });
}

export function useCheckoutBasket() {
    const customerId = useCustomerId();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (checkoutData: CheckoutRequest) =>
            checkoutBasket(customerId, checkoutData),
        onSuccess: () => {
            // Clear basket after successful checkout
            queryClient.setQueryData(["basket", customerId], null);
            queryClient.invalidateQueries({ queryKey: ["orders"] });
        },
    });
}