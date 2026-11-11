import { Injectable } from "@nestjs/common";
import { ICategoryRepository } from "../category.repository.js";
import { Category } from "../../entities/category.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class CategoryRepositoryImpl implements ICategoryRepository {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) { }

    async findAllPaginated(skip: number, take: number): Promise<{ data: Category[]; total: number, page: number; lastPage: number }> {
        const [data, total] = await this.categoryRepository.findAndCount({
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

    async findById(id: number): Promise<Category | null> {
        return await this.categoryRepository.findOne({ where: { id } });
    }

    async findByName(name: string): Promise<Category | null> {
        return await this.categoryRepository.findOne({ where: { name } });
    }

    async save(category: Category): Promise<Category> {
        return await this.categoryRepository.save(category);
    }

    async delete(id: number): Promise<void> {
        await this.categoryRepository.delete(id);
    }
}