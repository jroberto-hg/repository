import { IsString, IsNumber, IsArray, ValidateNested, IsNotEmpty, IsOptional, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class SaleItemDto {
    @ApiProperty({ 
        description: 'ID del producto que se está vendiendo', 
        example: 1 
    })
    @IsNumber({}, { message: 'El ID del producto debe ser un número' })
    @IsNotEmpty({ message: 'El ID del producto es obligatorio' })
    product_id: number;

    @ApiProperty({ 
        description: 'Cantidad vendida del producto (mínimo 1)', 
        example: 2 
    })
    @IsNumber({}, { message: 'La cantidad debe ser un número' })
    @Min(1, { message: 'La cantidad mínima debe ser 1' })
    quantity: number;
}

export class SaleDto {
    @ApiProperty({ 
        description: 'Número de factura, ticket o folio de la venta', 
        example: 'TICK-10045' 
    })
    @IsString({ message: 'El número de factura debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El número de factura es obligatorio' })
    invoice_number: string;
    
    @ApiProperty({ 
        description: 'Método de pago utilizado (ej. efectivo, tarjeta, transferencia)', 
        example: 'Efectivo' 
    })
    @IsString({ message: 'El método de pago debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El método de pago es obligatorio' })
    payment_method: string;

    @ApiPropertyOptional({ 
        description: 'ID del cliente asociado a la venta (opcional para ventas al público general)', 
        example: 1 
    })
    @IsOptional()
    @IsNumber({}, { message: 'El ID del cliente debe ser un número' })
    customer_id?: number;

    @ApiPropertyOptional({ 
        description: 'Monto o porcentaje de impuesto aplicado a la venta', 
        example: 16.00 
    })
    @IsOptional()
    @IsNumber({}, { message: 'El impuesto debe ser un número' })
    @Min(0, { message: 'El impuesto no puede ser negativo' })
    tax?: number;

    @ApiProperty({ 
        description: 'Lista de productos o ítems incluidos en la venta', 
        type: [SaleItemDto] 
    })
    @IsArray({ message: 'Los ítems deben estar en una lista' })
    @ValidateNested({ each: true })
    @Type(() => SaleItemDto)
    items: SaleItemDto[];
}