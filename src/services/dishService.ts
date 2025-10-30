import axios from "axios";
import type { CreateDishRequest, EditDishRequest, Dish } from "../model/dish";

const API_URL = "http://localhost:8080/dishes";

export async function getDishById(dishId: string, token: string): Promise<Dish> {
    const response = await axios.get(`${API_URL}/${dishId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

// Updated to include drafts and out-of-stock
// Updated to use the new endpoint that returns ALL dishes
export async function getDishesByRestaurant(
    restaurantId: string,
    token: string
): Promise<Dish[]> {
    const response = await axios.get(`${API_URL}/restaurant/${restaurantId}/all`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function createDish(
    data: CreateDishRequest,
    token: string
): Promise<Dish> {
    const response = await axios.post(API_URL, data, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function editDish(
    dishId: string,
    data: EditDishRequest,
    token: string
): Promise<Dish> {
    const response = await axios.put(`${API_URL}/${dishId}`, data, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function publishDish(dishId: string, token: string): Promise<Dish> {
    const response = await axios.post(`${API_URL}/${dishId}/publish`, null, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function unpublishDish(dishId: string, token: string): Promise<Dish> {
    const response = await axios.post(`${API_URL}/${dishId}/unpublish`, null, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function markOutOfStock(dishId: string, token: string): Promise<Dish> {
    const response = await axios.post(
        `${API_URL}/${dishId}/mark-out-of-stock`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
}

export async function markInStock(dishId: string, token: string): Promise<Dish> {
    const response = await axios.post(
        `${API_URL}/${dishId}/mark-in-stock`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
}

export async function applyAllPendingChanges(
    restaurantId: string,
    token: string
): Promise<{ totalApplied: number; modifiedDishIds: string[]; message: string }> {
    const response = await axios.post(
        `${API_URL}/restaurants/${restaurantId}/apply-pending`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
}

export async function schedulePendingChanges(
    restaurantId: string,
    scheduledTime: string,
    token: string
): Promise<any> {
    const response = await axios.post(
        `${API_URL}/restaurants/${restaurantId}/schedule-pending`,
        { scheduledTime },
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
}
