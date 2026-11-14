import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InventoryStock } from './entities/inventory-stock.entity.js';
import { INVENTORY_REPOSITORY } from './repositories/inventory.repository.js';
import type { IInventoryRepository } from "./repositories/inventory.repository.js"; 

@Injectable()
export class InventoryService {
    constructor(
        @Inject(INVENTORY_REPOSITORY)
        private readonly inventoryRepository: IInventoryRepository,
    ) { }

    async findAll(page: number = 1, limit: number = 10): Promise<{ data: InventoryStock[]; total: number; page: number; lastPage: number }> {
        const skip = (page - 1) * limit;
        return this.inventoryRepository.findAllPaginated(skip, limit);
    }

    async getStockByWarehouseAndProduct(warehouseId: number, productId: number): Promise<InventoryStock> {
        const stock = await this.inventoryRepository.findByWarehouseAndProduct(warehouseId, productId);
        if (!stock) {
            throw new NotFoundException(`No se encontró registro de stock para el producto con ID ${productId} en el almacén con ID ${warehouseId}.`);
        }

        return stock;
    }
}