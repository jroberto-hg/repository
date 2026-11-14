import { Sale } from "../entities/sale.entity.js";

export interface ISaleRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Sale[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Sale | null>;
    
    save(sale: Sale): Promise<Sale>;
}

export const SALE_REPOSITORY = Symbol('SALE_REPOSITORY');