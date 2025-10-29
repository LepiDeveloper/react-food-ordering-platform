import { useQuery } from "@tanstack/react-query";
import { getAllRestaurants, getRestaurantById, getDishesByRestaurant } from "../services/customerService";

export function useRestaurants() {
    return useQuery({
        queryKey: ["restaurants"],
        queryFn: getAllRestaurants,
    });
}

export function useRestaurantDetails(restaurantId: string | undefined) {
    return useQuery({
        queryKey: ["restaurant", restaurantId],
        queryFn: () => getRestaurantById(restaurantId!),
        enabled: !!restaurantId,
    });
}

export function useDishes(restaurantId: string | undefined) {
    return useQuery({
        queryKey: ["dishes", restaurantId],
        queryFn: () => getDishesByRestaurant(restaurantId!),
        enabled: !!restaurantId,
    });
}