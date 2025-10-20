
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://localhost:8180",     // Keycloak base URL
    realm: "keepdishesgoing",                    // You will set this in Keycloak
    clientId: "frontend-client",                  // Client configured in Keycloak
});

export default keycloak;





