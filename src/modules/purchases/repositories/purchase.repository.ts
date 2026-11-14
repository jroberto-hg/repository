import { Purchase } from "../entities/purchase.entity.js";

export interface IPurchaseRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Purchase[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Purchase | null>;

    save(supplier: Purchase): Promise<Purchase>;
}

export const PURCHASE_REPOSITORY = Symbol('PURCHASE_REPOSITORY');