import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UserDto {
    @ApiProperty({ 
        description: 'Nombre de usuario único para el acceso al sistema', 
        example: 'jperez' 
    })
    @IsNotEmpty({ message: 'El nombre de usuario es obligatorio' })
    @IsString()
    username: string;

    @ApiPropertyOptional({ 
        description: 'Correo electrónico de contacto o notificaciones del usuario', 
        example: 'jesus.perez@coppel.com' 
    })
    @IsOptional()
    @IsEmail({}, { message: 'El formato del correo electrónico no es válido' })
    email?: string;

    @ApiProperty({ 
        description: 'Contraseña o clave de acceso inicial del usuario', 
        example: 'Secret2026*' 
    })
    @IsNotEmpty({ message: 'La contraseña (app_key) es obligatoria' })
    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    app_key: string;

    @ApiProperty({ 
        description: 'Nombre(s) del colaborador', 
        example: 'Jesús' 
    })
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    @IsString()
    name: string;

    @ApiProperty({ 
        description: 'Apellido paterno del colaborador', 
        example: 'Pérez' 
    })
    @IsNotEmpty({ message: 'El apellido paterno es obligatorio' })
    @IsString()
    paternal_lastname: string;

    @ApiPropertyOptional({ 
        description: 'Apellido materno del colaborador', 
        example: 'Gómez' 
    })
    @IsOptional()
    @IsString()
    maternal_lastname?: string;

    @ApiProperty({ 
        description: 'ID numérico del rol que se le asignará al usuario', 
        example: 1 
    })
    @IsNotEmpty({ message: 'El rol es obligatorio' })
    @IsNumber()
    role_id: number;
}