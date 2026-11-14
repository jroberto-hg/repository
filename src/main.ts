import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { StructuredLoggerService } from './commons/logger/structured-logger.service.js';
import { TransactionLoggerInterceptor } from './commons/logger/transaction-logger.interceptor.js';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Cors
  app.enableCors({
    origin: 'http://localhost:5173',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // 2. Habilitar el parser de cookies para que Express pueda leer req.cookies
  app.use(cookieParser());

  // Registrar el interceptor global para auditoría, tiempos y trazas automáticas
  const loggerService = app.get(StructuredLoggerService);
  app.useGlobalInterceptors(new TransactionLoggerInterceptor(loggerService));

  // Configuración de Swagger / OpenAPI
  const config = new DocumentBuilder()
    .setTitle('Sistema POS API')
    .setDescription('Documentación oficial de los endpoints del backend para el Punto de Venta')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const PORT = process.env.PORT ?? 3000;
  await app.listen(PORT);
}

await bootstrap();