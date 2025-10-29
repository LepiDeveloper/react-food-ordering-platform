import { useState } from "react";
import { Box, Typography, CircularProgress, Alert, Button, Chip, Divider } from "@mui/material";
import { Grid } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getRestaurantById, getFilteredDishes } from "../services/customerService";
import DishCard from "../components/customer/DishCard";
import { DishFilters } from "../components/customer/DishFilters";
import type { DishFilterState } from "../components/customer/DishFilters";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FilterListIcon from "@mui/icons-material/FilterList";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import EuroIcon from "@mui/icons-material/Euro";

export default function RestaurantDetailsPage() {
    const { restaurantId } = useParams<{ restaurantId: string }>();
    const navigate = useNavigate();
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState<DishFilterState>({
        dishTypes: [],
        foodTags: [],
        sortBy: "NAME",
        ascending: true,
    });

    const { data: restaurant, isLoading: loadingRestaurant } = useQuery({
        queryKey: ["restaurant", restaurantId],
        queryFn: () => getRestaurantById(restaurantId!),
        enabled: !!restaurantId,
    });

    const { data: dishes, isLoading: loadingDishes } = useQuery({
        queryKey: ["filteredDishes", restaurantId, filters],
        queryFn: () => getFilteredDishes(restaurantId!, filters),
        enabled: !!restaurantId,
    });

    const handleFilterChange = (newFilters: DishFilterState) => {
        setFilters(newFilters);
    };

    if (loadingRestaurant || loadingDishes) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!restaurant) {
        return (
            <Box sx={{ padding: "2rem" }}>
                <Alert severity="error">Restaurant not found.</Alert>
                <Button onClick={() => navigate("/customer/dashboard")} sx={{ mt: 2 }}>
                    Back to Restaurants
                </Button>
            </Box>
        );
    }

    const isOpen = restaurant.canAcceptOrders;

    // Type assertion for enriched restaurant
    const enrichedRestaurant = restaurant as any;

    return (
        <Box sx={{ padding: "2rem" }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/customer/dashboard")}
                sx={{ mb: 3 }}
            >
                Back to Restaurants
            </Button>

            <Box sx={{ mb: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                    <Typography variant="h4">
                        {restaurant.name}
                    </Typography>
                    <Chip
                        label={isOpen ? "OPEN" : "CLOSED"}
                        color={isOpen ? "success" : "error"}
                    />
                </Box>

                <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                    {restaurant.cuisineType} Cuisine
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 2, mb: 2 }}>
                    {/* Price Range */}
                    {enrichedRestaurant.priceRange && (
                        <Chip
                            icon={<EuroIcon />}
                            label={`${enrichedRestaurant.priceRange} - Avg €${enrichedRestaurant.averagePrice?.toFixed(2)}`}
                            variant="outlined"
                        />
                    )}

                    {/* Distance */}
                    {enrichedRestaurant.distanceKm !== null && enrichedRestaurant.distanceKm !== undefined && (
                        <Chip
                            label={`${enrichedRestaurant.distanceKm.toFixed(1)} km away`}
                            variant="outlined"
                        />
                    )}

                    {/* Delivery Time */}
                    {enrichedRestaurant.guesstimatedDeliveryMinutes && (
                        <Chip
                            icon={<LocalShippingIcon />}
                            label={`~${enrichedRestaurant.guesstimatedDeliveryMinutes} min delivery`}
                            color="primary"
                            variant="outlined"
                        />
                    )}

                    {/* Busyness */}
                    {enrichedRestaurant.busynessFactor > 1 && (
                        <Chip
                            label={`Busy (${enrichedRestaurant.busynessFactor}x wait time)`}
                            color="warning"
                        />
                    )}
                </Box>

                <Typography variant="body1" sx={{ mb: 1 }}>
                    📍 {restaurant.address.street} {restaurant.address.number}, {restaurant.address.postalCode} {restaurant.address.city}
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom>
                    Opening Hours
                </Typography>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 1 }}>
                    {Object.entries(restaurant.openingHours).map(([day, hours]) => (
                        <Typography key={day} variant="body2">
                            <strong>{day}:</strong> {hours || "Closed"}
                        </Typography>
                    ))}
                </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h5">
                    Menu
                </Typography>
                <Button
                    variant={showFilters ? "contained" : "outlined"}
                    startIcon={<FilterListIcon />}
                    onClick={() => setShowFilters(!showFilters)}
                    size="small"
                >
                    {showFilters ? "Hide Filters" : "Filter & Sort"}
                </Button>
            </Box>

            {showFilters && (
                <DishFilters onFilterChange={handleFilterChange} />
            )}

            {!dishes || dishes.length === 0 ? (
                <Alert severity="info">
                    No dishes match your filters. Try adjusting your criteria.
                </Alert>
            ) : (
                <>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Showing {dishes.length} dish{dishes.length !== 1 ? "es" : ""}
                    </Typography>

                    <Grid container spacing={3}>
                        {dishes.map((dish) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={dish.id}>
                                <DishCard dish={dish} />
                            </Grid>
                        ))}
                    </Grid>
                </>
            )}
        </Box>
    );
}