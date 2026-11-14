import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { CategoryService } from "../services/category.service.js";
import { WebResponse } from "../../../commons/dtos/web-response.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CategoryDto } from "../dtos/category.dto.js";

@ApiTags('Catalog - Categories')
@Controller('catalog/categories')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de categorías' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de categorías obtenida correctamente.' })
    async findAll(
        @Query('page') page: string = '1', 
        @Query('limit') limit: string = '10'
    ) {
        const categories = await this.categoryService.findAll(Number(page), Number(limit));
        return new WebResponse(categories, HttpStatus.OK, "SUCCESS", "");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Crear una nueva categoría' })
    @ApiResponse({ status: 201, description: 'Categoría registrada correctamente.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const category = await this.categoryService.findById(id);
        return new WebResponse(category, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    @ApiOperation({ summary: 'Crear una nueva categoría' })
    @ApiResponse({ status: 201, description: 'Categoría registrada correctamente.' })
    async create(@Body() dto: CategoryDto) {
        const newCategory = await this.categoryService.create(dto);
        return new WebResponse(newCategory, HttpStatus.CREATED, "SUCCESS", "Categoría registrada correctamente");
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar una categoría existente' })
    @ApiResponse({ status: 200, description: 'Categoría actualizada correctamente.' })
    @ApiResponse({ status: 404, description: 'Categoría no encontrada.' })
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: Partial<CategoryDto>
    ) {
        const updatedCategory = await this.categoryService.update(id, dto);
        return new WebResponse(updatedCategory, HttpStatus.OK, "SUCCESS", "Categoría actualizada correctamente");
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar una categoría' })
    @ApiResponse({ status: 200, description: 'Categoría eliminada correctamente.' })
    @ApiResponse({ status: 404, description: 'Categoría no encontrada.' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        const result = await this.categoryService.remove(id);
        return new WebResponse(result, HttpStatus.OK, "SUCCESS", "Categoría eliminada correctamente");
    }
}