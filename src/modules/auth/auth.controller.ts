import { Controller, Post, Body, HttpStatus, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dtos/login.dto.js';
import { RegisterDto } from './dtos/register.dto.js';
import { WebResponse } from '../../commons/dtos/web-response.dto.js';
import { Public } from '../users/public.decorator.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Public()
    @Post('register')
    async register(@Body() dto: RegisterDto) { 
        return this.authService.register(dto);
    }

    @Public()
    @Post('login')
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
    async logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('authentication');
        return new WebResponse(null, HttpStatus.OK, "SUCCESS", "Sesión cerrada correctamente");
    }
}