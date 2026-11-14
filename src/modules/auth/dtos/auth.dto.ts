import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LoginCredentials {
    @ApiPropertyOptional({ 
        description: 'Nombre de usuario para la autenticación', 
        example: 'admin_pos' 
    })
    @IsOptional()
    @IsString()
    username?: string;

    @ApiPropertyOptional({ 
        description: 'Correo electrónico para la autenticación', 
        example: 'admin@coppel.com' 
    })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiProperty({ 
        description: 'Clave de la aplicación autorizada', 
        example: 'APP-KEY-POS-2026' 
    })
    @IsString()
    @IsNotEmpty()
    app_key: string;
}

export class AuthUserDto {
    @ApiProperty({ description: 'ID único del usuario', example: '1' })
    id: string;
    
    @ApiPropertyOptional({ description: 'Nombre de usuario', example: 'admin_pos' })
    username?: string;

    @ApiPropertyOptional({ description: 'Correo electrónico', example: 'admin@coppel.com' })
    email?: string;

    @ApiProperty({ description: 'Nombre completo del colaborador', example: 'Jesús Pérez' })
    name: string;

    @ApiProperty({ 
        description: 'Rol asignado en el sistema', 
        enum: ['ADMIN', 'CASHIER', 'AUDIT'], 
        example: 'ADMIN' 
    })
    role: 'ADMIN' | 'CASHIER' | 'AUDIT';
}