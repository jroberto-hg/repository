import { Injectable } from "@nestjs/common";
import { IQuotationRepository } from "../quotation.repository.js";
import { Quotation } from "../../entities/quotation.entity.js";
import { Repository, DeepPartial } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class QuotationRepositoryImpl implements IQuotationRepository {
    constructor(
        @InjectRepository(Quotation)
        private readonly quotationRepository: Repository<Quotation>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Quotation[]; total: number; page: number; lastPage: number }> {
        const [data, total] = await this.quotationRepository.findAndCount({
            skip,
            take,
            relations: {
                customer: true,
                user: true,
                items: {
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
    
    async findById(id: number): Promise<Quotation | null> {
        return this.quotationRepository.findOne({
            where: { id },
            relations: {
                customer: true,
                user: true,
                items: {
                    product: true,
                },
            },
        });
    }
    
    async create(data: DeepPartial<Quotation>): Promise<Quotation> {
        const quotation = this.quotationRepository.create(data);
        return this.quotationRepository.save(quotation);
    }
    
    async save(quotation: Quotation): Promise<Quotation> {
        return this.quotationRepository.save(quotation);
    } 
}