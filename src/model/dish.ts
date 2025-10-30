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
    state: 'DRAFT' | 'PUBLISHED' | 'OUT_OF_STOCK' | 'UNPUBLISHED';
    liveVersion: DishVersion | null;
    draftVersion: DishVersion | null;
    hasPendingChanges: boolean;
}

export interface CreateDishRequest {
    restaurantId: string;
    name: string;
    type: string;
    foodTags: string[];
    description: string;
    price: number;
    pictureUrl: string;
}

export interface EditDishRequest {
    name: string;
    type: string;
    foodTags: string[];
    description: string;
    price: number;
    pictureUrl: string;
}

export const DISH_TYPES = [
    { value: 'STARTER', label: 'Starter' },
    { value: 'MAIN', label: 'Main Course' },
    { value: 'DESSERT', label: 'Dessert' },
];

export const FOOD_TAGS = [
    { value: 'LACTOSE_FREE', label: 'Lactose Free' },
    { value: 'GLUTEN_FREE', label: 'Gluten Free' },
    { value: 'VEGAN', label: 'Vegan' },
    { value: 'VEGETARIAN', label: 'Vegetarian' },
    { value: 'NUT_FREE', label: 'Nut Free' },
    { value: 'SPICY', label: 'Spicy' },
    { value: 'HALAL', label: 'Halal' },
    { value: 'KOSHER', label: 'Kosher' },
];

