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