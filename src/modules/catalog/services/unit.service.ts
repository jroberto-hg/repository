import { ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { UNIT_REPOSITORY } from "../repositories/unit.repository.js";
import type { IUnitRepository } from "../repositories/unit.repository.js";
import { Unit } from "../entities/unit.entity.js";

@Injectable()
export class UnitService {
    constructor(
        @Inject(UNIT_REPOSITORY)
        private readonly unitRepository: IUnitRepository,
    ) { }

    async findAll(
        page: number = 1, 
        limit: number = 10
    ): Promise<{ data: Unit[]; total: number; page: number; lastPage: number }> {
        const skip = (page - 1) * limit;
        return await this.unitRepository.findAllPaginated(skip, limit);
    }

    async findById(id: number): Promise<Unit> {
        const unit = await this.unitRepository.findById(id);
        if (!unit) {
            throw new NotFoundException(`Unidad con ID ${id} no encontrada.`);
        }

        return unit;
    }

    async create(data: { name: string, abbreviation: string }):  Promise<Unit> {
        // Validar si ya existe una unidad con el mismo nombre o código
        const existingNameCode = await this.unitRepository.findByNameOrAbbreviation(data.name, data.abbreviation);
        if (existingNameCode) {
            throw new ConflictException(`Ya existe una unidad con el nombre '${data.name}' o código '${data.abbreviation}'.`);
        }

        //Crear instancia de unidad
        const newUnit = new Unit();
        newUnit.name = data.name;
        newUnit.abbreviation = data.abbreviation.toUpperCase();

        return await this.unitRepository.save(newUnit);
    }

    async update(id: number, data: Partial<{ name: string; abbreviation: string }>): Promise<Unit> {
        const unit = await this.unitRepository.findById(id);
        if (!unit) {
            throw new NotFoundException(`Unidad con ID ${id} no encontrada.`);
        }

        //Validamos que no pertenezcan a otra unidad
        if (data.name || data.abbreviation) {
            const existingNameCode = await this.unitRepository.findByNameOrAbbreviation(
                data.name ?? '',
                data.abbreviation ?? ''
            );
            if (existingNameCode && existingNameCode.id !== id) {
                throw new ConflictException(`Ya existe otra unidad con el nombre o código proporcionado.`);
            }
        }
        
        if (data.abbreviation) {
            data.abbreviation = data.abbreviation.toUpperCase();
        }

        Object.assign(unit, data);
        return await this.unitRepository.save(unit);
    }

    async remove(id: number): Promise<{ message: string }> {
        // Validar si ya existe la unidad
        const unit = await this.unitRepository.findById(id);
        if (!unit) {
            throw new NotFoundException(`Unidad con ID ${id} no encontrada.`);
        }
        
        await this.unitRepository.delete(id);
        return { message: `Unidad con ID ${id} eliminada correctamente.` };
    }
}