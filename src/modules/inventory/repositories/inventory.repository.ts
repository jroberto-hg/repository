import { InventoryStock } from "../entities/inventory-stock.entity.js";

export interface IInventoryRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: InventoryStock[]; total: number; page: number; lastPage: number }>;
    
    findByWarehouseAndProduct(warehouseId: number, productId: number): Promise<InventoryStock | null>;

    save(inventoryStock: InventoryStock): Promise<InventoryStock>;
}

export const INVENTORY_REPOSITORY = Symbol('INVENTORY_REPOSITORY');