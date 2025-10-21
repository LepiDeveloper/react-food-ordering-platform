import axios from "axios";
import type { CreateRestaurantRequest } from "../model/restaurant";

// Base API URL
const API_URL = "http://localhost:8080/restaurants";

// We pass the token from the component
export async function getRestaurantByOwner(ownerId: string, token: string) {
    try {
        const response = await axios.get(`${API_URL}/by-owner/${ownerId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 404) {
                return null;
            }
        }
        throw error;
    }
}

export async function createRestaurant(data: CreateRestaurantRequest, token: string) {
    const response = await axios.post(API_URL, data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
}
