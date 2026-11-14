import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class WarehouseDto {
    @ApiProperty({ 
        description: 'Nombre del almacén o sucursal', 
        example: 'Almacén Central Culiacán' 
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ 
        description: 'Ubicación, dirección o referencias del almacén', 
        example: 'Boulevard Insurgentes #1230, Col. Centro' 
    })
    @IsString()
    @IsOptional()
    location?: string;
}