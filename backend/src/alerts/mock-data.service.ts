import { Injectable } from '@nestjs/common';
import { Alert, AlertSeverity, AlertStatus } from './entities/alert.entity';

@Injectable()
export class MockDataService {
  private alerts: Alert[] = [];
  private nextId = 21;

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    this.alerts = [
      {
        id: '1',
        patientId: 'P001',
        patientName: 'John Doe',
        ecgData: 'ECG_DATA_SAMPLE_1',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Irregular heartbeat detected - elevated heart rate above 120 BPM',
        createdAt: new Date('2024-01-15T08:30:00Z'),
        updatedAt: new Date('2024-01-15T08:30:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '2',
        patientId: 'P002',
        patientName: 'Jane Smith',
        ecgData: 'ECG_DATA_SAMPLE_2',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.MEDIUM,
        alertMessage: 'Minor arrhythmia detected during sleep',
        createdAt: new Date('2024-01-15T09:15:00Z'),
        updatedAt: new Date('2024-01-15T10:30:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Johnson',
        reviewNotes: 'Reviewed - normal variation during sleep'
      },
      {
        id: '3',
        patientId: 'P003',
        patientName: 'Robert Wilson',
        ecgData: 'ECG_DATA_SAMPLE_3',
        status: AlertStatus.ESCALATED,
        severity: AlertSeverity.CRITICAL,
        alertMessage: 'Potential heart attack - ST elevation detected',
        createdAt: new Date('2024-01-15T10:45:00Z'),
        updatedAt: new Date('2024-01-15T11:00:00Z'),
        escalatedAt: new Date('2024-01-15T11:00:00Z'),
        reviewedBy: 'Dr. Smith',
        reviewNotes: 'URGENT: Patient contacted, ambulance dispatched'
      },
      {
        id: '4',
        patientId: 'P004',
        patientName: 'Maria Garcia',
        ecgData: 'ECG_DATA_SAMPLE_4',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.LOW,
        alertMessage: 'Slight bradycardia - heart rate below 60 BPM',
        createdAt: new Date('2024-01-15T11:20:00Z'),
        updatedAt: new Date('2024-01-15T11:20:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '5',
        patientId: 'P005',
        patientName: 'David Lee',
        ecgData: 'ECG_DATA_SAMPLE_5',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Atrial fibrillation episode detected',
        createdAt: new Date('2024-01-15T12:00:00Z'),
        updatedAt: new Date('2024-01-15T13:15:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Brown',
        reviewNotes: 'Medication adjustment recommended'
      },
      {
        id: '6',
        patientId: 'P006',
        patientName: 'Sarah Johnson',
        ecgData: 'ECG_DATA_SAMPLE_6',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.MEDIUM,
        alertMessage: 'Premature ventricular contractions detected',
        createdAt: new Date('2024-01-15T13:30:00Z'),
        updatedAt: new Date('2024-01-15T13:30:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '7',
        patientId: 'P007',
        patientName: 'Michael Brown',
        ecgData: 'ECG_DATA_SAMPLE_7',
        status: AlertStatus.ESCALATED,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Ventricular tachycardia episode',
        createdAt: new Date('2024-01-15T14:15:00Z'),
        updatedAt: new Date('2024-01-15T14:30:00Z'),
        escalatedAt: new Date('2024-01-15T14:30:00Z'),
        reviewedBy: 'Dr. Wilson',
        reviewNotes: 'Emergency intervention required'
      },
      {
        id: '8',
        patientId: 'P008',
        patientName: 'Emily Davis',
        ecgData: 'ECG_DATA_SAMPLE_8',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.LOW,
        alertMessage: 'Heart rate variability within normal range',
        createdAt: new Date('2024-01-15T15:00:00Z'),
        updatedAt: new Date('2024-01-15T15:45:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Taylor',
        reviewNotes: 'No action required - normal reading'
      },
      {
        id: '9',
        patientId: 'P009',
        patientName: 'James Martinez',
        ecgData: 'ECG_DATA_SAMPLE_9',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.CRITICAL,
        alertMessage: 'Cardiac arrest pattern detected',
        createdAt: new Date('2024-01-15T16:20:00Z'),
        updatedAt: new Date('2024-01-15T16:20:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '10',
        patientId: 'P010',
        patientName: 'Lisa Anderson',
        ecgData: 'ECG_DATA_SAMPLE_10',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.MEDIUM,
        alertMessage: 'T-wave inversion in leads V1-V3',
        createdAt: new Date('2024-01-15T17:10:00Z'),
        updatedAt: new Date('2024-01-15T18:00:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Clark',
        reviewNotes: 'Follow-up ECG scheduled'
      },
      {
        id: '11',
        patientId: 'P011',
        patientName: 'Christopher Thompson',
        ecgData: 'ECG_DATA_SAMPLE_11',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Left bundle branch block detected',
        createdAt: new Date('2024-01-15T18:30:00Z'),
        updatedAt: new Date('2024-01-15T18:30:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '12',
        patientId: 'P012',
        patientName: 'Amanda White',
        ecgData: 'ECG_DATA_SAMPLE_12',
        status: AlertStatus.ESCALATED,
        severity: AlertSeverity.MEDIUM,
        alertMessage: 'Prolonged QT interval observed',
        createdAt: new Date('2024-01-15T19:15:00Z'),
        updatedAt: new Date('2024-01-15T19:45:00Z'),
        escalatedAt: new Date('2024-01-15T19:45:00Z'),
        reviewedBy: 'Dr. Lewis',
        reviewNotes: 'Medication review required'
      },
      {
        id: '13',
        patientId: 'P013',
        patientName: 'Daniel Harris',
        ecgData: 'ECG_DATA_SAMPLE_13',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.LOW,
        alertMessage: 'Sinus rhythm with occasional PACs',
        createdAt: new Date('2024-01-15T20:00:00Z'),
        updatedAt: new Date('2024-01-15T20:30:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Robinson',
        reviewNotes: 'Benign finding - continue monitoring'
      },
      {
        id: '14',
        patientId: 'P014',
        patientName: 'Jessica Walker',
        ecgData: 'ECG_DATA_SAMPLE_14',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Right bundle branch block with axis deviation',
        createdAt: new Date('2024-01-15T21:20:00Z'),
        updatedAt: new Date('2024-01-15T21:20:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '15',
        patientId: 'P015',
        patientName: 'Kevin Hall',
        ecgData: 'ECG_DATA_SAMPLE_15',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.CRITICAL,
        alertMessage: 'Acute myocardial infarction - anterior wall',
        createdAt: new Date('2024-01-15T22:00:00Z'),
        updatedAt: new Date('2024-01-15T22:15:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Adams',
        reviewNotes: 'Patient transferred to cardiac unit'
      },
      {
        id: '16',
        patientId: 'P016',
        patientName: 'Nicole Young',
        ecgData: 'ECG_DATA_SAMPLE_16',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.MEDIUM,
        alertMessage: 'First-degree AV block detected',
        createdAt: new Date('2024-01-16T08:15:00Z'),
        updatedAt: new Date('2024-01-16T08:15:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '17',
        patientId: 'P017',
        patientName: 'Ryan King',
        ecgData: 'ECG_DATA_SAMPLE_17',
        status: AlertStatus.ESCALATED,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Mobitz Type II second-degree AV block',
        createdAt: new Date('2024-01-16T09:30:00Z'),
        updatedAt: new Date('2024-01-16T10:00:00Z'),
        escalatedAt: new Date('2024-01-16T10:00:00Z'),
        reviewedBy: 'Dr. Green',
        reviewNotes: 'Pacemaker evaluation needed'
      },
      {
        id: '18',
        patientId: 'P018',
        patientName: 'Lauren Scott',
        ecgData: 'ECG_DATA_SAMPLE_18',
        status: AlertStatus.REVIEWED,
        severity: AlertSeverity.LOW,
        alertMessage: 'Early repolarization pattern',
        createdAt: new Date('2024-01-16T10:45:00Z'),
        updatedAt: new Date('2024-01-16T11:15:00Z'),
        escalatedAt: null,
        reviewedBy: 'Dr. Baker',
        reviewNotes: 'Normal variant - no concern'
      },
      {
        id: '19',
        patientId: 'P019',
        patientName: 'Brandon Wright',
        ecgData: 'ECG_DATA_SAMPLE_19',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.MEDIUM,
        alertMessage: 'Left ventricular hypertrophy criteria met',
        createdAt: new Date('2024-01-16T12:00:00Z'),
        updatedAt: new Date('2024-01-16T12:00:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      },
      {
        id: '20',
        patientId: 'P020',
        patientName: 'Stephanie Lopez',
        ecgData: 'ECG_DATA_SAMPLE_20',
        status: AlertStatus.PENDING,
        severity: AlertSeverity.HIGH,
        alertMessage: 'Supraventricular tachycardia episode',
        createdAt: new Date('2024-01-16T13:30:00Z'),
        updatedAt: new Date('2024-01-16T13:30:00Z'),
        escalatedAt: null,
        reviewedBy: null,
        reviewNotes: null
      }
    ];
  }

  getAllAlerts(): Alert[] {
    return [...this.alerts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getAlertById(id: string): Alert | undefined {
    return this.alerts.find(alert => alert.id === id);
  }

  getAlertsByStatus(status: AlertStatus): Alert[] {
    return this.alerts.filter(alert => alert.status === status)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getHighRiskAlerts(): Alert[] {
    return this.alerts.filter(alert => 
      alert.severity === AlertSeverity.HIGH || alert.severity === AlertSeverity.CRITICAL
    ).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createAlert(alertData: Partial<Alert>): Alert {
    const newAlert: Alert = {
      id: this.nextId.toString(),
      patientId: alertData.patientId || '',
      patientName: alertData.patientName || '',
      ecgData: alertData.ecgData || '',
      status: alertData.status || AlertStatus.PENDING,
      severity: alertData.severity || AlertSeverity.MEDIUM,
      alertMessage: alertData.alertMessage || '',
      reviewedBy: alertData.reviewedBy || null,
      reviewNotes: alertData.reviewNotes || null,
      createdAt: new Date(),
      updatedAt: new Date(),
      escalatedAt: alertData.escalatedAt || null
    };

    this.alerts.push(newAlert);
    this.nextId++;
    return newAlert;
  }

  updateAlert(id: string, updateData: Partial<Alert>): Alert | undefined {
    const alertIndex = this.alerts.findIndex(alert => alert.id === id);
    if (alertIndex === -1) {
      return undefined;
    }

    const updatedAlert = {
      ...this.alerts[alertIndex],
      ...updateData,
      updatedAt: new Date()
    };

    // Handle escalation timestamp
    if (updateData.status === AlertStatus.ESCALATED && !updatedAlert.escalatedAt) {
      updatedAlert.escalatedAt = new Date();
    }

    this.alerts[alertIndex] = updatedAlert;
    return updatedAlert;
  }

  deleteAlert(id: string): boolean {
    const alertIndex = this.alerts.findIndex(alert => alert.id === id);
    if (alertIndex === -1) {
      return false;
    }

    this.alerts.splice(alertIndex, 1);
    return true;
  }

  getStats() {
    const total = this.alerts.length;
    const pending = this.alerts.filter(a => a.status === AlertStatus.PENDING).length;
    const reviewed = this.alerts.filter(a => a.status === AlertStatus.REVIEWED).length;
    const escalated = this.alerts.filter(a => a.status === AlertStatus.ESCALATED).length;
    const critical = this.alerts.filter(a => a.severity === AlertSeverity.CRITICAL).length;
    const high = this.alerts.filter(a => a.severity === AlertSeverity.HIGH).length;

    return {
      total,
      byStatus: { pending, reviewed, escalated },
      bySeverity: { critical, high, medium: total - critical - high }
    };
  }
}
