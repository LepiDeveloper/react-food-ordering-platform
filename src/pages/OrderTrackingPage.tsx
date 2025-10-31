import { useParams } from "react-router-dom";
import {
    Box,
    Card,
    CardContent,
    Typography,
    Stepper,
    Step,
    StepLabel,
    CircularProgress,
    Alert,
    Chip,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import CourierTracker from "../components/customer/CourierTracker";

const ORDER_STATUS_STEPS = [
    "PENDING",
    "ACCEPTED",
    "PREPARING",
    "READY_FOR_PICKUP",
    "PICKED_UP",
    "DELIVERED",
];

const STATUS_LABELS: Record<string, string> = {
    PENDING: "Order Received",
    ACCEPTED: "Restaurant Accepted",
    REJECTED: "Order Rejected",
    PREPARING: "Being Prepared",
    READY_FOR_PICKUP: "Ready for Pickup",
    PICKED_UP: "Out for Delivery",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
};

async function getOrder(orderId: string) {
    const response = await axios.get(`http://localhost:8080/orders/${orderId}`);
    return response.data;
}

export default function OrderTrackingPage() {
    const { orderId } = useParams<{ orderId: string }>();

    // Use Case #25 - Poll with dynamic intervals based on order status
    const { data: order, isLoading, error } = useQuery({
        queryKey: ["order", orderId],
        queryFn: () => getOrder(orderId!),
        enabled: !!orderId,
        refetchInterval: 5000,
    });


    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error || !order) {
        return (
            <Box sx={{ p: 3 }}>
                <Alert severity="error">Failed to load order. Please try again.</Alert>
            </Box>
        );
    }

    const currentStepIndex = ORDER_STATUS_STEPS.indexOf(order.status);
    const isRejectedOrCancelled = ["REJECTED", "CANCELLED"].includes(order.status);

    return (
        <Box sx={{ p: 3, maxWidth: 900, mx: "auto" }}>
            <Card>
                <CardContent>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                        <Typography variant="h5">
                            Order #{order.id.substring(0, 8)}
                        </Typography>
                        <Chip
                            label={STATUS_LABELS[order.status]}
                            color={
                                order.status === "DELIVERED"
                                    ? "success"
                                    : isRejectedOrCancelled
                                        ? "error"
                                        : "primary"
                            }
                        />
                    </Box>

                    {!isRejectedOrCancelled && (
                        <Stepper activeStep={currentStepIndex} sx={{ mb: 4 }}>
                            {ORDER_STATUS_STEPS.map((status) => (
                                <Step key={status}>
                                    <StepLabel>{STATUS_LABELS[status]}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    )}

                    {order.rejectionReason && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {order.rejectionReason}
                        </Alert>
                    )}

                    <CourierTracker order={order} />

                    <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                        Order Details
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                        {order.items.map((item: any) => (
                            <Box
                                key={item.dishId}
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    py: 1,
                                }}
                            >
                                <Typography>
                                    {item.quantity}x {item.dishName}
                                </Typography>
                                <Typography>€{item.totalPrice.toFixed(2)}</Typography>
                            </Box>
                        ))}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                pt: 2,
                                borderTop: 1,
                                borderColor: "divider",
                            }}
                        >
                            <Typography variant="h6">Total</Typography>
                            <Typography variant="h6">
                                €{order.totalPrice.toFixed(2)}
                            </Typography>
                        </Box>
                    </Box>

                    <Typography variant="h6" gutterBottom>
                        Delivery Address
                    </Typography>
                    <Typography>
                        {order.customer.name}
                    </Typography>
                    <Typography>
                        {order.customer.address.street} {order.customer.address.number}
                    </Typography>
                    <Typography>
                        {order.customer.address.postalCode} {order.customer.address.city}
                    </Typography>
                    <Typography>
                        {order.customer.address.country}
                    </Typography>

                    <Box sx={{ mt: 3, pt: 2, borderTop: 1, borderColor: "divider" }}>
                        <Typography variant="caption" color="text.secondary" display="block">
                            Order placed: {new Date(order.orderTime).toLocaleString()}
                        </Typography>
                        {order.acceptedAt && (
                            <Typography variant="caption" color="text.secondary" display="block">
                                Accepted: {new Date(order.acceptedAt).toLocaleString()}
                            </Typography>
                        )}
                        {order.readyAt && (
                            <Typography variant="caption" color="text.secondary" display="block">
                                Ready: {new Date(order.readyAt).toLocaleString()}
                            </Typography>
                        )}
                        {order.pickedUpAt && (
                            <Typography variant="caption" color="text.secondary" display="block">
                                Picked up: {new Date(order.pickedUpAt).toLocaleString()}
                            </Typography>
                        )}
                        {order.deliveredAt && (
                            <Typography variant="caption" color="success.main" display="block" fontWeight="bold">
                                Delivered: {new Date(order.deliveredAt).toLocaleString()}
                            </Typography>
                        )}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}