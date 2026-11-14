import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class RoleDto {
    @ApiProperty({ 
        description: 'Nombre del rol en el sistema', 
        example: 'ADMIN' 
    })
    @IsNotEmpty({ message: 'El nombre del rol es obligatorio' })
    @IsString({ message: 'El nombre del rol debe ser una cadena de texto' })
    name: string;

    @ApiPropertyOptional({ 
        description: 'Descripción detallada de las funciones y alcances del rol', 
        example: 'Administrador general con acceso completo a los módulos de gestión' 
    })
    @IsOptional()
    @IsString({ message: 'La descripción debe ser una cadena de texto' })
    description?: string;
}