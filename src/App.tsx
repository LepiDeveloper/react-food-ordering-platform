import { useKeycloak } from "@react-keycloak/web";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import RestaurantCreatePage from "./pages/RestaurantCreatePage";
import OwnerDashboardPage from "./pages/OwnerDashboardPage";
import { useRestaurant } from "./hooks/useRestaurant";
import CustomerDashboardPage from "./pages/CustomerDashboardPage";
import RestaurantDetailsPage from "./pages/RestaurantDetailsPage";
import DishManagementPage from "./pages/DishManagementPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import BasketPage from "./pages/BasketPage";
import OrderManagementPage from "./pages/OrderManagementPage";

function AuthenticatedApp() {
    const navigate = useNavigate();
    const { data: restaurant, isLoading } = useRestaurant();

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
            <Routes>
                {/* Public Routes - Always accessible */}
                <Route path="/" element={<LoginPage />} />
                <Route path="/customer/dashboard" element={<CustomerDashboardPage />} />
                <Route path="/customer/restaurant/:restaurantId" element={<RestaurantDetailsPage />} />
                <Route path="/customer/basket" element={<BasketPage />} />
                <Route path="/customer/checkout" element={<CheckoutPage />} />
                <Route path="/customer/order/:orderId" element={<OrderTrackingPage />} />

                {/* Protected Owner Routes - Require authentication */}
                {keycloak.authenticated ? (
                    <>
                        <Route path="/auth" element={<AuthenticatedApp />} />
                        <Route path="/owner/restaurant/create" element={<RestaurantCreatePage />} />
                        <Route path="/owner/dashboard" element={<OwnerDashboardPage />} />
                        <Route path="/owner/dishes" element={<DishManagementPage />} />
                        <Route path="/owner/orders" element={<OrderManagementPage />} />
                    </>
                ) : (
                    <Route path="/owner/*" element={<Navigate to="/" replace />} />
                )}

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );

}



export default App;
