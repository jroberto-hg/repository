import { SupplierDto } from "../dtos/supplier.dto.js";
import { Supplier } from "../entities/supplier.entity.js";

export interface ISupplierRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Supplier[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Supplier | null>;
    
    save(dto: SupplierDto): Promise<Supplier>;
}

export const SUPPLIER_REPOSITORY  = Symbol('SUPPLIER_REPOSITORY');