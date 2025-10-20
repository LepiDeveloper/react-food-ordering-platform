import { useKeycloak } from "@react-keycloak/web";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import RestaurantCreatePage from "./pages/RestaurantCreatePage";
import OwnerDashboardPage from "./pages/OwnerDashboardPage";
import { useRestaurant } from "./hooks/useRestaurant";

function AuthenticatedApp() {
    const { keycloak } = useKeycloak();
    const navigate = useNavigate();

    // Keycloak userId from token
    const ownerId = keycloak?.tokenParsed?.sub;
    const { data: restaurant, isLoading } = useRestaurant(ownerId);

    useEffect(() => {
        if (!isLoading) {
            if (!restaurant) navigate("/owner/restaurant/create");
            else navigate("/owner/dashboard");
        }
    }, [isLoading, restaurant, navigate]);

    return null; // nothing shown while redirecting
}

function App() {
    const { keycloak, initialized } = useKeycloak();

    if (!initialized) return <div>Loading...</div>;

    return (
        <BrowserRouter>
            {!keycloak.authenticated ? (
                <Routes>
                    <Route path="*" element={<LoginPage />} />
                </Routes>
            ) : (
                <Routes>
                    <Route path="/auth" element={<AuthenticatedApp />} />
                    <Route path="/owner/restaurant/create" element={<RestaurantCreatePage />} />
                    <Route path="/owner/dashboard" element={<OwnerDashboardPage />} />
                    <Route path="*" element={<Navigate to="/auth" replace />} />
                </Routes>
            )}
        </BrowserRouter>
    );
}



export default App;
