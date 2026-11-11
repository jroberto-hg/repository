import { Unit } from "../entities/unit.entity.js";

export interface IUnitRepository {
    findAllPaginated(skip: number, take: number): Promise<{ data: Unit[]; total: number; page: number; lastPage: number }>;

    findById(id: number): Promise<Unit | null>;

    findByNameOrAbbreviation(name: string, abbreviation: string): Promise<Unit| null>;

    save(unit: Unit): Promise<Unit>;

    delete(id: number): Promise<void>;
}

export const UNIT_REPOSITORY = Symbol('UNIT_REPOSITORY');