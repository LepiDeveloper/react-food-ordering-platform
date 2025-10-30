import { useState } from "react";
import {
    Box,
    Typography,
    Tabs,
    Tab,
    Alert,
    CircularProgress,
    Badge,
} from "@mui/material";
import { Grid } from "@mui/material";
import { useRestaurant } from "../hooks/useRestaurant";
import { useRestaurantOrders, usePendingOrders } from "../hooks/useOrders";
import PendingOrderCard from "../components/owner/PendingOrderCard";
import ActiveOrderCard from "../components/owner/ActiveOrderCard";

export default function OrderManagementPage() {
    const { data: restaurant } = useRestaurant();
    const { data: allOrders = [], isLoading: loadingAll } = useRestaurantOrders(restaurant?.id);
    const { data: pendingOrders = [], isLoading: loadingPending } = usePendingOrders(restaurant?.id);

    const [tab, setTab] = useState("PENDING");

    if (loadingAll || loadingPending) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    // Filter orders by status
    const acceptedOrders = allOrders.filter(
        (order) => order.status === "ACCEPTED" || order.status === "PREPARING"
    );
    const readyOrders = allOrders.filter(
        (order) => order.status === "READY_FOR_PICKUP" || order.status === "PICKED_UP"
    );
    const completedOrders = allOrders.filter(
        (order) => order.status === "DELIVERED"
    );
    const rejectedOrders = allOrders.filter(
        (order) => order.status === "REJECTED" || order.status === "CANCELLED"
    );

    // Check if any pending orders are about to expire (< 2 minutes left)
    const hasUrgentOrders = pendingOrders.some((order) => {
        const orderTime = new Date(order.orderTime).getTime();
        const now = Date.now();
        const elapsed = now - orderTime;
        const fiveMinutes = 5 * 60 * 1000;
        const remaining = fiveMinutes - elapsed;
        return remaining < 120000 && remaining > 0; // Less than 2 minutes
    });

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Order Management
            </Typography>

            {hasUrgentOrders && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    ⚠️ You have urgent orders that need a decision soon!
                </Alert>
            )}

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Orders are automatically polled every 3-5 seconds for real-time updates.
            </Typography>

            <Tabs value={tab} onChange={(_, value) => setTab(value)} sx={{ mb: 3 }}>
                <Tab
                    label={
                        <Badge badgeContent={pendingOrders.length} color="error">
                            Pending
                        </Badge>
                    }
                    value="PENDING"
                />
                <Tab
                    label={
                        <Badge badgeContent={acceptedOrders.length} color="info">
                            Accepted
                        </Badge>
                    }
                    value="ACCEPTED"
                />
                <Tab
                    label={
                        <Badge badgeContent={readyOrders.length} color="success">
                            Ready
                        </Badge>
                    }
                    value="READY"
                />
                <Tab label="Completed" value="COMPLETED" />
                <Tab label="Rejected" value="REJECTED" />
            </Tabs>

            {/* Pending Orders Tab */}
            {tab === "PENDING" && (
                <Box>
                    {pendingOrders.length === 0 ? (
                        <Alert severity="info">
                            No pending orders. New orders will appear here automatically.
                        </Alert>
                    ) : (
                        <>
                            <Alert severity="warning" sx={{ mb: 3 }}>
                                <strong>Use Case #10 & #11:</strong> Accept or reject orders within 5 minutes.
                                Orders without a decision will be automatically declined.
                            </Alert>
                            <Grid container spacing={3}>
                                {pendingOrders.map((order) => (
                                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
                                        <PendingOrderCard order={order} />
                                    </Grid>
                                ))}
                            </Grid>
                        </>
                    )}
                </Box>
            )}

            {/* Accepted Orders Tab */}
            {tab === "ACCEPTED" && (
                <Box>
                    {acceptedOrders.length === 0 ? (
                        <Alert severity="info">No orders in preparation.</Alert>
                    ) : (
                        <>
                            <Alert severity="info" sx={{ mb: 3 }}>
                                <strong>Use Case #12:</strong> Mark orders as ready for pickup when they're prepared.
                            </Alert>
                            <Grid container spacing={3}>
                                {acceptedOrders.map((order) => (
                                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
                                        <ActiveOrderCard order={order} />
                                    </Grid>
                                ))}
                            </Grid>
                        </>
                    )}
                </Box>
            )}

            {/* Ready Orders Tab */}
            {tab === "READY" && (
                <Box>
                    {readyOrders.length === 0 ? (
                        <Alert severity="info">No orders ready for pickup.</Alert>
                    ) : (
                        <Grid container spacing={3}>
                            {readyOrders.map((order) => (
                                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
                                    <ActiveOrderCard order={order} />
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </Box>
            )}

            {/* Completed Orders Tab */}
            {tab === "COMPLETED" && (
                <Box>
                    {completedOrders.length === 0 ? (
                        <Alert severity="info">No completed orders yet.</Alert>
                    ) : (
                        <Grid container spacing={3}>
                            {completedOrders.map((order) => (
                                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
                                    <ActiveOrderCard order={order} />
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </Box>
            )}

            {/* Rejected Orders Tab */}
            {tab === "REJECTED" && (
                <Box>
                    {rejectedOrders.length === 0 ? (
                        <Alert severity="info">No rejected orders.</Alert>
                    ) : (
                        <Grid container spacing={3}>
                            {rejectedOrders.map((order) => (
                                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={order.id}>
                                    <ActiveOrderCard order={order} />
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </Box>
            )}
        </Box>
    );
}