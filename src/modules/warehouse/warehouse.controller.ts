import { Body, Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
import { WarehouseService } from "./warehouse.service.js";
import { WebResponse } from "../../commons/dtos/web-response.dto.js";
import { WarehouseDto } from "./dtos/warehouse.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Warehouses')
@Controller('warehouses')
export class WarehouseController {
    constructor(private readonly warehouseService: WarehouseService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de almacenes' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de almacenes obtenida correctamente.' })
    @ApiResponse({ status: 401, description: 'No autorizado.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const warehouses = await this.warehouseService.findAll(page, limit);
        return new WebResponse(warehouses, 200, "SUCCESS", "Lista de almacenes obtenida correctamente");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar un almacén por su ID' })
    @ApiResponse({ status: 200, description: 'Almacén encontrado.' })
    @ApiResponse({ status: 404, description: 'Almacén no encontrado.' })
    @ApiResponse({ status: 401, description: 'No autorizado.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const warehouse = await this.warehouseService.findById(id);
        return new WebResponse(warehouse, 200, "SUCCESS", "Almacén encontrado");
    }

    @Post()
    @ApiOperation({ summary: 'Crear un nuevo almacén' })
    @ApiResponse({ status: 201, description: 'Almacén creado exitosamente.' })
    @ApiResponse({ status: 400, description: 'Datos inválidos.' })
    @ApiResponse({ status: 401, description: 'No autorizado.' })
    async create(@Body() dto: WarehouseDto) {
        const warehouse = await this.warehouseService.create(dto);
        return new WebResponse(warehouse, 201, "CREATED", "Almacén creado exitosamente");
    }
}