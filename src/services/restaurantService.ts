
import axios from "axios";

const API_URL = "http://localhost:8080/restaurants";

export async function getRestaurantByOwner(ownerId: string) {
    try {
        const response = await axios.get(`${API_URL}/by-owner/${ownerId}`);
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




