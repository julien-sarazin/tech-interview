import { Injectable } from '@nestjs/common';
import { MockDataService } from '../alerts/mock-data.service';

@Injectable()
export class HealthService {
  constructor(
    private mockDataService: MockDataService,
  ) {}

  async getHealthStatus() {
    try {
      // Check mock data service
      const stats = this.mockDataService.getStats();
      
      return {
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development',
        version: '1.0.0',
        dataSource: 'mock-data',
        alertStats: stats
      };
    } catch (error) {
      return {
        status: 'error',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development',
        version: '1.0.0',
        dataSource: 'mock-data-error',
        error: error.message
      };
    }
  }

  async getReadinessStatus() {
    try {
      // Check if the service is ready to accept traffic
      const stats = this.mockDataService.getStats();
      
      return {
        status: 'ready',
        timestamp: new Date().toISOString(),
        checks: {
          mockData: 'ok',
          alerts_service: 'ok'
        },
        alertCount: stats.total
      };
    } catch (error) {
      return {
        status: 'not_ready',
        timestamp: new Date().toISOString(),
        checks: {
          mockData: 'failed',
          alerts_service: 'failed'
        },
        error: error.message
      };
    }
  }

  getLivenessStatus() {
    // Simple liveness check
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      pid: process.pid
    };
  }
}
