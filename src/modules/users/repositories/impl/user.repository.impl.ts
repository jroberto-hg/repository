import { Injectable, NotFoundException } from "@nestjs/common";
import { IUserRepository } from "../user.repository.js";
import { User } from "../../entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class UserRepositoryImpl implements IUserRepository {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async findAll(): Promise<User[]> {
        return await this.userRepository.find();
    }

    async findById(id: number): Promise<User | null> {
        return await this.userRepository.findOne({ where: { id } });
    }

    async findByUsername(username: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { username } });
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { email } }); 
    }

    async findByEmailWithAppKey(email: string): Promise<User | null> {
        return await this.userRepository.createQueryBuilder('user')
            .addSelect('user.app_key')
            .where('user.email = :email', { email })
            .getOne();
    }

    async findByUsernameWithAppKey(username: string): Promise<User | null> {
        return await this.userRepository.createQueryBuilder('user')
            .addSelect('user.app_key')
            .where('user.username = :username', { username })
            .getOne();
    }

    async create(userData: Partial<User>): Promise<User> {
        const user = this.userRepository.create(userData);
        return await this.userRepository.save(user);
    }

    async update(id: number, userData: Partial<User>): Promise<User> {
        await this.userRepository.update(id, userData);
        const updatedUser = await this.findById(id);
        if (!updatedUser) {
            throw new NotFoundException(`Usuario con ID ${id} no encontrado para actualizar`);
        }
        return updatedUser;
    }

    async save(user: User): Promise<User> {
        return await this.userRepository.save(user);
    }

    async delete(id: number): Promise<void> {
        await this.userRepository.delete(id);
    }
}