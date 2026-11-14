import { Injectable } from "@nestjs/common";
import { IInventoryRepository } from "../inventory.repository.js";
import { InjectRepository } from "@nestjs/typeorm";
import { InventoryStock } from "../../entities/inventory-stock.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class InventoryRepositoryImpl implements IInventoryRepository { 
    constructor(
        @InjectRepository(InventoryStock)
        private readonly inventoryRepository: Repository<InventoryStock>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: InventoryStock[]; total: number; page: number; lastPage: number }> {
        const [data, total] = await this.inventoryRepository.findAndCount({
            skip,
            take,
            relations: {
                product: true,
                warehouse: true
            },
            order: { id: 'ASC' },
        });

        return {
            data,
            total,
            page: Math.floor(skip / take) + 1,
            lastPage: Math.ceil(total / take) || 1,
        };
    }

    async findByWarehouseAndProduct(warehouseId: number, productId: number): Promise<InventoryStock | null> {
        return await this.inventoryRepository.findOne({
            where: { 
                warehouse: { id: warehouseId }, 
                product: { id: productId } 
            },
            relations: {
                product: true,
                warehouse: true,
            },
        });
    }

    async save(inventoryStock: InventoryStock): Promise<InventoryStock> {
        return await this.inventoryRepository.save(inventoryStock);
    }
}