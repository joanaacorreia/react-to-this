export interface Rating {
    rate: number;
    count: number;
}

export interface Product {
    id: number | string;
    title?: string;
    name?: string;
    price: number;
    description?: string;
    category?: string;
    image: string;
    rating?: Rating;
}