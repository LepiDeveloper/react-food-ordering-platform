

import { useState } from "react";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import { Grid } from "@mui/material"
import type { CreateRestaurantRequest} from "../../model/restaurant";
import { useNavigate } from "react-router-dom";
import { useCreateRestaurant } from "../../hooks/useCreateRestaurant";


// Static cuisine types (formatted for UI)
const CUISINE_TYPES = [
    { value: "ITALIAN", label: "Italian" },
    { value: "FRENCH", label: "French" },
    { value: "JAPANESE", label: "Japanese" },
    { value: "BOSNIAN", label: "Bosnian" },
    { value: "OTHER", label: "Other" },
];

const DAYS = [
    "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY",
    "FRIDAY", "SATURDAY", "SUNDAY"
];

export default function RestaurantCreateForm() {
    const [form, setForm] = useState<CreateRestaurantRequest>({
        name: "",
        email: "",
        pictureUrl: "",
        cuisineType: "",
        street: "",
        number: "",
        city: "",
        postalCode: "",
        country: "",
        defaultPrepMinutes: 0,
        openingHours: {},
    });

    const handleChange = <K extends keyof CreateRestaurantRequest>(field: K,
        value: CreateRestaurantRequest[K]
    ) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleOpeningHoursChange = (day: string, value: string) => {
        setForm((prev) => ({
            ...prev,
            openingHours: { ...prev.openingHours, [day]: value },
        }));
    };

    const navigate = useNavigate();
    const { mutate, isPending} = useCreateRestaurant();

// inside handleSubmit:
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutate(form, {
            onSuccess: () => navigate("/owner/dashboard"),
        });
    };


    const isValid = () =>
        form.name.trim().length > 0 &&
        form.email.trim().length > 0 &&
        form.street.trim().length > 0 &&
        form.number.trim().length > 0 &&
        form.city.trim().length > 0 &&
        form.postalCode.trim().length > 0 &&
        form.country.trim().length > 0 &&
        form.cuisineType.trim().length > 0 &&
        form.defaultPrepMinutes > 0;

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3, maxWidth: 800 }}>
            <Typography variant="h4" gutterBottom>
                Create Your Restaurant
            </Typography>

            <Grid container spacing={2}>
                {/* Basic Info */}
                <Grid size={12}>
                    <TextField
                        label="Restaurant Name"
                        fullWidth
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                    />
                </Grid>

                <Grid size={12}>
                    <TextField
                        label="Contact Email"
                        fullWidth
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                    />
                </Grid>

                <Grid size={12}>
                    <TextField
                        label="Picture URL"
                        fullWidth
                        value={form.pictureUrl}
                        onChange={(e) => handleChange("pictureUrl", e.target.value)}
                    />
                </Grid>

                {/* Address */}
                <Grid size={8}>
                    <TextField
                        label="Street"
                        fullWidth
                        value={form.street}
                        onChange={(e) => handleChange("street", e.target.value)}
                    />
                </Grid>

                <Grid size={4}>
                    <TextField
                        label="Number"
                        fullWidth
                        value={form.number}
                        onChange={(e) => handleChange("number", e.target.value)}
                    />
                </Grid>

                <Grid size={6}>
                    <TextField
                        label="Postal Code"
                        fullWidth
                        value={form.postalCode}
                        onChange={(e) => handleChange("postalCode", e.target.value)}
                    />
                </Grid>

                <Grid size={6}>
                    <TextField
                        label="City"
                        fullWidth
                        value={form.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                    />
                </Grid>

                <Grid size={12}>
                    <TextField
                        label="Country"
                        fullWidth
                        value={form.country}
                        onChange={(e) => handleChange("country", e.target.value)}
                    />
                </Grid>

                {/* Details */}
                <Grid size={6}>
                    <TextField
                        select
                        label="Cuisine Type"
                        fullWidth
                        value={form.cuisineType}
                        onChange={(e) => handleChange("cuisineType", e.target.value)}
                    >
                        {CUISINE_TYPES.map((c) => (
                            <MenuItem key={c.value} value={c.value}>
                                {c.label}
                            </MenuItem>
                        ))}
                    </TextField>
                </Grid>

                <Grid size={6}>
                    <TextField
                        type="number"
                        label="Default Prep Time (minutes)"
                        fullWidth
                        value={form.defaultPrepMinutes}
                        onChange={(e) =>
                            handleChange("defaultPrepMinutes", Number(e.target.value))
                        }
                    />
                </Grid>

                {/* Opening Hours */}
                <Grid size={12}>
                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Opening Hours
                    </Typography>
                </Grid>

                {DAYS.map((day) => (
                    <Grid size={12} key={day}>
                        <TextField
                            fullWidth
                            label={day}
                            placeholder="09:00-18:00 or leave blank for closed"
                            value={form.openingHours[day] || ""}
                            onChange={(e) => handleOpeningHoursChange(day, e.target.value)}
                        />
                    </Grid>
                ))}

                {/* Submit */}
                <Grid size={12}>
                    <Button
                        variant="contained"
                        type="submit"
                        disabled={!isValid() || isPending}
                    >
                        {isPending ? "Creating..." : "Create Restaurant"}
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
}



