import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // mọi module khác inject ConfigService không cần import lại
      validationSchema: envSchema,
    }),

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
