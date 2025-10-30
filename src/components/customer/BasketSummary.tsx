import {
    Box,
    Card,
    CardContent,
    Typography,
    List,
    ListItem,
    ListItemText,
    IconButton,
    Button,
    Divider,
    Alert,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import {
    useBasket,
    useUpdateBasketItem,
    useRemoveItemFromBasket,
    useClearBasket,
} from "../../hooks/useBasket";
import { useNavigate } from "react-router-dom";

export default function BasketSummary() {
    const { data: basket } = useBasket();
    const updateMutation = useUpdateBasketItem();
    const removeMutation = useRemoveItemFromBasket();
    const clearMutation = useClearBasket();
    const navigate = useNavigate();

    if (!basket || basket.items.length === 0) {
        return (
            <Card>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        Your Basket
                    </Typography>
                    <Typography color="text.secondary">
                        Your basket is empty
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    // Check for unavailable items (Use Case #21)
    const unavailableItems = basket.items.filter(
        (item) => item.dishState !== "PUBLISHED"
    );

    const handleUpdateQuantity = (dishId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            removeMutation.mutate(dishId);
        } else {
            updateMutation.mutate({ dishId, data: { quantity: newQuantity } });
        }
    };

    const handleRemove = (dishId: string) => {
        removeMutation.mutate(dishId);
    };

    const handleClearBasket = () => {
        if (window.confirm("Are you sure you want to clear your basket?")) {
            clearMutation.mutate();
        }
    };

    const handleCheckout = () => {
        navigate("/customer/checkout");
    };

    return (
        <Card>
            <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="h6">Your Basket</Typography>
                    <Button
                        size="small"
                        color="error"
                        onClick={handleClearBasket}
                        disabled={clearMutation.isPending}
                    >
                        Clear All
                    </Button>
                </Box>

                {unavailableItems.length > 0 && (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                        Some items in your basket are no longer available
                    </Alert>
                )}

                <List>
                    {basket.items.map((item, index) => (
                        <Box key={item.dishId}>
                            <ListItem
                                secondaryAction={
                                    <IconButton
                                        edge="end"
                                        onClick={() => handleRemove(item.dishId)}
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                }
                            >
                                <ListItemText
                                    primary={
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <Typography>{item.dishName}</Typography>
                                            {item.dishState !== "PUBLISHED" && (
                                                <Typography
                                                    variant="caption"
                                                    color="error"
                                                    sx={{ fontWeight: "bold" }}
                                                >
                                                    UNAVAILABLE
                                                </Typography>
                                            )}
                                        </Box>
                                    }
                                    secondary={
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 2,
                                                mt: 1,
                                            }}
                                        >
                                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() =>
                                                        handleUpdateQuantity(
                                                            item.dishId,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    disabled={updateMutation.isPending}
                                                >
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <Typography sx={{ mx: 1 }}>
                                                    {item.quantity}
                                                </Typography>
                                                <IconButton
                                                    size="small"
                                                    onClick={() =>
                                                        handleUpdateQuantity(
                                                            item.dishId,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    disabled={updateMutation.isPending}
                                                >
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                            <Typography>
                                                €{item.pricePerItem.toFixed(2)} each
                                            </Typography>
                                            <Typography fontWeight="bold">
                                                €{item.totalPrice.toFixed(2)}
                                            </Typography>
                                        </Box>
                                    }
                                />
                            </ListItem>
                            {index < basket.items.length - 1 && <Divider />}
                        </Box>
                    ))}
                </List>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="h6">Total</Typography>
                    <Typography variant="h6">
                        €{basket.totalPrice.toFixed(2)}
                    </Typography>
                </Box>

                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handleCheckout}
                    disabled={
                        unavailableItems.length > 0 ||
                        basket.items.length === 0
                    }
                >
                    Proceed to Checkout
                </Button>

                {unavailableItems.length > 0 && (
                    <Typography
                        variant="caption"
                        color="error"
                        sx={{ display: "block", mt: 1, textAlign: "center" }}
                    >
                        Remove unavailable items to continue
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}