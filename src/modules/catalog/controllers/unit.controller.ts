import { Body, Controller, DefaultValuePipe, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { UnitService } from "../services/unit.service.js";
import { WebResponse } from "../../../commons/dtos/web-response.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";
import { UnitDto } from "../dtos/unit.dto.js";

@ApiTags('Catalog - Units')
@Controller('catalog/units')
export class UnitController {
    constructor(private readonly unitService: UnitService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de unidades de medida' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de unidades obtenida correctamente.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number, 
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number
    ) {
        const units = await this.unitService.findAll(page, limit);
        return new WebResponse(units, HttpStatus.OK, "SUCCESS", "");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar una unidad de medida por su ID' })
    @ApiResponse({ status: 200, description: 'Unidad encontrada.' })
    @ApiResponse({ status: 404, description: 'Unidad no encontrada.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const unit = await this.unitService.findById(id);
        return new WebResponse(unit, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    @ApiOperation({ summary: 'Dar de alta una nueva unidad de medida' })
    @ApiResponse({ status: 201, description: 'Unidad dada de alta correctamente.' })
    async create(@Body() dto: UnitDto) {
        const newUnit = await this.unitService.create(dto);
        return new WebResponse(newUnit, HttpStatus.OK, "SUCCESS", "Unidad dada de alta correctamente");
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar una unidad de medida existente' })
    @ApiResponse({ status: 200, description: 'Unidad actualizada correctamente.' })
    @ApiResponse({ status: 404, description: 'Unidad no encontrada.' })
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: Partial<UnitDto>
    ) {
        const updatedUnit = await this.unitService.update(id, dto);
        return new WebResponse(updatedUnit, HttpStatus.OK, "UPDATED", "Unidad actualizada correctamente");
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar una unidad de medida' })
    @ApiResponse({ status: 200, description: 'Unidad eliminada correctamente.' })
    @ApiResponse({ status: 404, description: 'Unidad no encontrada.' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        const result = await this.unitService.remove(id);
        return new WebResponse(result, HttpStatus.OK, "DELETED", "Unidad eliminada correctamente");
    }
}