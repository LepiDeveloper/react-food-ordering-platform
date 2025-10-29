import { Card, CardContent, CardMedia, Typography, Chip, Box } from "@mui/material";
import placeholderImage from "../../assets/placeholder-restaurant.png";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EuroIcon from "@mui/icons-material/Euro";
import PlaceIcon from "@mui/icons-material/Place";

interface EnhancedRestaurantCardProps {
    restaurant: any; // Using enriched restaurant type from backend
    onClick: () => void;
}

export default function EnhancedRestaurantCard({ restaurant, onClick }: EnhancedRestaurantCardProps) {
    const isOpen = restaurant.canAcceptOrders;

    // Get price range symbol
    const getPriceSymbol = (range: string) => {
        switch (range) {
            case "CHEAP": return "€";
            case "REGULAR": return "€€";
            case "EXPENSIVE": return "€€€";
            case "PREMIUM": return "€€€€";
            default: return "€€";
        }
    };

    return (
        <Card
            sx={{
                cursor: "pointer",
                "&:hover": { transform: "scale(1.02)", transition: "0.2s" },
                height: "100%",
                display: "flex",
                flexDirection: "column"
            }}
            onClick={onClick}
        >
            <CardMedia
                component="img"
                height="140"
                image={restaurant.pictureUrl?.trim() ? restaurant.pictureUrl : placeholderImage}
                alt={restaurant.name}
            />
            <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                    <Typography variant="h6" component="div">
                        {restaurant.name}
                    </Typography>
                    <Chip
                        label={isOpen ? "OPEN" : "CLOSED"}
                        color={isOpen ? "success" : "error"}
                        size="small"
                    />
                </Box>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {restaurant.cuisineType}
                </Typography>

                {/* Price Range */}
                {restaurant.priceRange && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
                        <EuroIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                            {getPriceSymbol(restaurant.priceRange)}
                        </Typography>
                    </Box>
                )}

                {/* Distance */}
                {restaurant.distanceKm !== null && restaurant.distanceKm !== undefined && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
                        <PlaceIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                            {restaurant.distanceKm.toFixed(1)} km away
                        </Typography>
                    </Box>
                )}

                {/* Guesstimated Delivery Time */}
                {restaurant.guesstimatedDeliveryMinutes && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
                        <LocalShippingIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                            ~{restaurant.guesstimatedDeliveryMinutes} min delivery
                        </Typography>
                    </Box>
                )}

                {/* Prep Time */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <AccessTimeIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                        {restaurant.defaultPrepMinutes} min prep time
                    </Typography>
                </Box>

                {/* Busyness Indicator */}
                {restaurant.busynessFactor > 1 && (
                    <Chip
                        label={`Busy (${restaurant.busynessFactor}x wait)`}
                        size="small"
                        color="warning"
                        sx={{ mt: 1 }}
                    />
                )}
            </CardContent>
        </Card>
    );
}