import { useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Grid,
    Typography,
    IconButton,
    Menu,
    MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AddIcon from "@mui/icons-material/Add";
import type { Dish } from "../../model/dish";
import {
    usePublishDish,
    useUnpublishDish,
    useMarkOutOfStock,
    useMarkInStock,
} from "../../hooks/useDishes";
import placeholderImage from "../../assets/placeholder-restaurant.png";

interface DishListProps {
    dishes: Dish[];
    onEdit: (dishId: string) => void;
    onCreate: () => void;
}

export default function DishList({ dishes, onEdit, onCreate }: DishListProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

    const publishMutation = usePublishDish();
    const unpublishMutation = useUnpublishDish();
    const markOutMutation = useMarkOutOfStock();
    const markInMutation = useMarkInStock();

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, dish: Dish) => {
        setAnchorEl(event.currentTarget);
        setSelectedDish(dish);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedDish(null);
    };

    const handlePublish = () => {
        if (selectedDish) {
            publishMutation.mutate(selectedDish.id);
        }
        handleMenuClose();
    };

    const handleUnpublish = () => {
        if (selectedDish) {
            unpublishMutation.mutate(selectedDish.id);
        }
        handleMenuClose();
    };

    const handleMarkOut = () => {
        if (selectedDish) {
            markOutMutation.mutate(selectedDish.id);
        }
        handleMenuClose();
    };

    const handleMarkIn = () => {
        if (selectedDish) {
            markInMutation.mutate(selectedDish.id);
        }
        handleMenuClose();
    };

    const handleEdit = () => {
        if (selectedDish) {
            onEdit(selectedDish.id);
        }
        handleMenuClose();
    };

    const getStateChip = (dish: Dish) => {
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
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4">Manage Dishes</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={onCreate}
                >
                    Create New Dish
                </Button>
            </Box>

            <Grid container spacing={3}>
                {dishes.map((dish) => {
                    const version = dish.liveVersion || dish.draftVersion;
                    if (!version) return null;

                    return (
                        <Grid size={12} key={dish.id}>
                            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                                <CardMedia
                                    component="img"
                                    height="140"
                                    image={version.pictureUrl || placeholderImage}
                                    alt={version.name}
                                />
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                                        <Typography variant="h6" component="div">
                                            {version.name}
                                        </Typography>
                                        <IconButton
                                            size="small"
                                            onClick={(e) => handleMenuOpen(e, dish)}
                                        >
                                            <MoreVertIcon />
                                        </IconButton>
                                    </Box>

                                    <Box sx={{ mb: 1 }}>
                                        {getStateChip(dish)}
                                        {dish.hasPendingChanges && (
                                            <Chip
                                                label="Pending Changes"
                                                color="info"
                                                size="small"
                                                sx={{ ml: 1 }}
                                            />
                                        )}
                                    </Box>

                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                        {version.description}
                                    </Typography>

                                    <Typography variant="h6" color="primary">
                                        €{version.price.toFixed(2)}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary">
                                        {version.type}
                                    </Typography>

                                    {version.foodTags.length > 0 && (
                                        <Box sx={{ mt: 1, display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                                            {version.foodTags.map((tag) => (
                                                <Chip key={tag} label={tag} size="small" variant="outlined" />
                                            ))}
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    );
                })}
            </Grid>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={handleEdit}>Edit</MenuItem>

                {selectedDish?.state !== "PUBLISHED" && selectedDish?.draftVersion && (
                    <MenuItem onClick={handlePublish}>Publish</MenuItem>
                )}

                {selectedDish?.state === "PUBLISHED" && (
                    <>
                        <MenuItem onClick={handleUnpublish}>Unpublish</MenuItem>
                        <MenuItem onClick={handleMarkOut}>Mark Out of Stock</MenuItem>
                    </>
                )}

                {selectedDish?.state === "OUT_OF_STOCK" && (
                    <MenuItem onClick={handleMarkIn}>Mark In Stock</MenuItem>
                )}
            </Menu>
        </Box>
    );
}