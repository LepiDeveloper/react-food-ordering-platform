
import { Card, CardContent, CardMedia, Typography, Chip, Box } from "@mui/material";
import type { Restaurant } from "../../model/customer";
import placeholderImage from "../../assets/placeholder-restaurant.png";

interface RestaurantCardProps {
    restaurant: Restaurant;
    onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
    const isOpen = restaurant.canAcceptOrders;

    return (
        <Card
            sx={{
                cursor: "pointer",
                "&:hover": { transform: "scale(1.02)", transition: "0.2s" }
            }}
            onClick={onClick}
        >
            <CardMedia
                component="img"
                height="140"
                image={restaurant.pictureUrl?.trim() ? restaurant.pictureUrl : placeholderImage}
                alt={restaurant.name}
            />
            <CardContent>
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

                <Typography variant="body2" color="text.secondary">
                    {restaurant.address.street} {restaurant.address.number}, {restaurant.address.city}
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Est. prep time: {restaurant.defaultPrepMinutes} min
                </Typography>
            </CardContent>
        </Card>
    );
}

