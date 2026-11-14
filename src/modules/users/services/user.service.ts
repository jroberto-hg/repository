import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt'; 

import { UserDto } from "../dtos/user.dto.js";
import { User } from "../entities/user.entity.js";
import { Role } from "../entities/role.entity.js";
import { USER_REPOSITORY } from "../repositories/user.repository.js";
import type { IUserRepository } from "../repositories/user.repository.js";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,

        @Inject(USER_REPOSITORY)
        private readonly userRepository: IUserRepository,
    ) { }

    async findAll(): Promise<User[]> {
        return await this.userRepository.findAll();
    }

    async findById(id: number): Promise<User | null> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
        }
        
        return user;
    }

    async create(dto: UserDto): Promise<User> {
        // Validar si el username ya existe
        if (!dto.app_key) {
            throw new BadRequestException('La contraseña (app_key) es obligatoria.');
        }

        // Validar si el username ya existe
        const existingUser = await this.userRepository.findByUsername(dto.username);
        if(existingUser) {
            throw new ConflictException(`El nombre de usuario '${dto.username}' ya está registrado.`);
        }

        // Validar si el email ya existe (si es proporcionado)
        if (dto.email) {
            const existingEmail = await this.userRepository.findByEmail(dto.email);
            if (existingEmail) {
                throw new ConflictException(`El correo electrónico '${dto.email}' ya está registrado.`);
            }
        }

        // Buscar el rol
        const role = await this.roleRepository.findOne({ where: { id: dto.role_id } });
        if (!role) {
            throw new NotFoundException(`El rol con ID ${dto.role_id} no existe.`);
        }
        
        // Encriptar la app_key de forma segura
        const saltRounds = 10;
        const hashedAppKey = await bcrypt.hash(dto.app_key, saltRounds);

        // Crear instancia del usuario
        const savedUser = await this.userRepository.create({
            username: dto.username,
            email: dto.email,
            app_key: hashedAppKey,
            name: dto.name,
            paternal_lastname: dto.paternal_lastname,
            maternal_lastname: dto.maternal_lastname ?? null,
            role: role,
        });

        const { app_key, ...userWithoutAppKey } = savedUser as any;
        return userWithoutAppKey;
    }

    async update(
        id: number, 
        data: Partial<{ 
            name: string; 
            paternal_lastname: string; 
            maternal_lastname: string; 
            role_id: number;
            is_active: boolean 
        }>
    ): Promise<User> {
        // Validar si ya existe el usuario
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
        }

        if (data.role_id !== undefined) {
            const role = await this.roleRepository.findOne({ where: { id: data.role_id } });
            if (!role) {
                throw new NotFoundException(`El rol con ID ${data.role_id} no existe.`);
            }
            user.role = role;
            delete data.role_id;
        }

        Object.assign(user, data);
        const updatedUser = await this.userRepository.update(id, user);

        const { app_key, ...userWithoutAppKey } = updatedUser as any;
        return userWithoutAppKey;
    }

    async disable(id: number) {
        // Validar si ya existe el usuario
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
        }

        const updatedUser = await this.userRepository.update(id, { is_active: false });

        const { app_key, ...userWithoutAppKey } = updatedUser as any;
        return userWithoutAppKey;
    }

    async remove(id: number): Promise<{ message: string }> {
        // Validar si ya existe el usuario
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
        }

        await this.userRepository.delete(id);
        return { message: `Usuario con ID ${id} eliminado correctamente.` };
    }
}