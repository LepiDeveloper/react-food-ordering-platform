import { useState } from "react";
import {
    Box,
    Button,
    Grid,
    Typography,
    Tabs,
    Tab,
    Alert,
    Snackbar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useRestaurant } from "../hooks/useRestaurant";
import {
    useDishes,
    useApplyAllPendingChanges,
    useSchedulePendingChanges,
} from "../hooks/useDishes";
import DishFormDialog from "../components/dish/DishFormDialog";
import DishCard from "../components/dish/DishCard";

export default function DishManagementPage() {
    const { data: restaurant } = useRestaurant();
    const { data: dishes = [], isLoading } = useDishes(restaurant?.id);

    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const [editDishId, setEditDishId] = useState<string | null>(null);
    const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
    const [scheduledTime, setScheduledTime] = useState("");
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success" as "success" | "error",
    });

    const [tab, setTab] = useState("ALL");

    const applyAllMutation = useApplyAllPendingChanges();
    const scheduleMutation = useSchedulePendingChanges();

    const pendingChangesCount = dishes.filter((d) => d.hasPendingChanges).length;

    const handleApplyAll = () => {
        if (!restaurant?.id) return;

        applyAllMutation.mutate(restaurant.id, {
            onSuccess: (data) => {
                setSnackbar({ open: true, message: data.message, severity: "success" });
            },
            onError: () => {
                setSnackbar({ open: true, message: "Failed to apply changes", severity: "error" });
            },
        });
    };

    const handleSchedule = () => {
        if (!restaurant?.id || !scheduledTime) return;

        scheduleMutation.mutate(
            { restaurantId: restaurant.id, scheduledTime },
            {
                onSuccess: () => {
                    setSnackbar({
                        open: true,
                        message: "Changes scheduled successfully",
                        severity: "success",
                    });
                    setScheduleDialogOpen(false);
                    setScheduledTime("");
                },
                onError: () => {
                    setSnackbar({
                        open: true,
                        message: "Failed to schedule changes",
                        severity: "error",
                    });
                },
            }
        );
    };

    const filteredDishes = dishes.filter((dish) => {
        switch (tab) {
            case "ALL":
                return true;
            case "PUBLISHED":
                return dish.state === "PUBLISHED";
            case "DRAFT":
                return dish.state === "UNPUBLISHED" || dish.state === "DRAFT" || dish.hasPendingChanges;
            case "OUT_OF_STOCK":
                return dish.state === "OUT_OF_STOCK";
            default:
                return true;
        }
    });

    console.log("All dishes:", dishes.map(d => ({ id: d.id, name: d.liveVersion?.name || d.draftVersion?.name, state: d.state })));
    console.log("Current tab:", tab);
    console.log("Filtered dishes:", filteredDishes.map(d => ({ id: d.id, name: d.liveVersion?.name || d.draftVersion?.name, state: d.state })));

    if (isLoading) return <div>Loading dishes...</div>;

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4">Manage Dishes</Typography>
                <Box sx={{ display: "flex", gap: 2 }}>
                    {pendingChangesCount > 0 && (
                        <>
                            <Button variant="outlined" onClick={() => setScheduleDialogOpen(true)}>
                                Schedule {pendingChangesCount} Changes
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleApplyAll}
                                disabled={applyAllMutation.isPending}
                            >
                                Apply All Changes
                            </Button>
                        </>
                    )}
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setCreateDialogOpen(true)}
                    >
                        Create Dish
                    </Button>
                </Box>
            </Box>

            {pendingChangesCount > 0 && (
                <Alert severity="info" sx={{ mb: 3 }}>
                    You have {pendingChangesCount} dish(es) with pending changes
                </Alert>
            )}

            {/* Tabs */}
            <Tabs value={tab} onChange={(_, value) => setTab(value)} sx={{ mb: 3 }}>
                <Tab label="All" value="ALL" />
                <Tab label="Published" value="PUBLISHED" />
                <Tab label="Draft / Unpublished" value="DRAFT" />
                <Tab label="Out of Stock" value="OUT_OF_STOCK" />
            </Tabs>

            <Grid container spacing={3}>
                {filteredDishes.length === 0 ? (
                    <Typography variant="body1" sx={{ p: 2 }}>
                        No dishes in this category
                    </Typography>
                ) : (
                    filteredDishes.map((dish) => (
                        <Grid size={12} key={dish.id}>
                            <DishCard
                                dish={dish}
                                onEdit={() => setEditDishId(dish.id)}
                            />
                        </Grid>
                    ))
                )}
            </Grid>

            {/* Create Dialog */}
            <DishFormDialog
                open={createDialogOpen}
                onClose={() => setCreateDialogOpen(false)}
                restaurantId={restaurant?.id}
            />

            {/* Edit Dialog */}
            {editDishId && (
                <DishFormDialog
                    open={true}
                    onClose={() => setEditDishId(null)}
                    restaurantId={restaurant?.id}
                    dishId={editDishId}
                />
            )}

            {/* Schedule Dialog */}
            <Dialog open={scheduleDialogOpen} onClose={() => setScheduleDialogOpen(false)}>
                <DialogTitle>Schedule Pending Changes</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Scheduled Time"
                        type="datetime-local"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        sx={{ mt: 2 }}
                        InputLabelProps={{ shrink: true }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setScheduleDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleSchedule}
                        variant="contained"
                        disabled={!scheduledTime || scheduleMutation.isPending}
                    >
                        Schedule
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
            </Snackbar>
        </Box>
    );
}
