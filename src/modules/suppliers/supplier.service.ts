import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { SUPPLIER_REPOSITORY } from "./repositories/supplier.repository.js";
import type { ISupplierRepository } from "./repositories/supplier.repository.js"
import { Supplier } from "./entities/supplier.entity.js";

import { SupplierDto } from "./dtos/supplier.dto.js";

@Injectable()
export class SupplierService {
    constructor(
        @Inject(SUPPLIER_REPOSITORY)
        private readonly supplierRepository: ISupplierRepository,
    ) { }

    async findAll(
        page: number = 1, 
        limit: number = 10
    ): Promise<{ data: Supplier[]; total: number; page: number; lastPage: number }> {
        const skip = (page - 1) * limit;
        return this.supplierRepository.findAllPaginated(skip, limit);
    }

    async findById(id: number): Promise<Supplier> {
        const supplier = await this.supplierRepository.findById(id);
        if (!supplier) {
            throw new NotFoundException(`Proveedor con ID ${id} no encontrado.`);
        }
        return supplier;
    }

    async create(dto: SupplierDto): Promise<Supplier> {
        const supplier = new Supplier();
        supplier.name = dto.name;
        supplier.contact_name = dto.contact_name ?? null;
        supplier.phone = dto.phone ?? null;
        supplier.email = dto.email ?? null;
        supplier.address = dto.address ?? null;

        return await this.supplierRepository.save(supplier);
    }
}