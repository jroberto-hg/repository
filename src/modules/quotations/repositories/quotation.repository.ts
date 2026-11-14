import { DeepPartial } from "typeorm";
import { Quotation } from "../entities/quotation.entity.js";

export interface IQuotationRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Quotation[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Quotation | null>;

    create(data: DeepPartial<Quotation>): Promise<Quotation>;
    
    save(quotation: Quotation): Promise<Quotation>;
}

export const QUOTATION_REPOSITORY  = Symbol('QUOTATION_REPOSITORY');