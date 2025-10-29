import { Card, CardContent, CardMedia, Typography, Box, Chip } from "@mui/material";
import type { Dish } from "../../model/customer";
import placeholderImage from "../../assets/placeholder-restaurant.png";

interface DishCardProps {
    dish: Dish;
}

export default function DishCard({ dish }: DishCardProps) {
    const version = dish.liveVersion;

    if (!version) return null;

    return (
        <Card>
            <CardMedia
                component="img"
                height="180"
                image={version.pictureUrl?.trim() ? version.pictureUrl : placeholderImage}
                alt={version.name}
            />
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    {version.name}
                </Typography>

                <Box sx={{ display: "flex", gap: 0.5, mb: 1, flexWrap: "wrap" }}>
                    <Chip label={version.type} size="small" color="primary" />
                    {version.foodTags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
                    {version.description || "No description available"}
                </Typography>

                <Typography variant="h6" color="primary">
                    €{version.price.toFixed(2)}
                </Typography>
            </CardContent>
        </Card>
    );
}

