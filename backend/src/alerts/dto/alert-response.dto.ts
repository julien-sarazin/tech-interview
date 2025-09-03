import { AlertSeverity, AlertStatus } from '../entities/alert.entity';

export class AlertResponseDto {
  id: string;
  patientId: string;
  patientName: string;
  status: AlertStatus;
  severity: AlertSeverity;
  alertMessage: string;
  reviewedBy?: string;
  reviewNotes?: string;
  createdAt: Date;
  updatedAt: Date;
  escalatedAt?: Date;
  
  // Computed fields
  isHighRisk: boolean;
  timeElapsed: string;
}
