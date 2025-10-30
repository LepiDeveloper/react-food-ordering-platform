
import { useState } from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Alert,
    CircularProgress,
    Stepper,
    Step,
    StepLabel,
} from "@mui/material";
import { Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useBasket, useCheckoutBasket } from "../hooks/useBasket";
import BasketSummary from "../components/customer/BasketSummary";

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { data: basket, isLoading: basketLoading } = useBasket();
    const checkoutMutation = useCheckoutBasket();

    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        email: "",
        street: "",
        number: "",
        city: "",
        postalCode: "",
        country: "",
    });

    const [errors, setErrors] = useState<string[]>([]);

    const handleChange = (field: keyof typeof customerInfo, value: string) => {
        setCustomerInfo((prev) => ({ ...prev, [field]: value }));
    };

    const validateForm = (): boolean => {
        const newErrors: string[] = [];

        if (!customerInfo.name.trim()) newErrors.push("Name is required");
        if (!customerInfo.email.trim()) newErrors.push("Email is required");
        if (!customerInfo.email.includes("@")) newErrors.push("Valid email is required");
        if (!customerInfo.street.trim()) newErrors.push("Street is required");
        if (!customerInfo.number.trim()) newErrors.push("House number is required");
        if (!customerInfo.city.trim()) newErrors.push("City is required");
        if (!customerInfo.postalCode.trim()) newErrors.push("Postal code is required");
        if (!customerInfo.country.trim()) newErrors.push("Country is required");

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const handleCheckout = () => {
        if (!validateForm()) return;

        const checkoutData = {
            customerInfo: {
                name: customerInfo.name,
                email: customerInfo.email,
                deliveryAddress: {
                    street: customerInfo.street,
                    number: customerInfo.number,
                    city: customerInfo.city,
                    postalCode: customerInfo.postalCode,
                    country: customerInfo.country,
                },
            },
        };

        checkoutMutation.mutate(checkoutData, {
            onSuccess: (order) => {
                // Use Case #24 - Redirect to order tracking with order ID
                navigate(`/customer/order/${order.id}`);
            },
            onError: (error: any) => {
                setErrors([
                    error.response?.data?.message ||
                    "Checkout failed. Please try again.",
                ]);
            },
        });
    };

    if (basketLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!basket || basket.items.length === 0) {
        return (
            <Box sx={{ p: 3 }}>
                <Alert severity="info">
                    Your basket is empty. Add some items before checking out.
                </Alert>
                <Button
                    variant="contained"
                    onClick={() => navigate("/customer/dashboard")}
                    sx={{ mt: 2 }}
                >
                    Browse Restaurants
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
            <Typography variant="h4" gutterBottom>
                Checkout
            </Typography>

            <Stepper activeStep={0} sx={{ mb: 4 }}>
                <Step>
                    <StepLabel>Customer Information</StepLabel>
                </Step>
                <Step>
                    <StepLabel>Payment</StepLabel>
                </Step>
                <Step>
                    <StepLabel>Confirmation</StepLabel>
                </Step>
            </Stepper>

            {errors.length > 0 && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {errors.map((error, i) => (
                        <div key={i}>{error}</div>
                    ))}
                </Alert>
            )}

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Delivery Information (Use Case #22)
                            </Typography>

                            <Grid container spacing={2} sx={{ mt: 1 }}>
                                <Grid size={12}>
                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        value={customerInfo.name}
                                        onChange={(e) => handleChange("name", e.target.value)}
                                        required
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <TextField
                                        fullWidth
                                        label="Email"
                                        type="email"
                                        value={customerInfo.email}
                                        onChange={(e) => handleChange("email", e.target.value)}
                                        required
                                    />
                                </Grid>

                                <Grid size={8}>
                                    <TextField
                                        fullWidth
                                        label="Street"
                                        value={customerInfo.street}
                                        onChange={(e) => handleChange("street", e.target.value)}
                                        required
                                    />
                                </Grid>

                                <Grid size={4}>
                                    <TextField
                                        fullWidth
                                        label="Number"
                                        value={customerInfo.number}
                                        onChange={(e) => handleChange("number", e.target.value)}
                                        required
                                    />
                                </Grid>

                                <Grid size={6}>
                                    <TextField
                                        fullWidth
                                        label="Postal Code"
                                        value={customerInfo.postalCode}
                                        onChange={(e) =>
                                            handleChange("postalCode", e.target.value)
                                        }
                                        required
                                    />
                                </Grid>

                                <Grid size={6}>
                                    <TextField
                                        fullWidth
                                        label="City"
                                        value={customerInfo.city}
                                        onChange={(e) => handleChange("city", e.target.value)}
                                        required
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <TextField
                                        fullWidth
                                        label="Country"
                                        value={customerInfo.country}
                                        onChange={(e) => handleChange("country", e.target.value)}
                                        required
                                    />
                                </Grid>
                            </Grid>

                            <Box sx={{ mt: 3 }}>
                                <Typography variant="h6" gutterBottom>
                                    Payment Method (Use Case #23)
                                </Typography>
                                <Alert severity="info">
                                    Payment is currently mocked. In production, this would
                                    integrate with a payment provider.
                                </Alert>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <BasketSummary />

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        onClick={handleCheckout}
                        disabled={checkoutMutation.isPending}
                        sx={{ mt: 2 }}
                    >
                        {checkoutMutation.isPending ? (
                            <CircularProgress size={24} />
                        ) : (
                            "Place Order"
                        )}
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
}

