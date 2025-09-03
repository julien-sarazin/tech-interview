import { Module } from '@nestjs/common';
import { MockDataService } from '../alerts/mock-data.service';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

@Module({
  controllers: [HealthController],
  providers: [HealthService, MockDataService],
  exports: [HealthService],
})
export class HealthModule {}
