
import { Box, Card, CardContent, Typography, Chip } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import type { Order } from "../../model/customer";

interface CourierTrackerProps {
    order: Order;
}

export default function CourierTracker({ order }: CourierTrackerProps) {
    if (!order.courierId || order.status !== "PICKED_UP") {
        return null;
    }

    const hasLocation = order.courierLatitude !== null &&
        order.courierLongitude !== null;

    return (
        <Card sx={{ mt: 2 }}>
            <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <LocalShippingIcon color="primary" />
                    <Typography variant="h6">Courier Tracking</Typography>
                    <Chip label="En Route" color="primary" size="small" />
                </Box>

                <Typography variant="body2" gutterBottom>
                    Courier ID: {order.courierId.substring(0, 8)}
                </Typography>

                {hasLocation && (
                    <>
                        <Typography variant="body2" color="text.secondary">
                            Last known location:
                        </Typography>
                        <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                            Lat: {order.courierLatitude?.toFixed(6)}
                        </Typography>
                        <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                            Lng: {order.courierLongitude?.toFixed(6)}
                        </Typography>
                        {order.courierLocationUpdatedAt && (
                            <Typography variant="caption" color="text.secondary">
                                Updated: {new Date(order.courierLocationUpdatedAt).toLocaleTimeString()}
                            </Typography>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    );
}

