import { Injectable, UnauthorizedException, Inject, BadRequestException, HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

//dto
import { LoginDto } from './dtos/login.dto.js';
import { RegisterDto } from './dtos/register.dto.js';

//repository
import { USER_REPOSITORY } from '../users/repositories/user.repository.js';
import type { IUserRepository } from '../users/repositories/user.repository.js';


@Injectable()
export class AuthService {
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository: IUserRepository,
        private readonly jwtService: JwtService,
    ) { }

    async register(dto: RegisterDto) {
         // Validación por seguridad para atraparlo antes de bcrypt si algo fallara
        if (!dto.app_key) {
            throw new BadRequestException('La contraseña es obligatoria.');
        }

        // 1. Verificar si el usuario ya existe por correo
        const existingUser = await this.userRepository.findByEmail(dto.email);
        if (existingUser) {
            throw new BadRequestException('El correo electrónico ya está registrado.');
        }

        // 2. Hashear la contraseña (app_key) de forma segura con bcrypt
        const hashedAppKey = await bcrypt.hash(dto.app_key, 10);

        // 3. Crear el usuario en la base de datos a través del repositorio
        const newUser = await this.userRepository.create({
            username: dto.username,
            email: dto.email,
            app_key: hashedAppKey,
            name: dto.name,
            paternal_lastname: dto.paternal_lastname,
            maternal_lastname: dto.maternal_lastname ?? null,
            role: { id: dto.role_id } as any,
        });

        return {
            statusCode: HttpStatus.CREATED,
            message: 'Usuario registrado exitosamente',
            data: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
            }
        };
    }

    async login(dto: LoginDto) {
        let user = null;
        
        // Buscar al usuario por su username
        if (dto.email) {
            user = await (this.userRepository as any).findByEmailWithAppKey(dto.email);
        } else if (dto.username) {
            user = await (this.userRepository as any).findByUsernameWithAppKey(dto.username);
        }

        if (!user || !user.app_key) {
            throw new UnauthorizedException('Credenciales inválidas.');
        }

        // Validar contraseña con bcrypt
        const isAppkeyValid = await bcrypt.compare(dto.app_key, user.app_key);
        if (!isAppkeyValid) {
            throw new UnauthorizedException('Credenciales inválidas.');
        }

        // Crear el payload del token (lo que viaja cifrado por dentro)
        const payload = { 
            sub: user.id, 
            username: user.username, 
            role: user.role?.name 
        };
        const accessToken = this.jwtService.sign(payload);

        return {
            statusCode: HttpStatus.OK,
            message: 'Inicio de sesión exitoso',
            accessToken,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                name: user.name,
                role: user.role,
            }
        };
    }
}