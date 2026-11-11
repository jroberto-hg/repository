import { Injectable } from "@nestjs/common";
import { IUnitRepository } from "../unit.repository.js";
import { Unit } from "../../entities/unit.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class UnitRepositoryImpl implements IUnitRepository {
    constructor (
        @InjectRepository(Unit)
        private readonly unitRepository: Repository<Unit>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Unit[]; total: number; page: number; lastPage: number; }> {
        const [data, total] = await this.unitRepository.findAndCount({
            skip,
            take,
            order: { id: 'DESC' },
        });

        return {
            data,
            total,
            page: Math.floor(skip / take) + 1,
            lastPage: Math.ceil(total / take) || 1,
        };
    }

    async findById(id: number): Promise<Unit | null> {
        return await this.unitRepository.findOne({ where: { id } });
    }

    async findByNameOrAbbreviation(name: string, abbreviation: string): Promise<Unit | null> {
        return await this.unitRepository.findOne({
            where: [{ name }, { abbreviation }],
        });
    }

    async save(unit: Unit): Promise<Unit> {
        return await this.unitRepository.save(unit);
    }

    async delete(id: number): Promise<void> {
        await this.unitRepository.delete(id);
    }
}