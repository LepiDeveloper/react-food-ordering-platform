
export interface OpeningHours {
    [day: string]: string;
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


