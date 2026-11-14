import { Body, Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Post, Query, Req } from "@nestjs/common";
import { QuotationService } from "./quotation.service.js";
import { WebResponse } from "../../commons/dtos/web-response.dto.js";
import { QuotationDto } from "./dtos/quotation.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Quotations')
@Controller('quotations')
export class QuotationController {
    constructor(private readonly quotationService: QuotationService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de cotizaciones' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de cotizaciones obtenida correctamente.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const result = await this.quotationService.findAll(page, limit);
        return new WebResponse(result, 200, "SUCCESS", "Lista de cotizaciones obtenida");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar una cotización por su ID' })
    @ApiResponse({ status: 200, description: 'Cotización encontrada.' })
    @ApiResponse({ status: 404, description: 'Cotización no encontrada.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const quotation = await this.quotationService.findById(id);
        return new WebResponse(quotation, 200, "SUCCESS", "Cotización encontrada");
    }

    @Post()
    @ApiOperation({ summary: 'Crear una nueva cotización' })
    @ApiResponse({ status: 201, description: 'Cotización creada exitosamente.' })
    @ApiResponse({ status: 400, description: 'Datos inválidos.' })
    async create(@Body() dto: QuotationDto, @Req() req: any) {
        const userId = req.user.id;
        const quotation = await this.quotationService.create(dto, userId);
        return new WebResponse(quotation, 201, "CREATED", "Cotización creada exitosamente");
    }
}