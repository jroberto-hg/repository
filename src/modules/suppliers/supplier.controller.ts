import { Body, Controller, DefaultValuePipe, Get, HttpStatus, ParseIntPipe, Post, Query } from "@nestjs/common";
import { SupplierService } from "./supplier.service.js";
import { WebResponse } from "../../commons/dtos/web-response.dto.js";
import { SupplierDto } from "./dtos/supplier.dto.js";

@Controller('suppliers')
export class SupplierController {
    constructor(private readonly supplierService: SupplierService) {}

    @Get()
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const suppliers = await this.supplierService.findAll(page, limit);
        return new WebResponse(suppliers, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    async create(@Body() dto: SupplierDto) {
        const supplier = await this.supplierService.create(dto);
        return new WebResponse(supplier, HttpStatus.CREATED, "CREATED", "Proveedor registrado exitosamente");
    }
}