import axios from "axios";
import type { Order } from "../model/customer";

const API_URL = "http://localhost:8080/orders";

export async function getRestaurantOrders(
    restaurantId: string,
    token: string
): Promise<Order[]> {
    const response = await axios.get(`${API_URL}/restaurant/${restaurantId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function getPendingOrders(
    restaurantId: string,
    token: string
): Promise<Order[]> {
    const response = await axios.get(
        `${API_URL}/restaurant/${restaurantId}/pending`,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}

export async function getOrder(orderId: string, token: string): Promise<Order> {
    const response = await axios.get(`${API_URL}/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}

export async function acceptOrder(orderId: string, token: string): Promise<Order> {
    const response = await axios.post(
        `${API_URL}/${orderId}/accept`,
        null,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}

export async function rejectOrder(
    orderId: string,
    reason: string,
    token: string
): Promise<Order> {
    const response = await axios.post(
        `${API_URL}/${orderId}/reject`,
        { reason },
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}

export async function markOrderPreparing(
    orderId: string,
    token: string
): Promise<Order> {
    const response = await axios.post(
        `${API_URL}/${orderId}/preparing`,
        null,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}

export async function markOrderReady(
    orderId: string,
    token: string
): Promise<Order> {
    const response = await axios.post(
        `${API_URL}/${orderId}/ready`,
        null,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    return response.data;
}


