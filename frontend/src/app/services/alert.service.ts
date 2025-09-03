import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  Alert,
  AlertStatus,
  CreateAlertRequest,
  ReviewAlertRequest,
  UpdateAlertRequest
} from '../models/alert.model';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private readonly apiUrl = `${environment.apiUrl}/alerts`;
  private alertsSubject = new BehaviorSubject<Alert[]>([]);
  public alerts$ = this.alertsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(this.apiUrl).pipe(
      tap(alerts => this.alertsSubject.next(alerts))
    );
  }

  getAlertsByStatus(status: AlertStatus): Observable<Alert[]> {
    const params = new HttpParams().set('status', status);
    return this.http.get<Alert[]>(this.apiUrl, { params }).pipe(
      tap(alerts => this.alertsSubject.next(alerts))
    );
  }

  getHighRiskAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${this.apiUrl}/high-risk`);
  }

  getAlert(id: string): Observable<Alert> {
    return this.http.get<Alert>(`${this.apiUrl}/${id}`);
  }

  createAlert(alert: CreateAlertRequest): Observable<Alert> {
    return this.http.post<Alert>(this.apiUrl, alert).pipe(
      tap(() => this.refreshAlerts())
    );
  }

  updateAlert(id: string, update: UpdateAlertRequest): Observable<Alert> {
    return this.http.put<Alert>(`${this.apiUrl}/${id}`, update).pipe(
      tap(() => this.refreshAlerts())
    );
  }

  reviewAlert(id: string, review: ReviewAlertRequest): Observable<Alert> {
    return this.http.patch<Alert>(`${this.apiUrl}/${id}/review`, review).pipe(
      tap(() => this.refreshAlerts())
    );
  }

  // TODO: Implement escalateAlert method for interviewee
  // escalateAlert(id: string): Observable<Alert> {
  //   return this.http.patch<Alert>(`${this.apiUrl}/${id}/escalate`, {}).pipe(
  //     tap(() => this.refreshAlerts())
  //   );
  // }

  deleteAlert(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.refreshAlerts())
    );
  }

  private refreshAlerts(): void {
    this.getAllAlerts().subscribe();
  }

  // Utility methods for UI
  getSeverityColor(severity: string): string {
    switch (severity) {
      case 'critical':
        return '#f44336'; // Red
      case 'high':
        return '#ff9800'; // Orange
      case 'medium':
        return '#ffc107'; // Amber
      case 'low':
        return '#4caf50'; // Green
      default:
        return '#9e9e9e'; // Grey
    }
  }

  getStatusColor(status: AlertStatus): string {
    switch (status) {
      case AlertStatus.PENDING:
        return '#ff9800'; // Orange
      case AlertStatus.REVIEWED:
        return '#4caf50'; // Green
      case AlertStatus.ESCALATED:
        return '#f44336'; // Red
      default:
        return '#9e9e9e'; // Grey
    }
  }
}
