import { useState } from "react";
import {
    Card,
    CardContent,
    CardMedia,
    Chip,
    IconButton,
    Menu,
    MenuItem,
    Typography,
    Box,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import type { Dish } from "../../model/dish";
import {
    usePublishDish,
    useUnpublishDish,
    useMarkOutOfStock,
    useMarkInStock,
} from "../../hooks/useDishes";
import placeholderImage from "../../assets/placeholder-restaurant.png";

interface DishCardProps {
    dish: Dish;
    onEdit: () => void;
}

export default function DishCard({ dish, onEdit }: DishCardProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const publishMutation = usePublishDish();
    const unpublishMutation = useUnpublishDish();
    const markOutMutation = useMarkOutOfStock();
    const markInMutation = useMarkInStock();

    const version = dish.liveVersion || dish.draftVersion;
    if (!version) return null;

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handlePublish = () => {
        publishMutation.mutate(dish.id);
        handleMenuClose();
    };

    const handleUnpublish = () => {
        unpublishMutation.mutate(dish.id);
        handleMenuClose();
    };

    const handleMarkOut = () => {
        markOutMutation.mutate(dish.id);
        handleMenuClose();
    };

    const handleMarkIn = () => {
        markInMutation.mutate(dish.id);
        handleMenuClose();
    };

    const handleEdit = () => {
        onEdit();
        handleMenuClose();
    };

    const getStateChip = () => {
        const stateColors: Record<string, "default" | "success" | "warning" | "error"> = {
            DRAFT: "default",
            PUBLISHED: "success",
            OUT_OF_STOCK: "warning",
            UNPUBLISHED: "error",
        };

        return (
            <Chip
                label={dish.state}
                color={stateColors[dish.state] || "default"}
                size="small"
            />
        );
    };

    return (
        <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <CardMedia
                component="img"
                height="140"
                image={version.pictureUrl || placeholderImage}
                alt={version.name}
                sx={{ objectFit: "cover" }}
            />
            <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="h6" component="div" noWrap>
                        {version.name}
                    </Typography>
                    <IconButton size="small" onClick={handleMenuOpen}>
                        <MoreVertIcon />
                    </IconButton>
                </Box>

                <Box sx={{ mb: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
                    {getStateChip()}
                    {dish.hasPendingChanges && (
                        <Chip label="Pending" color="info" size="small" />
                    )}
                </Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 1,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                    }}
                >
                    {version.description}
                </Typography>

                <Typography variant="h6" color="primary" gutterBottom>
                    €{version.price.toFixed(2)}
                </Typography>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {version.type}
                </Typography>

                {version.foodTags.length > 0 && (
                    <Box sx={{ mt: 1, display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                        {version.foodTags.slice(0, 3).map((tag) => (
                            <Chip key={tag} label={tag} size="small" variant="outlined" />
                        ))}
                        {version.foodTags.length > 3 && (
                            <Chip
                                label={`+${version.foodTags.length - 3}`}
                                size="small"
                                variant="outlined"
                            />
                        )}
                    </Box>
                )}
            </CardContent>

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleEdit}>Edit</MenuItem>

                {dish.state !== "PUBLISHED" && dish.draftVersion && (
                    <MenuItem onClick={handlePublish}>Publish</MenuItem>
                )}

                {dish.state === "PUBLISHED" && (
                    <>
                        <MenuItem onClick={handleUnpublish}>Unpublish</MenuItem>
                        <MenuItem onClick={handleMarkOut}>Mark Out of Stock</MenuItem>
                    </>
                )}

                {dish.state === "OUT_OF_STOCK" && (
                    <MenuItem onClick={handleMarkIn}>Mark In Stock</MenuItem>
                )}
            </Menu>
        </Card>
    );
}