import { Warehouse } from "../entities/warehouse.entity.js";

export interface IWarehouseRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Warehouse[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Warehouse | null>;

    save(warehouse: Warehouse): Promise<Warehouse>;
}

export const WAREHOUSE_REPOSITORY = Symbol('WAREHOUSE_REPOSITORY');