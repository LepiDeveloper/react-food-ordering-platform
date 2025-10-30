import {
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Chip,
    Divider,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import type { Order } from "../../model/customer";
import { useMarkOrderPreparing, useMarkOrderReady } from "../../hooks/useOrders";

interface ActiveOrderCardProps {
    order: Order;
}

export default function ActiveOrderCard({ order }: ActiveOrderCardProps) {
    const markReadyMutation = useMarkOrderReady();
    const markPreparingMutation = useMarkOrderPreparing();

    const handleButtonClick = () => {
        if (order.status === "ACCEPTED") {
            markPreparingMutation.mutate(order.id);
        } else if (order.status === "PREPARING") {
            markReadyMutation.mutate(order.id);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "ACCEPTED":
                return "info";
            case "PREPARING":
                return "warning";
            case "READY_FOR_PICKUP":
                return "success";
            default:
                return "default";
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case "ACCEPTED":
                return "Accepted";
            case "PREPARING":
                return "Preparing";
            case "READY_FOR_PICKUP":
                return "Ready for Pickup";
            case "PICKED_UP":
                return "Out for Delivery";
            case "DELIVERED":
                return "Delivered";
            default:
                return status;
        }
    };

    const canMarkReady = order.status === "ACCEPTED" || order.status === "PREPARING";
    const isLoading = markPreparingMutation.isPending || markReadyMutation.isPending;

    return (
        <Card>
            <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="h6">
                        Order #{order.id.substring(0, 8)}
                    </Typography>
                    <Chip
                        label={getStatusLabel(order.status)}
                        color={getStatusColor(order.status) as any}
                        size="small"
                    />
                </Box>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                    Placed at: {new Date(order.orderTime).toLocaleTimeString()}
                </Typography>

                {order.acceptedAt && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Accepted at: {new Date(order.acceptedAt).toLocaleTimeString()}
                    </Typography>
                )}

                <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                    Customer: {order.customer.name}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    📍 {order.customer.address.street} {order.customer.address.number},{" "}
                    {order.customer.address.city}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" gutterBottom>
                    Items:
                </Typography>
                {order.items.map((item) => (
                    <Box
                        key={item.dishId}
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            py: 0.5,
                        }}
                    >
                        <Typography variant="body2">
                            {item.quantity}x {item.dishName}
                        </Typography>
                        <Typography variant="body2">
                            €{(item.pricePerItem * item.quantity).toFixed(2)}
                        </Typography>
                    </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="h6">Total</Typography>
                    <Typography variant="h6">€{order.totalPrice.toFixed(2)}</Typography>
                </Box>

                {canMarkReady && (
                    <Button
                        fullWidth
                        variant="contained"
                        color="success"
                        startIcon={order.status === "ACCEPTED" ? <CheckCircleIcon /> : <LocalShippingIcon />}
                        onClick={handleButtonClick}
                        disabled={isLoading}
                    >
                        {order.status === "ACCEPTED" ? "Start Preparing" : "Mark Ready for Pickup"}
                    </Button>
                )}

                {order.status === "READY_FOR_PICKUP" && (
                    <Box sx={{ textAlign: "center", py: 2 }}>
                        <Typography variant="body1" color="success.main" fontWeight="bold">
                            ✓ Waiting for delivery pickup
                        </Typography>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
}