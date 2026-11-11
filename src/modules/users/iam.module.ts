import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

// Entidades
import { User } from "./entities/user.entity.js";
import { Role } from "./entities/role.entity.js";

// Controladores
import { AuthController } from "../auth/auth.controller.js";
import { UserController } from "./controllers/user.controller.js";

// Servicios
import { AuthService } from "../auth/auth.service.js";
import { UserService } from "./services/user.service.js";

//Repository
import { USER_REPOSITORY } from "./repositories/user.repository.js";
import { UserRepositoryImpl } from "./repositories/impl/user.repository.impl.js";

// Jwt
import { JwtStrategy } from "./jwt.strategy.js";
import { APP_GUARD } from "@nestjs/core";
import { JwtAuthGuard } from "./jwt-auth.guard.js";
import { jwtConstants } from "./jwt.constants.js";

@Module({
    imports: [
        TypeOrmModule.forFeature([User, Role]),
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.register({
            secret: jwtConstants.SECRET,
            signOptions: { expiresIn: '1d' },
        }),
    ],
    controllers: [AuthController, UserController],
    providers: [
        AuthService,
        UserService,
        JwtStrategy,
        {
            provide: APP_GUARD,
            useClass: JwtAuthGuard,
        },
        {
            provide: USER_REPOSITORY,
            useClass: UserRepositoryImpl,
        },
    ],
    exports: [AuthService, PassportModule, JwtModule]
})

export class IamModule {}