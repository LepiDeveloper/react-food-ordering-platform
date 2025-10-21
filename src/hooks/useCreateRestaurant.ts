import { useMutation } from "@tanstack/react-query";
import { createRestaurant } from "../services/restaurantService";
import type { CreateRestaurantRequest } from "../model/restaurant";
import { useKeycloak } from "@react-keycloak/web";

export function useCreateRestaurant() {
    const { keycloak } = useKeycloak();

    return useMutation({
        mutationFn: (data: CreateRestaurantRequest) => {
            if (!keycloak.token) {
                throw new Error("Keycloak token not available yet");
            }
            return createRestaurant(data, keycloak.token);
        },
    });
}
