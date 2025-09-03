import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe
} from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { AlertResponseDto } from './dto/alert-response.dto';
import { CreateAlertDto } from './dto/create-alert.dto';
import { UpdateAlertDto } from './dto/update-alert.dto';
import { AlertStatus } from './entities/alert.entity';

@Controller('alerts')
@UsePipes(new ValidationPipe({ transform: true }))
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createAlertDto: CreateAlertDto): Promise<AlertResponseDto> {
    return this.alertsService.create(createAlertDto);
  }

  @Get()
  async findAll(@Query('status') status?: AlertStatus): Promise<AlertResponseDto[]> {
    if (status) {
      return this.alertsService.getAlertsByStatus(status);
    }
    return this.alertsService.findAll();
  }

  @Get('high-risk')
  async getHighRiskAlerts(): Promise<AlertResponseDto[]> {
    return this.alertsService.getHighRiskAlerts();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AlertResponseDto> {
    return this.alertsService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateAlertDto: UpdateAlertDto,
  ): Promise<AlertResponseDto> {
    return this.alertsService.update(id, updateAlertDto);
  }

  @Patch(':id/review')
  async markAsReviewed(
    @Param('id') id: string,
    @Body() body: { reviewedBy: string; reviewNotes?: string },
  ): Promise<AlertResponseDto> {
    return this.alertsService.update(id, {
      status: AlertStatus.REVIEWED,
      reviewedBy: body.reviewedBy,
      reviewNotes: body.reviewNotes,
    });
  }

  // TODO: Implement escalate endpoint for interviewee
  // @Patch(':id/escalate')
  // async escalateAlert(@Param('id') id: string): Promise<AlertResponseDto> {
  //   return this.alertsService.update(id, {
  //     status: AlertStatus.ESCALATED,
  //   });
  // }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.alertsService.remove(id);
  }
}
