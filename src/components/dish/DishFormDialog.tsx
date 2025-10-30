import { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    OutlinedInput,
    Chip,
    Box,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { useCreateDish, useEditDish, useDish } from "../../hooks/useDishes";
import { DISH_TYPES, FOOD_TAGS } from "../../model/dish";
import type { CreateDishRequest, EditDishRequest } from "../../model/dish";

interface DishFormDialogProps {
    open: boolean;
    onClose: () => void;
    restaurantId?: string;
    dishId?: string;
}

export default function DishFormDialog({
                                           open,
                                           onClose,
                                           restaurantId,
                                           dishId,
                                       }: DishFormDialogProps) {
    const isEdit = !!dishId;
    const { data: existingDish } = useDish(dishId);
    const createMutation = useCreateDish();
    const editMutation = useEditDish();

    const [form, setForm] = useState({
        name: "",
        type: "",
        foodTags: [] as string[],
        description: "",
        price: 0,
        pictureUrl: "",
    });

    // Load existing dish data when editing
    useEffect(() => {
        if (existingDish) {
            const version = existingDish.draftVersion || existingDish.liveVersion;
            if (version) {
                setForm({
                    name: version.name,
                    type: version.type,
                    foodTags: version.foodTags,
                    description: version.description,
                    price: version.price,
                    pictureUrl: version.pictureUrl,
                });
            }
        }
    }, [existingDish]);

    const handleChange = <K extends keyof typeof form>(
        field: K,
        value: typeof form[K]
    ) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleTagsChange = (event: SelectChangeEvent<string[]>) => {
        const value = event.target.value;
        setForm((prev) => ({
            ...prev,
            foodTags: typeof value === "string" ? value.split(",") : value,
        }));
    };

    const handleSubmit = () => {
        if (isEdit && dishId) {
            const editData: EditDishRequest = {
                name: form.name,
                type: form.type,
                foodTags: form.foodTags,
                description: form.description,
                price: form.price,
                pictureUrl: form.pictureUrl,
            };
            editMutation.mutate(
                { dishId, data: editData },
                {
                    onSuccess: () => {
                        onClose();
                        resetForm();
                    },
                }
            );
        } else if (restaurantId) {
            const createData: CreateDishRequest = {
                restaurantId,
                ...form,
            };
            createMutation.mutate(createData, {
                onSuccess: () => {
                    onClose();
                    resetForm();
                },
            });
        }
    };

    const resetForm = () => {
        setForm({
            name: "",
            type: "",
            foodTags: [],
            description: "",
            price: 0,
            pictureUrl: "",
        });
    };

    const isValid =
        form.name.trim().length > 0 &&
        form.type.trim().length > 0 &&
        form.price > 0;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>{isEdit ? "Edit Dish" : "Create New Dish"}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
                    <TextField
                        label="Dish Name"
                        fullWidth
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                    />

                    <TextField
                        select
                        label="Type"
                        fullWidth
                        value={form.type}
                        onChange={(e) => handleChange("type", e.target.value)}
                    >
                        {DISH_TYPES.map((type) => (
                            <MenuItem key={type.value} value={type.value}>
                                {type.label}
                            </MenuItem>
                        ))}
                    </TextField>

                    <FormControl fullWidth>
                        <InputLabel>Food Tags</InputLabel>
                        <Select
                            multiple
                            value={form.foodTags}
                            onChange={handleTagsChange}
                            input={<OutlinedInput label="Food Tags" />}
                            renderValue={(selected) => (
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                    {selected.map((value) => (
                                        <Chip key={value} label={value} size="small" />
                                    ))}
                                </Box>
                            )}
                        >
                            {FOOD_TAGS.map((tag) => (
                                <MenuItem key={tag.value} value={tag.value}>
                                    {tag.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={3}
                        value={form.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                    />

                    <TextField
                        label="Price (€)"
                        type="number"
                        fullWidth
                        value={form.price}
                        onChange={(e) => handleChange("price", Number(e.target.value))}
                        inputProps={{ step: "0.01", min: "0" }}
                    />

                    <TextField
                        label="Picture URL"
                        fullWidth
                        value={form.pictureUrl}
                        onChange={(e) => handleChange("pictureUrl", e.target.value)}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={!isValid || createMutation.isPending || editMutation.isPending}
                >
                    {isEdit ? "Save Changes" : "Create Dish"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}