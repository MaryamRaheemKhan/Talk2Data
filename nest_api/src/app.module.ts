import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PostgreSqlDataSource, SqliteDataSource } from '../ormConfig';

import { MongooseModule } from '@nestjs/mongoose';
import { AiModule } from './ai/ai.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { RestorePgModule } from './restore-pg/restore-pg.module';
//main configuration hub of your NestJS application
//connects to MongoDB,configures the environment variables and registers all the features and dec
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env`,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI),
    PostgreSqlDataSource,
    SqliteDataSource,
    AiModule,
    AuthModule,
    UserModule,
    RestorePgModule,
  ],
  controllers: [AppController],  //handles incoming requests and returns responses
  providers: [AppService],  //registers services that contain your core business logic
  exports: [ConfigModule],
})
export class AppModule {}
