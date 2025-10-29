import { Box, TextField, MenuItem, Chip, FormControl, InputLabel, Select, OutlinedInput } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { useState, useEffect, useRef } from "react";


const CUISINE_TYPES = ["ITALIAN", "FRENCH", "JAPANESE", "BOSNIAN", "OTHER"];
const PRICE_RANGES = ["CHEAP", "REGULAR", "EXPENSIVE", "PREMIUM"];

interface RestaurantFiltersProps {
    onFilterChange: (filters: RestaurantFilterState) => void;
}

export interface RestaurantFilterState {
    cuisineTypes: string[];
    priceRanges: string[];
    maxDistanceKm?: number;
    maxDeliveryTimeMinutes?: number;
    latitude?: number;
    longitude?: number;
}

export default function RestaurantFilters({ onFilterChange }: RestaurantFiltersProps) {
    const [filters, setFilters] = useState<RestaurantFilterState>({
        cuisineTypes: [],
        priceRanges: [],
    });

    // Local state for text inputs to avoid immediate updates
    const [localDistance, setLocalDistance] = useState<string>("");
    const [localDeliveryTime, setLocalDeliveryTime] = useState<string>("");

    // Debounce timer ref
    // Debounce timer ref
    const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Debounced filter change
    const debouncedFilterChange = (newFilters: RestaurantFilterState) => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            onFilterChange(newFilters);
        }, 500); // Wait 500ms after user stops typing
    };

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, []);

    const handleCuisineChange = (event: SelectChangeEvent<string[]>) => {
        const value = event.target.value as string[];
        const newFilters = { ...filters, cuisineTypes: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handlePriceChange = (event: SelectChangeEvent<string[]>) => {
        const value = event.target.value as string[];
        const newFilters = { ...filters, priceRanges: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleDistanceChange = (value: string) => {
        setLocalDistance(value);
        const distance = value ? Number(value) : undefined;
        const newFilters = { ...filters, maxDistanceKm: distance };
        setFilters(newFilters);
        debouncedFilterChange(newFilters);
    };

    const handleDeliveryTimeChange = (value: string) => {
        setLocalDeliveryTime(value);
        const time = value ? Number(value) : undefined;
        const newFilters = { ...filters, maxDeliveryTimeMinutes: time };
        setFilters(newFilters);
        debouncedFilterChange(newFilters);
    };

    const handleLocationRequest = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const newFilters = {
                    ...filters,
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                setFilters(newFilters);
                onFilterChange(newFilters);
            });
        }
    };

    return (
        <Box sx={{ mb: 4, p: 3, backgroundColor: "#f5f5f5", borderRadius: 2 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                <FormControl sx={{ minWidth: 200 }}>
                    <InputLabel>Cuisine Type</InputLabel>
                    <Select
                        multiple
                        value={filters.cuisineTypes}
                        onChange={handleCuisineChange}
                        input={<OutlinedInput label="Cuisine Type" />}
                        renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {selected.map((value) => (
                                    <Chip key={value} label={value} size="small" />
                                ))}
                            </Box>
                        )}
                    >
                        {CUISINE_TYPES.map((type) => (
                            <MenuItem key={type} value={type}>
                                {type}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 200 }}>
                    <InputLabel>Price Range</InputLabel>
                    <Select
                        multiple
                        value={filters.priceRanges}
                        onChange={handlePriceChange}
                        input={<OutlinedInput label="Price Range" />}
                        renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {selected.map((value) => (
                                    <Chip key={value} label={value} size="small" />
                                ))}
                            </Box>
                        )}
                    >
                        {PRICE_RANGES.map((range) => (
                            <MenuItem key={range} value={range}>
                                {range} {range === "CHEAP" && "(€)"}
                                {range === "REGULAR" && "(€€)"}
                                {range === "EXPENSIVE" && "(€€€)"}
                                {range === "PREMIUM" && "(€€€€)"}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    type="number"
                    label="Max Distance (km)"
                    sx={{ minWidth: 150 }}
                    value={localDistance}
                    onChange={(e) => handleDistanceChange(e.target.value)}
                    InputProps={{ inputProps: { min: 0 } }}
                />

                <TextField
                    type="number"
                    label="Max Delivery Time (min)"
                    sx={{ minWidth: 180 }}
                    value={localDeliveryTime}
                    onChange={(e) => handleDeliveryTimeChange(e.target.value)}
                    InputProps={{ inputProps: { min: 0 } }}
                />

                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Chip
                        label={filters.latitude ? "📍 Location Set" : "📍 Use My Location"}
                        onClick={handleLocationRequest}
                        color={filters.latitude ? "success" : "default"}
                        sx={{ cursor: "pointer" }}
                    />
                </Box>
            </Box>
        </Box>
    );
}