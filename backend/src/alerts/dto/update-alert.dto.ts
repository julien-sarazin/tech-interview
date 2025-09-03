import { IsEnum, IsOptional, IsString } from 'class-validator';
import { AlertSeverity, AlertStatus } from '../entities/alert.entity';

export class UpdateAlertDto {
  @IsEnum(AlertStatus)
  @IsOptional()
  status?: AlertStatus;

  @IsEnum(AlertSeverity)
  @IsOptional()
  severity?: AlertSeverity;

  @IsString()
  @IsOptional()
  reviewedBy?: string;

  @IsString()
  @IsOptional()
  reviewNotes?: string;
}
