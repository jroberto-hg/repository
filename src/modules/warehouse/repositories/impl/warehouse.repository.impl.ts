import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Warehouse } from "../../entities/warehouse.entity.js";
import { Repository } from "typeorm";
import { IWarehouseRepository } from "../warehouse.repository.js";

@Injectable()
export class WarehouseRepositoryImpl implements IWarehouseRepository {
    constructor(
    @InjectRepository(Warehouse)
    private readonly warehouseRepository: Repository<Warehouse>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Warehouse[]; total: number; page: number; lastPage: number }> {
        const [data, total] = await this.warehouseRepository.findAndCount({
            skip,
            take,
            order: { name: 'ASC' },
        });

        return {
            data,
            total,
            page: Math.floor(skip / take) + 1,
            lastPage: Math.ceil(total / take) || 1,
        };
    }

    async findById(id: number): Promise<Warehouse | null> {
        return this.warehouseRepository.findOne({ where: { id } });
    }

    async save(warehouse: Warehouse): Promise<Warehouse> {
        return this.warehouseRepository.save(warehouse);
    }
}