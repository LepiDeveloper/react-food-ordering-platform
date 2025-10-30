
import { useState, useEffect } from "react";
import {
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Chip,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Alert,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import type { Order } from "../../model/customer";
import { useAcceptOrder, useRejectOrder } from "../../hooks/useOrders";

interface PendingOrderCardProps {
    order: Order;
}

export default function PendingOrderCard({ order }: PendingOrderCardProps) {
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [rejectionReason, setRejectionReason] = useState("");
    const [timeRemaining, setTimeRemaining] = useState<number>(0);

    const acceptMutation = useAcceptOrder();
    const rejectMutation = useRejectOrder();

    // Calculate time remaining (5 minutes from order time)
    useEffect(() => {
        const calculateTimeRemaining = () => {
            const orderTime = new Date(order.orderTime).getTime();
            const now = Date.now();
            const fiveMinutes = 5 * 60 * 1000;
            const elapsed = now - orderTime;
            const remaining = Math.max(0, fiveMinutes - elapsed);
            setTimeRemaining(Math.floor(remaining / 1000)); // in seconds
        };

        calculateTimeRemaining();
        const interval = setInterval(calculateTimeRemaining, 1000);

        return () => clearInterval(interval);
    }, [order.orderTime]);

    const handleAccept = () => {
        acceptMutation.mutate(order.id);
    };

    const handleReject = () => {
        if (!rejectionReason.trim()) {
            return;
        }
        rejectMutation.mutate(
            { orderId: order.id, reason: rejectionReason },
            {
                onSuccess: () => {
                    setRejectDialogOpen(false);
                    setRejectionReason("");
                },
            }
        );
    };

    const formatTimeRemaining = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const isUrgent = timeRemaining < 120; // Less than 2 minutes

    return (
        <>
            <Card
                sx={{
                    border: isUrgent ? "2px solid" : "1px solid",
                    borderColor: isUrgent ? "error.main" : "divider",
                    backgroundColor: isUrgent ? "error.light" : "background.paper",
                }}
            >
                <CardContent>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                        <Typography variant="h6">
                            Order #{order.id.substring(0, 8)}
                        </Typography>
                        <Chip
                            icon={<AccessTimeIcon />}
                            label={`${formatTimeRemaining(timeRemaining)} left`}
                            color={isUrgent ? "error" : "warning"}
                            size="small"
                        />
                    </Box>

                    {isUrgent && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            ⚠️ URGENT: Less than 2 minutes to decide! This order will be
                            automatically rejected if not accepted.
                        </Alert>
                    )}

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Placed at: {new Date(order.orderTime).toLocaleTimeString()}
                    </Typography>

                    <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                        Customer: {order.customer.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        {order.customer.email}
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

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button
                            fullWidth
                            variant="contained"
                            color="success"
                            startIcon={<CheckCircleIcon />}
                            onClick={handleAccept}
                            disabled={acceptMutation.isPending}
                        >
                            Accept
                        </Button>
                        <Button
                            fullWidth
                            variant="outlined"
                            color="error"
                            startIcon={<CancelIcon />}
                            onClick={() => setRejectDialogOpen(true)}
                            disabled={rejectMutation.isPending}
                        >
                            Reject
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            {/* Reject Dialog */}
            <Dialog
                open={rejectDialogOpen}
                onClose={() => setRejectDialogOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Reject Order</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" gutterBottom sx={{ mb: 2 }}>
                        Please provide a reason for rejecting this order. The customer will
                        see this message.
                    </Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Rejection Reason"
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        placeholder="e.g., We are too busy right now, Ingredient not available, etc."
                        required
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleReject}
                        variant="contained"
                        color="error"
                        disabled={!rejectionReason.trim() || rejectMutation.isPending}
                    >
                        Reject Order
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

