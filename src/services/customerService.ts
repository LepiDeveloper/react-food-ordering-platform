import axios from "axios";
import type { Restaurant, Dish } from "../model/customer";

const API_URL = "http://localhost:8080";

export interface RestaurantFilterParams {
    cuisineTypes?: string[];
    priceRanges?: string[];
    latitude?: number;
    longitude?: number;
    maxDistanceKm?: number;
    maxDeliveryTimeMinutes?: number;
}

export interface DishFilterParams {
    dishTypes?: string[];
    foodTags?: string[];
    sortBy?: string;
    ascending?: boolean;
}

export async function getAllRestaurants(): Promise<Restaurant[]> {
    const response = await axios.get(`${API_URL}/restaurants`);
    return response.data;
}

export async function getFilteredRestaurants(filters: RestaurantFilterParams): Promise<any[]> {
    const params = new URLSearchParams();

    if (filters.cuisineTypes && filters.cuisineTypes.length > 0) {
        filters.cuisineTypes.forEach(type => params.append("cuisineTypes", type));
    }

    if (filters.priceRanges && filters.priceRanges.length > 0) {
        filters.priceRanges.forEach(range => params.append("priceRanges", range));
    }

    if (filters.latitude !== undefined) {
        params.append("latitude", filters.latitude.toString());
    }

    if (filters.longitude !== undefined) {
        params.append("longitude", filters.longitude.toString());
    }

    if (filters.maxDistanceKm !== undefined) {
        params.append("maxDistanceKm", filters.maxDistanceKm.toString());
    }

    if (filters.maxDeliveryTimeMinutes !== undefined) {
        params.append("maxDeliveryTimeMinutes", filters.maxDeliveryTimeMinutes.toString());
    }

    const response = await axios.get(`${API_URL}/restaurants/filter?${params.toString()}`);
    return response.data;
}

export async function getRestaurantById(restaurantId: string): Promise<Restaurant> {
    const response = await axios.get(`${API_URL}/restaurants/${restaurantId}`);
    return response.data;
}

export async function getDishesByRestaurant(restaurantId: string): Promise<Dish[]> {
    const response = await axios.get(`${API_URL}/dishes/restaurant/${restaurantId}`);
    return response.data;
}

export async function getFilteredDishes(
    restaurantId: string,
    filters: DishFilterParams
): Promise<Dish[]> {
    const params = new URLSearchParams();

    if (filters.dishTypes && filters.dishTypes.length > 0) {
        filters.dishTypes.forEach(type => params.append("dishTypes", type));
    }

    if (filters.foodTags && filters.foodTags.length > 0) {
        filters.foodTags.forEach(tag => params.append("foodTags", tag));
    }

    if (filters.sortBy) {
        params.append("sortBy", filters.sortBy);
    }

    if (filters.ascending !== undefined) {
        params.append("ascending", filters.ascending.toString());
    }

    const response = await axios.get(
        `${API_URL}/dishes/restaurant/${restaurantId}/filter?${params.toString()}`
    );
    return response.data;
}