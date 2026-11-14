import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Sale } from '../../entities/sale.entity.js';
import { ISaleRepository } from '../sale.repository.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class SaleRepositoryImpl implements ISaleRepository {
    constructor(
        @InjectRepository(Sale)
        private readonly repository: Repository<Sale>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Sale[]; total: number; page: number; lastPage: number }> {
        const [data, total] = await this.repository.findAndCount({
            skip,
            take,
            relations: {
                customer: true,
                details: {
                    product: true,
                },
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

    async findById(id: number): Promise<Sale | null> {
        return await this.repository.findOne({ 
            where: { id },
            relations: {
                customer: true,
                details: {
                    product: true,
                },
            }, 
        });
    }

    async save(sale: Sale): Promise<Sale> {
        return await this.repository.save(sale);
    }
}