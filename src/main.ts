import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvConfig } from './config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService<EnvConfig, true>);
  const port = configService.get('PORT', { infer: true });
  const corsOrigins = configService.get('CORS_ORIGINS', { infer: true });

  app.enableCors({
    origin: corsOrigins.split(',').map((o) => o.trim()).filter(Boolean),
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // tự loại bỏ field không có trong DTO
      forbidNonWhitelisted: true, // báo lỗi 400 nếu client gửi field lạ
      transform: true,            // tự ép kiểu dữ liệu theo DTO / @Type()
    }),
  );
  const swaggerConfig = new DocumentBuilder()
    .setTitle('TaskFlow API')
    .setDescription('Tài liệu API cho dự án NestJS - TaskFlow')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('docs', app, documentFactory, {
    swaggerOptions: {
      persistAuthorization: true, // giữ token khi F5 trang /docs
    },
  });

  await app.listen(port);

}
void bootstrap();
