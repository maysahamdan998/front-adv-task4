export interface IProduct {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    images: string[]; 
    createdAt: string; 
}

export interface IProductResponse {
    products: IProduct[];
    total: number;
    skip: number;
    limit: number;
}