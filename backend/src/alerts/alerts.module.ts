import { Module } from '@nestjs/common';
import { AlertsController } from './alerts.controller';
import { AlertsService } from './alerts.service';
import { MockDataService } from './mock-data.service';

@Module({
  controllers: [AlertsController],
  providers: [AlertsService, MockDataService],
  exports: [AlertsService],
})
export class AlertsModule {}
