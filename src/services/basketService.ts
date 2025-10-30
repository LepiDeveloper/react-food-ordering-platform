
import axios from "axios";
import type {
    Basket,
    AddItemToBasketRequest,
    UpdateBasketItemRequest,
    BasketValidationResponse,
    CheckoutRequest
} from "../model/basket";
import type { Order } from "../model/customer";

const API_URL = "http://localhost:8080/basket";

export async function getBasket(customerId: string): Promise<Basket | null> {
    try {
        const response = await axios.get(`${API_URL}/${customerId}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 204) {
            return null; // No basket exists
        }
        throw error;
    }
}

export async function addItemToBasket(
    customerId: string,
    data: AddItemToBasketRequest
): Promise<Basket> {
    const response = await axios.post(`${API_URL}/${customerId}/items`, data);
    return response.data;
}

export async function updateBasketItem(
    customerId: string,
    dishId: string,
    data: UpdateBasketItemRequest
): Promise<Basket> {
    const response = await axios.put(
        `${API_URL}/${customerId}/items/${dishId}`,
        data
    );
    return response.data;
}

export async function removeItemFromBasket(
    customerId: string,
    dishId: string
): Promise<Basket> {
    const response = await axios.delete(
        `${API_URL}/${customerId}/items/${dishId}`
    );
    return response.data;
}

export async function clearBasket(customerId: string): Promise<void> {
    await axios.delete(`${API_URL}/${customerId}`);
}

export async function validateBasket(
    customerId: string
): Promise<BasketValidationResponse> {
    const response = await axios.get(`${API_URL}/${customerId}/validate`);
    return response.data;
}

export async function checkoutBasket(
    customerId: string,
    checkoutData: CheckoutRequest
): Promise<Order> {
    const response = await axios.post(
        `${API_URL}/${customerId}/checkout`,
        checkoutData
    );
    return response.data;
}

