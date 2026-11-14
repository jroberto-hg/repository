import { IsArray, IsDateString, IsNotEmpty, IsNumber, IsOptional, Min, ValidateNested } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
export class QuotationItemDto {
    @ApiProperty({ 
        description: 'ID del producto incluido en la cotización', 
        example: 1 
    })
    @IsNumber({}, { message: 'El ID del producto debe ser un número' })
    @IsNotEmpty({ message: 'El ID del producto es obligatorio' })
    product_id: number;

    @ApiProperty({ 
        description: 'Cantidad solicitada del producto (mínimo 1)', 
        example: 5 
    })
    @IsNumber({}, { message: 'La cantidad debe ser un número' })
    @Min(1, { message: 'La cantidad mínima debe ser 1' })
    quantity: number;

    @ApiProperty({ 
        description: 'Precio unitario de venta al momento de la cotización', 
        example: 45.50 
    })
    @IsNumber({}, { message: 'El precio unitario debe ser un número' })
    @Min(0, { message: 'El precio unitario no puede ser negativo' })
    unit_price: number;
}

export class QuotationDto {
    @ApiProperty({ 
        description: 'ID del cliente al que se le emite la cotización', 
        example: 3 
    })
    @IsNumber({}, { message: 'El ID del cliente debe ser un número' })
    @IsNotEmpty({ message: 'El ID del cliente es obligatorio' })
    customer_id: number;

    @ApiPropertyOptional({ 
        description: 'Fecha de expiración o vigencia de la cotización', 
        example: '2026-12-31' 
    })
    @IsOptional()
    @IsDateString({}, { message: 'La fecha de expiración debe tener un formato válido (YYYY-MM-DD)' })
    expires_at?: string;

    @ApiProperty({ 
        description: 'Lista de ítems o productos que componen la cotización', 
        type: [QuotationItemDto] 
    })
    @IsArray({ message: 'Los ítems deben estar en una lista' })
    @ValidateNested({ each: true })
    @Type(() => QuotationItemDto)
    items: QuotationItemDto[];
}