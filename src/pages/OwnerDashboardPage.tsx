// src/pages/OwnerDashboardPage.tsx

import { Box, Card, CardContent, CardMedia, Typography, Button, Divider } from "@mui/material";
import { useRestaurant } from "../hooks/useRestaurant";
import placeholderImage from "../assets/placeholder-restaurant.png";
import { useNavigate } from "react-router-dom";

export default function OwnerDashboardPage() {
    const { data: restaurant, isLoading } = useRestaurant();
    const navigate = useNavigate();

    if (isLoading) return <div>Loading...</div>;
    if (!restaurant) return <div>No restaurant found.</div>;

    // Correct destructuring
    const {
        name,
        cuisineType,
        pictureUrl,
        openingHours,
        address
    } = restaurant;

    const {
        street,
        number,
        city,
        postalCode,
        country
    } = address || {};

    return (
        <Box sx={{ padding: "2rem", display: "flex", justifyContent: "center" }}>
            <Card sx={{ maxWidth: 800, width: "100%" }}>
                <CardMedia
                    component="img"
                    height="200"
                    image={pictureUrl?.trim() ? pictureUrl : placeholderImage}
                    alt={name}
                />
                <CardContent>
                    <Typography variant="h4" gutterBottom>
                        {name}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                        Cuisine: {cuisineType}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h6">Address</Typography>
                    <Typography>
                        {street} {number}, {postalCode} {city}, {country}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h6">Opening Hours</Typography>
                    {openingHours && Object.keys(openingHours).length > 0 ? (
                        Object.entries(openingHours as Record<string, string>).map(([day, hours]) => (
                            <Typography key={day}>
                                {day} — {hours && hours.trim() !== "" ? hours : "Closed"}
                            </Typography>
                        ))
                    ) : (
                        <Typography>No opening hours configured yet</Typography>
                    )}

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                        <Button
                            variant="contained"
                            onClick={() => navigate("/owner/dishes")}
                        >
                            Manage Dishes
                        </Button>
                        <Button
                            variant="outlined"
                            onClick={() => navigate("/owner/orders")}
                        >
                            Orders
                        </Button>
                        <Button
                            variant="outlined"
                            onClick={() => navigate("/owner/settings")}
                        >
                            Settings
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}
