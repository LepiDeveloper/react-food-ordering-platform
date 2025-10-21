
// src/model/restaurant.ts

export interface OpeningHours {
    [day: string]: string; // e.g. "MONDAY": "09:00-18:00"
}

export interface CreateRestaurantRequest {
    name: string;
    email: string;
    pictureUrl: string;
    cuisineType: string;
    street: string;
    number: string;
    city: string;
    postalCode: string;
    country: string;
    defaultPrepMinutes: number;
    openingHours: OpeningHours;
}


