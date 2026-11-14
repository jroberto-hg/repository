import { IsString, IsNumber, IsArray, ValidateNested, IsNotEmpty, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer'
import { ApiProperty } from '@nestjs/swagger';

export class PurchaseItemDto {
    @ApiProperty({ 
        description: 'ID del producto que se está comprando', 
        example: 1 
    })
    @IsNumber()
    @IsNotEmpty()
    product_id: number;

    @ApiProperty({ 
        description: 'Cantidad adquirida del producto (mínimo 1)', 
        example: 50 
    })
    @IsNumber()
    @Min(1)
    quantity: number;

    @ApiProperty({ 
        description: 'Costo unitario de adquisición del producto', 
        example: 12.50 
    })
    @IsNumber()
    @Min(0)
    cost_price: number;
}

export class PurchaseDto {
    @ApiProperty({ 
        description: 'Número de factura, folio o comprobante de la compra', 
        example: 'FAC-98765' 
    })
    @IsString()
    @IsNotEmpty()
    invoice_number: string;

    @ApiProperty({ 
        description: 'ID del proveedor al que se le realiza la compra', 
        example: 2 
    })
    @IsNumber()
    @IsNotEmpty()
    supplier_id: number;

    @ApiProperty({ 
        description: 'Lista de productos o ítems incluidos en la compra', 
        type: [PurchaseItemDto] 
    })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => PurchaseItemDto)
    items: PurchaseItemDto[];
}