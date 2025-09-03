export enum AlertStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  ESCALATED = 'escalated'
}

export enum AlertSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export interface Alert {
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
  isHighRisk: boolean;
  timeElapsed: string;
}

export interface CreateAlertRequest {
  patientId: string;
  patientName: string;
  ecgData: string;
  severity?: AlertSeverity;
  alertMessage: string;
}

export interface UpdateAlertRequest {
  status?: AlertStatus;
  severity?: AlertSeverity;
  reviewedBy?: string;
  reviewNotes?: string;
}

export interface ReviewAlertRequest {
  reviewedBy: string;
  reviewNotes?: string;
}
