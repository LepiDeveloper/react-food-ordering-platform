import { Card, CardContent, CardMedia, Typography, Box, Chip, Button } from "@mui/material";
import type { Dish } from "../../model/customer";
import placeholderImage from "../../assets/placeholder-restaurant.png";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

interface DishCardProps {
    dish: Dish;
    onAddToBasket?: () => void;
    disabled?: boolean;
}

export default function DishCard({ dish, onAddToBasket, disabled }: DishCardProps) {
    const version = dish.liveVersion;

    if (!version) return null;

    return (
        <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <CardMedia
                component="img"
                height="180"
                image={version.pictureUrl?.trim() ? version.pictureUrl : placeholderImage}
                alt={version.name}
            />
            <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Typography variant="h6" gutterBottom>
                    {version.name}
                </Typography>

                <Box sx={{ display: "flex", gap: 0.5, mb: 1, flexWrap: "wrap" }}>
                    <Chip label={version.type} size="small" color="primary" />
                    {version.foodTags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                </Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 2,
                        flexGrow: 1,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                    }}
                >
                    {version.description || "No description available"}
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: "auto" }}>
                    <Typography variant="h6" color="primary">
                        €{version.price.toFixed(2)}
                    </Typography>

                    {onAddToBasket && (
                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<AddShoppingCartIcon />}
                            onClick={onAddToBasket}
                            disabled={disabled}
                        >
                            Add
                        </Button>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
}