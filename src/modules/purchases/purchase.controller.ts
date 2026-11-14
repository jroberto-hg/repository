import { Controller, Get, Post, Body, Param, Query, DefaultValuePipe, ParseIntPipe } from '@nestjs/common';
import { PurchaseDto } from './dtos/purchase.dto.js';
import { PurchaseService } from './puchase.service.js';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Purchases')
@Controller('purchases')
export class PurchaseController {
    constructor(private readonly purchaseService: PurchaseService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de compras' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de compras obtenida correctamente.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        return await this.purchaseService.findAll(page, limit);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar una compra por su ID' })
    @ApiResponse({ status: 200, description: 'Compra encontrada.' })
    @ApiResponse({ status: 404, description: 'Compra no encontrada.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        return await this.purchaseService.findById(id);
    }

    @Post()
    @ApiOperation({ summary: 'Registrar una nueva compra' })
    @ApiResponse({ status: 201, description: 'Compra registrada correctamente.' })
    @ApiResponse({ status: 400, description: 'Datos inválidos.' })
    async create(@Body() dto: PurchaseDto) {
        return await this.purchaseService.create(dto);
    }
}