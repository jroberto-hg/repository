import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Transfer } from "../../entities/transfer.entity.js";
import { TransferRepository } from "../transfer.repository.js";

@Injectable()
export class TransferTypeOrmRepository implements TransferRepository { 
    constructor(
        @InjectRepository(Transfer)
        private readonly repository: Repository<Transfer>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Transfer[]; total: number; page: number; lastPage: number }> {
        const [data, total] = await this.repository.findAndCount({
            skip,
            take,
            relations: {
                origin_warehouse: true,
                destination_warehouse: true,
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

    async findById(id: number): Promise<Transfer | null> {
        return await this.repository.findOne({
            where: { id },
            relations: {
                origin_warehouse: true,
                destination_warehouse: true,
                details: {
                    product: true,
                },
            },
        });
    }

    async save(transfer: Transfer): Promise<Transfer> {
        return await this.repository.save(transfer);
    }
}