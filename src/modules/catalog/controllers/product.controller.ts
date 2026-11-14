import { Body, Controller, DefaultValuePipe, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { ProductService } from "../services/product.service.js";
import { WebResponse } from "../../../commons/dtos/web-response.dto.js";
import { ProductDto } from "../dtos/product.dto.js";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Catalog - Products')
@Controller('catalog/products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista paginada de productos' })
    @ApiQuery({ name: 'page', required: false, description: 'Número de página (por defecto: 1)', type: Number })
    @ApiQuery({ name: 'limit', required: false, description: 'Elementos por página (por defecto: 10)', type: Number })
    @ApiResponse({ status: 200, description: 'Lista de productos obtenida correctamente.' })
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number, 
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number
    ) {
        const products = await this.productService.findAll(page, limit);
        return new WebResponse(products, HttpStatus.OK, "SUCCESS", "");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar un producto por su ID' })
    @ApiResponse({ status: 200, description: 'Producto encontrado.' })
    @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const product = await this.productService.findById(id);
        return new WebResponse(product, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    @ApiOperation({ summary: 'Dar de alta un nuevo producto' })
    @ApiResponse({ status: 201, description: 'Producto dado de alta correctamente.' })
    async create(@Body() dto: ProductDto) {
        const newProduct = await this.productService.create(dto);
        return new WebResponse(newProduct, HttpStatus.CREATED, "SUCCESS", "Producto dado de alta correctamente");
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar un producto existente' })
    @ApiResponse({ status: 200, description: 'Producto actualizado correctamente.' })
    @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: Partial<ProductDto>
    ) {
        const updatedProduct = await this.productService.update(id, dto);
        return new WebResponse(updatedProduct, HttpStatus.OK, "SUCCESS", "Producto actualizado correctamente");
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar un producto' })
    @ApiResponse({ status: 200, description: 'Producto eliminado correctamente.' })
    @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        const result = await this.productService.remove(id);
        return new WebResponse(result, HttpStatus.OK, "SUCCESS", "Producto eliminado correctamente");
    }
}