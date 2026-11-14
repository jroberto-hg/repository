import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CategoryDto {
    @ApiProperty({ description: 'Nombre de la categoría', example: 'Bebidas' })
    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    @MaxLength(100, { message: 'El nombre no puede superar los 100 caracteres' })
    name: string;

    @ApiPropertyOptional({ description: 'Descripción detallada de la categoría', example: 'Refrescos, jugos y aguas embotelladas' })
    @IsOptional()
    @IsString({ message: 'La descripción debe ser una cadena de texto' })
    @MaxLength(255, { message: 'La descripción no puede superar los 255 caracteres' })
    description?: string;

    @ApiPropertyOptional({ description: 'Indica si la categoría está activa', default: true, example: true })
    @IsOptional()
    @IsBoolean({ message: 'El campo is_active debe ser un valor booleano' })
    is_active?: boolean;
}