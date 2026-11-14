import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Purchase } from "../../entities/purchase.entity.js";
import { IPurchaseRepository } from "../purchase.repository.js";

@Injectable()
export class PurchaseRepositoryImpl implements IPurchaseRepository {
    constructor(
        @InjectRepository(Purchase)
        private readonly purcharseRepository: Repository<Purchase>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Purchase[]; total: number; page: number; lastPage: number }> {
        const [data, total] = await this.purcharseRepository.findAndCount({
            skip,
            take,
            relations: {
                details: {
                    product: true,
                },
                supplier: true,
            },
            order: { created_at: 'DESC' },
        });

        return {
            data,
            total,
            page: Math.floor(skip / take) + 1,
            lastPage: Math.ceil(total / take) || 1,
        };
    }
    
    async findById(id: number): Promise<Purchase | null> {
        return this.purcharseRepository.findOne({
            where: { id },
            relations: {
                details: {
                    product: true,
                },
                supplier: true,
            },
        });
    }

    async save(supplier: Purchase): Promise<Purchase> {
        return this.purcharseRepository.save(supplier);
    } 
}