import { Body, Controller, DefaultValuePipe, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { SaleService } from "./sale.service.js";
import { WebResponse } from "../../commons/dtos/web-response.dto.js";
import { SaleDto } from "./dtos/sale.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Sales')
@Controller('sales')
export class SaleController {
    constructor(private readonly saleService: SaleService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de ventas' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de ventas obtenida correctamente.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const sales = await this.saleService.findAll(page, limit);
        return new WebResponse(sales, HttpStatus.OK, "SUCCESS", "");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar una venta específica por su ID' })
    @ApiResponse({ status: 200, description: 'Venta encontrada.' })
    @ApiResponse({ status: 404, description: 'Venta no encontrada.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const sale = await this.saleService.findById(id);
        return new WebResponse(sale, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    @ApiOperation({ summary: 'Registrar una nueva venta y descontar stock' })
    @ApiResponse({ status: 201, description: 'Venta registrada con éxito.' })
    @ApiResponse({ status: 400, description: 'Datos de venta inválidos o stock insuficiente.' })
    async create(@Body() dto: SaleDto) {
        const newSale = await this.saleService.create(dto);
        return new WebResponse(newSale, HttpStatus.CREATED, "SUCCESS", "Venta registrada con éxito");
    }

    @Patch(':id/cancel')
    @ApiOperation({ summary: 'Cancelar una venta y devolver el stock al inventario' })
    @ApiResponse({ status: 200, description: 'Venta cancelada y stock devuelto exitosamente.' })
    @ApiResponse({ status: 404, description: 'Venta no encontrada.' })
    async cancelSale(@Param('id', ParseIntPipe) id: number) {
        const sale = await this.saleService.cancel(id);
        return new WebResponse(sale, HttpStatus.OK, "SUCCESS", "Venta cancelada y stock devuelto exitosamente");
    }
}