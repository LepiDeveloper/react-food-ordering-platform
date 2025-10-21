import { useQuery } from "@tanstack/react-query";
import { getRestaurantByOwner } from "../services/restaurantService";
import { v5 as uuidv5 } from "uuid";
import { useKeycloak } from "@react-keycloak/web";

const NAMESPACE = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";

export function useRestaurant() {
    const { keycloak } = useKeycloak();
    const sub = keycloak.tokenParsed?.sub;
    const ownerId = sub ? uuidv5(sub, NAMESPACE) : undefined;

    return useQuery({
        queryKey: ["restaurant", ownerId],
        queryFn: () => {
            if (!keycloak.token) {
                throw new Error("Keycloak token not available yet");
            }
            return getRestaurantByOwner(ownerId!, keycloak.token);
        },
        enabled: !!ownerId,
        retry: false,
    });
}
