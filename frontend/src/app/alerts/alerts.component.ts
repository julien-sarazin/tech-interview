import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { Alert, AlertSeverity, AlertStatus } from '../models/alert.model';
import { AlertService } from '../services/alert.service';

@Component({
  selector: 'app-alerts',
  templateUrl: './alerts.component.html',
  styleUrls: ['./alerts.component.css']
})
export class AlertsComponent implements OnInit {
  alerts$: Observable<Alert[]>;
  selectedStatus: AlertStatus | 'all' = 'all';
  loading = false;
  
  // Expose enums to template
  AlertStatus = AlertStatus;
  AlertSeverity = AlertSeverity;
  
  statusOptions = [
    { value: 'all', label: 'All Alerts' },
    { value: AlertStatus.PENDING, label: 'Pending' },
    { value: AlertStatus.REVIEWED, label: 'Reviewed' },
    { value: AlertStatus.ESCALATED, label: 'Escalated' }
  ];

  constructor(
    private alertService: AlertService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.alerts$ = this.alertService.alerts$;
  }

  ngOnInit(): void {
    this.loadAlerts();
  }

  loadAlerts(): void {
    this.loading = true;
    if (this.selectedStatus === 'all') {
      this.alertService.getAllAlerts().subscribe({
        next: () => this.loading = false,
        error: (error) => {
          this.loading = false;
          this.showError('Failed to load alerts');
        }
      });
    } else {
      this.alertService.getAlertsByStatus(this.selectedStatus as AlertStatus).subscribe({
        next: () => this.loading = false,
        error: (error) => {
          this.loading = false;
          this.showError('Failed to load alerts');
        }
      });
    }
  }

  onStatusFilter(status: AlertStatus | 'all'): void {
    this.selectedStatus = status;
    this.loadAlerts();
  }

  markAsReviewed(alert: Alert): void {
    const reviewedBy = 'Dr. Smith'; // In a real app, this would come from authentication
    this.alertService.reviewAlert(alert.id, { 
      reviewedBy,
      reviewNotes: `Reviewed at ${new Date().toLocaleString()}`
    }).subscribe({
      next: () => this.showSuccess('Alert marked as reviewed'),
      error: () => this.showError('Failed to update alert')
    });
  }

  // TODO: Implement escalateAlert method for interviewee
  // escalateAlert(alert: Alert): void {
  //   this.alertService.escalateAlert(alert.id).subscribe({
  //     next: () => this.showSuccess('Alert escalated successfully'),
  //     error: () => this.showError('Failed to escalate alert')
  //   });
  // }

  getSeverityIcon(severity: AlertSeverity): string {
    switch (severity) {
      case AlertSeverity.CRITICAL:
        return 'warning';
      case AlertSeverity.HIGH:
        return 'priority_high';
      case AlertSeverity.MEDIUM:
        return 'info';
      case AlertSeverity.LOW:
        return 'check_circle';
      default:
        return 'help';
    }
  }

  getStatusIcon(status: AlertStatus): string {
    switch (status) {
      case AlertStatus.PENDING:
        return 'schedule';
      case AlertStatus.REVIEWED:
        return 'done';
      case AlertStatus.ESCALATED:
        return 'report_problem';
      default:
        return 'help';
    }
  }

  getSeverityColor(severity: AlertSeverity): string {
    return this.alertService.getSeverityColor(severity);
  }

  getStatusColor(status: AlertStatus): string {
    return this.alertService.getStatusColor(status);
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }

  trackByAlertId(index: number, alert: Alert): string {
    return alert.id;
  }
}