import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ApplicationsModule } from './applications/applications.module';
import { CompetitionsModule } from './competitions/competitions.module';
import { HealthController } from './health.controller';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    CompetitionsModule,
    ApplicationsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
