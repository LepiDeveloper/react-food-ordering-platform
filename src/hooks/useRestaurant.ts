import { useQuery } from "@tanstack/react-query";
import { getRestaurantByOwner } from "../services/restaurantService";
import { v5 as uuidv5 } from "uuid";

const NAMESPACE = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";

export function useRestaurant(sub?: string) {
    const ownerId = sub ? uuidv5(sub, NAMESPACE) : undefined;

    return useQuery({
        queryKey: ["restaurant", ownerId],
        queryFn: () => getRestaurantByOwner(ownerId!),
        enabled: !!ownerId,
        retry: false
    });
}
