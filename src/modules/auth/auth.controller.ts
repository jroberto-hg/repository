import { Controller, Post, Body, HttpStatus, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dtos/login.dto.js';
import { RegisterDto } from './dtos/register.dto.js';
import { Public } from '../users/public.decorator.js';
import { WebResponse } from '../../commons/dtos/web-response.dto.js';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Public()
    @Post('register')
    @ApiOperation({ summary: 'Registrar un nuevo usuario en el sistema' })
    @ApiResponse({ status: 201, description: 'Usuario registrado exitosamente.' })
    @ApiResponse({ status: 400, description: 'Datos inválidos o el correo ya existe.' })
    async register(@Body() dto: RegisterDto) { 
        return this.authService.register(dto);
    }

    @Public()
    @Post('login')
    @ApiOperation({ summary: 'Iniciar sesión y establecer cookie HttpOnly con el JWT' })
    @ApiResponse({ status: 200, description: 'Inicio de sesión exitoso y cookie establecida.' })
    @ApiResponse({ status: 401, description: 'Credenciales inválidas.' })
    async login(
        @Body() dto: LoginDto,
        @Res({ passthrough: true }) res: Response
    ) {
        const result = await this.authService.login(dto);

        //Establecemos el token JWT en una cookie HttpOnly ultrasegura
        res.cookie('authentication', result.accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000,
        });

        return new WebResponse(result, HttpStatus.OK, "SUCCESS", "");
    }

    @Public()
    @Post('logout')
    @ApiOperation({ summary: 'Cerrar sesión limpiando la cookie de autenticación' })
    @ApiResponse({ status: 200, description: 'Sesión cerrada correctamente.' })
    async logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('authentication');
        return new WebResponse(null, HttpStatus.OK, "SUCCESS", "Sesión cerrada correctamente");
    }
}