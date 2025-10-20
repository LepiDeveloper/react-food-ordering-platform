import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ReactKeycloakProvider } from "@react-keycloak/web";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import keycloak from "./context/keycloak";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <ReactKeycloakProvider authClient={keycloak}>
            <QueryClientProvider client={queryClient}>
                <App />
            </QueryClientProvider>
        </ReactKeycloakProvider>
    </React.StrictMode>
);
