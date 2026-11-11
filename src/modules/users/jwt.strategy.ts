import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { jwtConstants } from './jwt.constants.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => {
                    return request?.cookies?.authentication || null;
                },
            ]),
            ignoreExpiration: false,
            secretOrKey: jwtConstants.SECRET,
        });
    }

    async validate(payload: any) {
        // Lo que retornemos aquí se inyectará en el objeto `request.user`
        return { userId: payload.sub, username: payload.username, role: payload.role };
    }
}