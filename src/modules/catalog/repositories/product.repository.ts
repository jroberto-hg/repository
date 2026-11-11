import { Product } from "../entities/product.entity.js";

export interface IProductRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Product[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Product | null>;

    findBySku(sku: string): Promise<Product | null>;
    
    save(product: Product): Promise<Product>;

    delete(id: number): Promise<void>;
}

export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');