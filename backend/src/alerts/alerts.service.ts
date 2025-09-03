import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { AlertResponseDto } from './dto/alert-response.dto';
import { CreateAlertDto } from './dto/create-alert.dto';
import { UpdateAlertDto } from './dto/update-alert.dto';
import { Alert, AlertSeverity, AlertStatus } from './entities/alert.entity';
import { MockDataService } from './mock-data.service';

@Injectable()
export class AlertsService {
  private readonly logger = new Logger(AlertsService.name);

  constructor(
    private mockDataService: MockDataService,
  ) {}

  async create(createAlertDto: CreateAlertDto): Promise<AlertResponseDto> {
    const alertData = {
      ...createAlertDto,
      severity: createAlertDto.severity || AlertSeverity.MEDIUM,
    };

    const savedAlert = this.mockDataService.createAlert(alertData);
    this.logger.log(`Created new alert for patient ${savedAlert.patientName} with severity ${savedAlert.severity}`);

    return this.mapToResponseDto(savedAlert);
  }

  async findAll(): Promise<AlertResponseDto[]> {
    const alerts = this.mockDataService.getAllAlerts();
    return alerts.map(alert => this.mapToResponseDto(alert));
  }

  async findOne(id: string): Promise<AlertResponseDto> {
    const alert = this.mockDataService.getAlertById(id);
    
    if (!alert) {
      throw new NotFoundException(`Alert with ID ${id} not found`);
    }

    return this.mapToResponseDto(alert);
  }

  async update(id: string, updateAlertDto: UpdateAlertDto): Promise<AlertResponseDto> {
    const alert = this.mockDataService.getAlertById(id);
    
    if (!alert) {
      throw new NotFoundException(`Alert with ID ${id} not found`);
    }

    // Handle status transitions and business logic
    if (updateAlertDto.status) {
      await this.handleStatusTransition(alert, updateAlertDto.status, updateAlertDto.reviewedBy);
    }

    // Update the alert
    const updatedAlert = this.mockDataService.updateAlert(id, updateAlertDto);

    this.logger.log(`Updated alert ${id} - new status: ${updatedAlert.status}`);

    return this.mapToResponseDto(updatedAlert);
  }

  async remove(id: string): Promise<void> {
    const deleted = this.mockDataService.deleteAlert(id);
    
    if (!deleted) {
      throw new NotFoundException(`Alert with ID ${id} not found`);
    }

    this.logger.log(`Deleted alert ${id}`);
  }

  async getAlertsByStatus(status: AlertStatus): Promise<AlertResponseDto[]> {
    const alerts = this.mockDataService.getAlertsByStatus(status);
    return alerts.map(alert => this.mapToResponseDto(alert));
  }

  async getHighRiskAlerts(): Promise<AlertResponseDto[]> {
    const alerts = this.mockDataService.getHighRiskAlerts();
    return alerts.map(alert => this.mapToResponseDto(alert));
  }

  private async handleStatusTransition(alert: Alert, newStatus: AlertStatus, reviewedBy?: string): Promise<void> {
    const oldStatus = alert.status;

    // Handle transition to reviewed
    if (newStatus === AlertStatus.REVIEWED && oldStatus === AlertStatus.PENDING) {
      alert.reviewedBy = reviewedBy;
      this.logger.log(`Alert ${alert.id} reviewed by ${reviewedBy}`);
    }

    // TODO: Implement escalation handling for interviewee
    // if (newStatus === AlertStatus.ESCALATED) {
    //   alert.escalatedAt = new Date();
    //   
    //   // Notify monitoring dashboard for high-risk escalated alerts
    //   if (alert.severity === AlertSeverity.HIGH || alert.severity === AlertSeverity.CRITICAL) {
    //     await this.notifyMonitoringDashboard(alert);
    //   }
    //   
    //   this.logger.warn(`Alert ${alert.id} escalated - Patient: ${alert.patientName}, Severity: ${alert.severity}`);
    // }
  }

  // TODO: Implement monitoring dashboard notification for interviewee
  // private async notifyMonitoringDashboard(alert: Alert): Promise<void> {
  //   // In a real implementation, this would send to a monitoring system
  //   // For now, we'll log and simulate the notification
  //   const notification = {
  //     type: 'HIGH_RISK_ESCALATION',
  //     alertId: alert.id,
  //     patientId: alert.patientId,
  //     patientName: alert.patientName,
  //     severity: alert.severity,
  //     message: alert.alertMessage,
  //     timestamp: new Date().toISOString(),
  //   };
  //
  //   this.logger.warn(`MONITORING DASHBOARD NOTIFICATION: ${JSON.stringify(notification)}`);
  //
  //   // Here you would typically:
  //   // 1. Send to external monitoring system (e.g., PagerDuty, Slack)
  //   // 2. Publish to message queue for real-time dashboard updates
  //   // 3. Trigger automated workflows for critical alerts
  //   // 4. Update metrics in Prometheus for alerting rules
  //
  //   // Simulate async notification
  //   setTimeout(() => {
  //     this.logger.log(`Monitoring dashboard notified for alert ${alert.id}`);
  //   }, 100);
  // }

  private mapToResponseDto(alert: Alert): AlertResponseDto {
    const isHighRisk = alert.severity === AlertSeverity.HIGH || alert.severity === AlertSeverity.CRITICAL;
    const timeElapsed = this.calculateTimeElapsed(alert.createdAt);

    return {
      id: alert.id,
      patientId: alert.patientId,
      patientName: alert.patientName,
      status: alert.status,
      severity: alert.severity,
      alertMessage: alert.alertMessage,
      reviewedBy: alert.reviewedBy,
      reviewNotes: alert.reviewNotes,
      createdAt: alert.createdAt,
      updatedAt: alert.updatedAt,
      escalatedAt: alert.escalatedAt,
      isHighRisk,
      timeElapsed,
    };
  }

  private calculateTimeElapsed(createdAt: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - createdAt.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) {
      return `${diffDays}d ${diffHours % 24}h ago`;
    } else if (diffHours > 0) {
      return `${diffHours}h ${diffMins % 60}m ago`;
    } else {
      return `${diffMins}m ago`;
    }
  }
}
