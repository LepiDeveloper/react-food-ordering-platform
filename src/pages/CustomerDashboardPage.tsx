import { useState } from "react";
import { Box, Typography, CircularProgress, Alert, Button } from "@mui/material";
import { Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getFilteredRestaurants } from "../services/customerService";
import EnhancedRestaurantCard from "../components/customer/EnhancedRestaurantCard";
import RestaurantFilters from "../components/customer/RestaurantFilters";
import type { RestaurantFilterState } from "../components/customer/RestaurantFilters";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function CustomerDashboardPage() {
    const navigate = useNavigate();
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState<RestaurantFilterState>({
        cuisineTypes: [],
        priceRanges: [],
    });

    const { data: restaurants, isLoading, error } = useQuery({
        queryKey: ["filteredRestaurants", filters],
        queryFn: () => getFilteredRestaurants(filters),
    });

    const handleFilterChange = (newFilters: RestaurantFilterState) => {
        setFilters(newFilters);
    };

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ padding: "2rem" }}>
                <Alert severity="error">Failed to load restaurants. Please try again later.</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ padding: "2rem" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h4">
                    Browse Restaurants
                </Typography>
                <Button
                    variant={showFilters ? "contained" : "outlined"}
                    startIcon={<FilterListIcon />}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    {showFilters ? "Hide Filters" : "Show Filters"}
                </Button>
            </Box>

            {showFilters && (
                <RestaurantFilters onFilterChange={handleFilterChange} />
            )}

            {!restaurants || restaurants.length === 0 ? (
                <Alert severity="info">
                    No restaurants match your filters. Try adjusting your criteria.
                </Alert>
            ) : (
                <>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Found {restaurants.length} restaurant{restaurants.length !== 1 ? "s" : ""}
                    </Typography>

                    <Grid container spacing={3}>
                        {restaurants.map((restaurant) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={restaurant.id}>
                                <EnhancedRestaurantCard
                                    restaurant={restaurant}
                                    onClick={() =>
                                        navigate(`/customer/restaurant/${restaurant.id}`)
                                    }
                                />
                            </Grid>
                        ))}
                    </Grid>

                </>
            )}
        </Box>
    );
}