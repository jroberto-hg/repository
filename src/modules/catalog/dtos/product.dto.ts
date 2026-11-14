import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class ProductDto {
    @ApiProperty({ 
        description: 'Código SKU único del producto', 
        example: 'PROD-001' 
    })
    @IsString()
    @IsNotEmpty()
    sku: string;
    
    @ApiProperty({ 
        description: 'Nombre comercial del producto', 
        example: 'Coca Cola 600ml' 
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ 
        description: 'Descripción detallada del producto', 
        example: 'Refresco de cola en presentación de 600ml no retornable' 
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ 
        description: 'Precio de compra o costo de adquisición', 
        example: 12.50 
    })
    @IsNumber()
    @Min(0)
    purchase_price: number;

    @ApiProperty({ 
        description: 'Precio de venta al público', 
        example: 18.00 
    })
    @IsNumber()
    @Min(0)
    sale_price: number;

    @ApiProperty({ 
        description: 'Cantidad inicial en inventario / stock', 
        example: 100 
    })
    @IsNumber()
    @Min(0)
    stock: number;

    @ApiProperty({ 
        description: 'ID de la categoría asociada al producto', 
        example: 1 
    })
    @IsNumber()
    @IsNotEmpty()
    category_id: number;

    @ApiProperty({ 
        description: 'ID de la unidad de medida asociada al producto', 
        example: 2 
    })
    @IsNumber()
    @IsNotEmpty()
    unit_id: number;
}