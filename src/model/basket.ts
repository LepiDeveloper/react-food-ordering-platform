
export interface BasketItem {
    dishId: string;
    dishName: string;
    quantity: number;
    pricePerItem: number;
    totalPrice: number;
    dishState: string;
}

export interface Basket {
    id: string;
    customerId: string;
    restaurantId: string;
    items: BasketItem[];
    totalPrice: number;
    totalItems: number;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface AddItemToBasketRequest {
    restaurantId: string;
    dishId: string;
    dishName: string;
    quantity: number;
    pricePerItem: number;
}

export interface UpdateBasketItemRequest {
    quantity: number;
}

export interface BasketValidationResponse {
    valid: boolean;
    errors: string[];
}

export interface CheckoutRequest {
    customerInfo: {
        name: string;
        email: string;
        deliveryAddress: {
            street: string;
            number: string;
            city: string;
            postalCode: string;
            country: string;
        };
    };
}



