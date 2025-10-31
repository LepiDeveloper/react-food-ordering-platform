export interface Address {
    street: string;
    number: string;
    city: string;
    postalCode: string;
    country: string;
}

export interface Restaurant {
    id: string;
    name: string;
    email: string;
    pictureUrl: string;
    cuisineType: string;
    address: Address;
    defaultPrepMinutes: number;
    openingHours: Record<string, string>;
    canAcceptOrders: boolean;
    currentStatus: string;
    isManualOverride: boolean;
}

export interface DishVersion {
    name: string;
    type: string;
    foodTags: string[];
    description: string;
    price: number;
    currency: string;
    pictureUrl: string;
}

export interface Dish {
    id: string;
    restaurantId: string;
    state: string;
    liveVersion: DishVersion;
    draftVersion: DishVersion | null;
    hasPendingChanges: boolean;
}

export type OrderStatus =
    | "PENDING"
    | "ACCEPTED"
    | "REJECTED"
    | "PREPARING"
    | "READY_FOR_PICKUP"
    | "PICKED_UP"
    | "DELIVERED"
    | "CANCELLED";

export interface OrderItem {
    dishId: string;
    dishName: string;
    quantity: number;
    pricePerItem: number;
}

export interface CustomerInfo {
    name: string;
    email: string;
    address: Address;
}

export interface Order {
    id: string;
    restaurantId: string;
    status: OrderStatus;
    customer: CustomerInfo;
    items: OrderItem[];
    totalPrice: number;
    orderTime: string;
    rejectionReason?: string;
    acceptedAt?: string;
    rejectedAt?: string;
    readyAt?: string;
    pickedUpAt?: string;
    deliveredAt?: string;
    courierId?: string;
    courierLatitude?: number;
    courierLongitude?: number;
    courierLocationUpdatedAt?: string;
}