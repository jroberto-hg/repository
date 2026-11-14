import { Controller, DefaultValuePipe, Get, HttpStatus, Param, ParseIntPipe, Query } from "@nestjs/common";
import { InventoryService } from "./inventory.service.js";
import { WebResponse } from "../../commons/dtos/web-response.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Inventory')
@Controller('inventory')
export class InventoryController { 
    constructor(private readonly inventoryService: InventoryService) {}

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada del inventario general' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Inventario obtenido correctamente.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const result = await this.inventoryService.findAll(page, limit);
        return new WebResponse(result, HttpStatus.OK, 'SUCCESS', 'Inventario obtenido correctamente');
    }

    @Get(':warehouseId/product/:productId')
    @ApiOperation({ summary: 'Consultar el stock de un producto específico en un almacén' })
    @ApiResponse({ status: 200, description: 'Stock consultado exitosamente.' })
    @ApiResponse({ status: 404, description: 'Registro de inventario no encontrado.' })
    async getStock(
        @Param('warehouseId', ParseIntPipe) warehouseId: number,
        @Param('productId', ParseIntPipe) productId: number,
    ) {
        const stock = await this.inventoryService.getStockByWarehouseAndProduct(warehouseId, productId);
        return new WebResponse(stock, HttpStatus.OK, 'SUCCESS', 'Stock consultado exitosamente');
    }
}