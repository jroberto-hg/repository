import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class LoginDto {
    @ApiPropertyOptional({ 
        description: 'Nombre de usuario para iniciar sesión (alternativo al correo)', 
        example: 'admin_pos' 
    })
    @IsOptional()
    @IsString({ message: 'El nombre de usuario debe ser una cadena de texto' })
    @MinLength(3, { message: 'El nombre de usuario debe tener al menos 3 caracteres' })
    @MaxLength(50, { message: 'El nombre de usuario no puede superar los 50 caracteres' })
    username?: string;

    @ApiPropertyOptional({ 
        description: 'Correo electrónico para iniciar sesión (alternativo al nombre de usuario)', 
        example: 'admin@coppel.com' 
    })
    @IsOptional()
    @IsEmail({}, { message: 'El formato del correo electrónico no es válido' })
    email?: string;

    @ApiProperty({ 
        description: 'Clave de la aplicación o terminal autorizada para el acceso', 
        example: 'APP-KEY-POS-2026-XYZ' 
    })
    @IsString({ message: 'La app_key debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'La app_key es obligatoria' })
    app_key: string;
}