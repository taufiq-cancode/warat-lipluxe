export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    shades?: { name: string; hex: string }[];
    isNew?: boolean;
}
