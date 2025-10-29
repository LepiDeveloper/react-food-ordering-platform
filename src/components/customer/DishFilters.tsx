import { Box, Chip, FormControl, InputLabel, Select, OutlinedInput, MenuItem } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { useState } from "react";
import { DISH_TYPES, FOOD_TAGS, SORT_OPTIONS } from "../../constants/filterConstants";

interface DishFiltersProps {
    onFilterChange: (filters: DishFilterState) => void;
}

export interface DishFilterState {
    dishTypes: string[];
    foodTags: string[];
    sortBy: string;
    ascending: boolean;
}

export function DishFilters({ onFilterChange }: DishFiltersProps) {
    const [filters, setFilters] = useState<DishFilterState>({
        dishTypes: [],
        foodTags: [],
        sortBy: "NAME",
        ascending: true,
    });

    const handleTypeChange = (event: SelectChangeEvent<string[]>) => {
        const value = event.target.value as string[];
        const newFilters = { ...filters, dishTypes: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleTagChange = (event: SelectChangeEvent<string[]>) => {
        const value = event.target.value as string[];
        const newFilters = { ...filters, foodTags: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleSortChange = (event: SelectChangeEvent<string>) => {
        const newFilters = { ...filters, sortBy: event.target.value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const toggleSortOrder = () => {
        const newFilters = { ...filters, ascending: !filters.ascending };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    return (
        <Box sx={{ mb: 3, p: 2, backgroundColor: "#f5f5f5", borderRadius: 2 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                <FormControl sx={{ minWidth: 200 }}>
                    <InputLabel>Dish Type</InputLabel>
                    <Select
                        multiple
                        value={filters.dishTypes}
                        onChange={handleTypeChange}
                        input={<OutlinedInput label="Dish Type" />}
                        renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {selected.map((value) => (
                                    <Chip key={value} label={value} size="small" />
                                ))}
                            </Box>
                        )}
                    >
                        {DISH_TYPES.map((type) => (
                            <MenuItem key={type} value={type}>
                                {type}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 250 }}>
                    <InputLabel>Dietary Tags</InputLabel>
                    <Select
                        multiple
                        value={filters.foodTags}
                        onChange={handleTagChange}
                        input={<OutlinedInput label="Dietary Tags" />}
                        renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {selected.map((value) => (
                                    <Chip key={value} label={value.replace("_", " ")} size="small" />
                                ))}
                            </Box>
                        )}
                    >
                        {FOOD_TAGS.map((tag) => (
                            <MenuItem key={tag} value={tag}>
                                {tag.replace("_", " ")}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 150 }}>
                    <InputLabel>Sort By</InputLabel>
                    <Select
                        value={filters.sortBy}
                        onChange={handleSortChange}
                        label="Sort By"
                    >
                        {SORT_OPTIONS.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Chip
                    label={filters.ascending ? "↑ Ascending" : "↓ Descending"}
                    onClick={toggleSortOrder}
                    color="primary"
                    sx={{ cursor: "pointer" }}
                />
            </Box>
        </Box>
    );
}