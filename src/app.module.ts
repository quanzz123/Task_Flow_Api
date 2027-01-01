import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EnvConfig, envSchema } from './config';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthenticationModule } from '@nestjs/authentication';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { TransformInterceptor, LoggingInterceptor } from './common/interceptors';
import { AllExceptionsFilter } from './common/filters';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // mọi module khác inject ConfigService không cần import lại
      validationSchema: envSchema,
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<EnvConfig, true>) => ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }), // tối thiểu 32 bytes
          ttl: config.get('JWT_EXPIRES_IN', { infer: true }),
        },
        refreshToken: false,
      }),
    }),
    AuthModule,
    PrismaModule,
    UsersModule,

  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
  ],
})
export class AppModule { }
