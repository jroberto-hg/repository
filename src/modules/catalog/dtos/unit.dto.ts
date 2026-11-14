import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UnitDto {
    @ApiProperty({ description: 'Nombre de la unidad de medida', example: 'Kilogramo' })
    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    @MaxLength(50, { message: 'El nombre no puede superar los 50 caracteres' })
    name: string;

    @ApiProperty({ description: 'Abreviatura o símbolo de la unidad', example: 'kg' })
    @IsString({ message: 'La abreviatura debe ser una cadena de texto' })
    @MaxLength(10, { message: 'La abreviatura no puede superar los 10 caracteres' })
    abbreviation: string;

    @ApiPropertyOptional({ description: 'Indica si la unidad de medida está activa', default: true, example: true })
    @IsOptional()
    @IsBoolean({ message: 'El campo is_active debe ser un valor booleano' })
    is_active?: boolean;
}