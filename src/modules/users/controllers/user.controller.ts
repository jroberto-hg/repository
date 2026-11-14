import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Put } from "@nestjs/common";
import { UserService } from "../services/user.service.js";
import { WebResponse } from "../../../commons/dtos/web-response.dto.js";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Users')
@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    @ApiOperation({ summary: 'Obtener lista completa de usuarios' })
    @ApiResponse({ status: 200, description: 'Usuarios obtenidos correctamente.' })
    async findAll() {
        const users = await this.userService.findAll();
        return new WebResponse(users, HttpStatus.OK, "SUCCESS", "OK");
    }

    @Get(':id')
    @ApiOperation({ summary: 'Buscar un usuario por su ID' })
    @ApiResponse({ status: 200, description: 'Usuario encontrado.' })
    @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
    async findById(@Param('id', ParseIntPipe) id: number) {
        const user = await this.userService.findById(id);
        return new WebResponse(user, 200, "SUCCESS", "OK");
    }

    @Post()
    @ApiOperation({ summary: 'Dar de alta un nuevo usuario' })
    @ApiResponse({ status: 201, description: 'Usuario dado de alta correctamente.' })
    @ApiResponse({ status: 400, description: 'Datos inválidos.' })
    async create(@Body() body: any) {
        const result = await this.userService.create(body);
        return new WebResponse(result, HttpStatus.CREATED, "SUCCESS", "Usuario dado de alta correctamente")
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Actualizar información de un usuario' })
    @ApiResponse({ status: 200, description: 'Usuario actualizado correctamente.' })
    @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
    async update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
        const result = await this.userService.update(id, body);
        return new WebResponse(result, HttpStatus.OK, "SUCCESS", "Usuario actualizado correctamente");
    }

    @Patch(':id/disable')
    @ApiOperation({ summary: 'Deshabilitar un usuario en el sistema' })
    @ApiResponse({ status: 200, description: 'Usuario deshabilitado correctamente.' })
    @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
    async disable(@Param('id', ParseIntPipe) id: number) {
        const result = await this.userService.disable(id);
        return new WebResponse(result, HttpStatus.OK, "DISABLED");
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Eliminar un usuario del sistema' })
    @ApiResponse({ status: 200, description: 'Usuario eliminado correctamente.' })
    @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        const result = await this.userService.remove(id);
        return new WebResponse(result, HttpStatus.OK, "DELETED", "Usuario eliminado correctamente");
    }
}