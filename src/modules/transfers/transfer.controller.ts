import { Body, Controller, DefaultValuePipe, Get, HttpStatus, Param, ParseIntPipe, Post, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { TransferService } from "./transfer.service.js";
import { WebResponse } from "../../commons/dtos/web-response.dto.js";
import { TransferDto } from "./dtos/transfer.dto.js";

@Controller('transfers')
@UseGuards(AuthGuard('jwt'))
export class TransferController { 
    constructor(private readonly transferService: TransferService) { }

    @Get()
    async findAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const transfers = await this.transferService.findAll(page, limit);
        return new WebResponse(transfers, HttpStatus.OK, "SUCCESS", "");
    }

    @Get(':id')
    async findById(@Param('id', ParseIntPipe) id: number) {
        const transfer = await this.transferService.findById(id);
        return new WebResponse(transfer, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    async create(@Body() createTransferDto: TransferDto) {
        const newTransfer = await this.transferService.create(createTransferDto);
        return new WebResponse(newTransfer, HttpStatus.CREATED, 'SUCCESS', 'Transferencia realizada con éxito e inventario actualizado');
    }
}