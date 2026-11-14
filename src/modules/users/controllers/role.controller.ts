import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { RoleService } from "../services/role.service.js";
import { WebResponse } from "../../../commons/dtos/web-response.dto.js";
import { RoleDto } from "../dtos/role.dto.js";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Roles')
@Controller('roles')
export class RoleController {
    constructor(private readonly roleService: RoleService) {}

    @Get()
    @ApiOperation({ summary: 'Obtener lista completa de roles' })
    @ApiResponse({ status: 200, description: 'Roles obtenidos correctamente.' })
    async findAll() {
        const roles = await this.roleService.findAll();
        return new WebResponse(roles, HttpStatus.OK, "SUCCESS", "");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar un rol por su ID' })
    @ApiResponse({ status: 200, description: 'Rol encontrado.' })
    @ApiResponse({ status: 404, description: 'Rol no encontrado.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const role = await this.roleService.findById(id);
        return new WebResponse(role, HttpStatus.OK, "SUCCESS", "");
    }

    @Post()
    @ApiOperation({ summary: 'Crear un nuevo rol' })
    @ApiResponse({ status: 201, description: 'Rol creado correctamente.' })
    @ApiResponse({ status: 400, description: 'Datos inválidos.' })
    async create(@Body() dto: RoleDto) {
        const newRole = await this.roleService.create(dto);
        return new WebResponse(newRole, HttpStatus.CREATED, "SUCCESS", "Rol creado correctamente");
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar un rol existente' })
    @ApiResponse({ status: 200, description: 'Rol actualizado correctamente.' })
    @ApiResponse({ status: 404, description: 'Rol no encontrado.' })
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: Partial<RoleDto>
    ) {
        const updatedRole = await this.roleService.update(id, dto);
        return new WebResponse(updatedRole, HttpStatus.OK, "SUCCESS", "Rol actualizado correctamente");
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar un rol' })
    @ApiResponse({ status: 200, description: 'Rol eliminado correctamente.' })
    @ApiResponse({ status: 404, description: 'Rol no encontrado.' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        const result = await this.roleService.remove(id);
        return new WebResponse(result, HttpStatus.OK, "SUCCESS", "Rol eliminado correctamente");
    }
}