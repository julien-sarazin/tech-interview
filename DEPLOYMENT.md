# Healthcare ECG Alert Management System - Deployment Guide

## System Architecture Overview

This healthcare SaaS platform provides remote cardiac monitoring with automated ECG alert management. The system consists of:

### Components
- **Frontend**: Angular application for healthcare professionals (Port 9200)
- **Backend**: NestJS REST API with mock data service (Port 9009)
- **Data**: In-memory mock service with 20 sample ECG alerts
- **Containerization**: Docker Compose for easy deployment

### Key Features
- Real-time ECG alert management with mock data
- Doctor workflow for reviewing and escalating alerts
- Comprehensive health monitoring endpoints
- HIPAA-compliant security considerations
- Easy development and demo deployment

## Prerequisites

- **Docker** (v20.0+)
- **Docker Compose** (v2.0+)
- **Node.js** (v18+) for local development
- **Make** (for automated workflows)

## Quick Start Deployment

### Option 1: Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd fullstack-healthcare-exercise

# Start the complete stack
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the stack
docker-compose down
```

### Option 2: Using Make Commands

```bash
# Initialize workspace
make init

# Start development stack (local)
make start

# Or start with Docker
make docker-start

# Check status
make status

# View logs
make logs

# Stop services
make stop
```

## Container Configuration

### Backend Service
- **Image**: Built from `./backend/Dockerfile`
- **Port**: 9009
- **Data**: Mock service with 20 healthcare alerts
- **Health Check**: `/api/health`

### Frontend Service
- **Image**: Built from `./frontend/Dockerfile`
- **Port**: 9200
- **Proxy**: API requests forwarded to backend
- **Static Files**: Served via Nginx

## Environment Variables

### Backend
```env
NODE_ENV=production
PORT=9009
FRONTEND_URL=http://localhost:9200
```

### Frontend
```env
API_URL=http://localhost:9009/api
```

## Production Deployment

### 1. Build Production Images

```bash
# Build backend
cd backend/
docker build -t healthcare-backend:v1.0.0 .

# Build frontend
cd ../frontend/
docker build -t healthcare-frontend:v1.0.0 .
```

### 2. Deploy to Production Environment

```bash
# Tag for your registry
docker tag healthcare-backend:v1.0.0 your-registry/healthcare-backend:v1.0.0
docker tag healthcare-frontend:v1.0.0 your-registry/healthcare-frontend:v1.0.0

# Push to registry
docker push your-registry/healthcare-backend:v1.0.0
docker push your-registry/healthcare-frontend:v1.0.0

# Deploy with updated images
docker-compose -f docker-compose.prod.yml up -d
```

### 3. Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  backend:
    image: your-registry/healthcare-backend:v1.0.0
    container_name: healthcare-backend-prod
    ports:
      - "9009:9009"
    environment:
      NODE_ENV: production
      PORT: 9009
      FRONTEND_URL: https://your-domain.com
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:9009/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  frontend:
    image: your-registry/healthcare-frontend:v1.0.0
    container_name: healthcare-frontend-prod
    ports:
      - "9200:80"
    environment:
      API_URL: https://your-api-domain.com/api
    depends_on:
      - backend
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:80"]
      interval: 30s
      timeout: 10s
      retries: 3
```

## Health Monitoring

### Health Check Endpoints

```bash
# Backend health
curl http://localhost:9009/api/health

# Readiness check
curl http://localhost:9009/api/health/ready

# Liveness check
curl http://localhost:9009/api/health/live
```

### Expected Health Response

```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600.5,
  "environment": "production",
  "version": "1.0.0",
  "dataSource": "mock-data",
  "alertStats": {
    "total": 20,
    "byStatus": {
      "pending": 9,
      "reviewed": 7,
      "escalated": 4
    },
    "bySeverity": {
      "critical": 3,
      "high": 7,
      "medium": 10
    }
  }
}
```

## Security Considerations

### Network Security
- Use HTTPS in production
- Implement proper CORS policies
- Use environment variables for sensitive configuration

### Healthcare Compliance (HIPAA)
- **Mock Data**: System uses synthetic data for demonstration
- **Real Implementation**: Would require:
  - Encrypted data at rest and in transit
  - Audit logging for all data access
  - User authentication and authorization
  - Regular security assessments
  - Data backup and disaster recovery

### Container Security
```bash
# Run security scan on images
docker scan healthcare-backend:v1.0.0
docker scan healthcare-frontend:v1.0.0

# Use non-root users in containers
# Implement resource limits
# Regular security updates
```

## Scaling Considerations

### Horizontal Scaling
```yaml
# Scale backend instances
docker-compose up -d --scale backend=3

# Use load balancer for production
# Implement session affinity if needed
```

### Performance Optimization
- **Backend**: Add caching layer (Redis) for production
- **Frontend**: Enable gzip compression
- **Database**: In production, use PostgreSQL with connection pooling
- **Monitoring**: Add APM tools (New Relic, DataDog)

## Troubleshooting

### Common Issues

1. **Port Conflicts**
   ```bash
   # Check what's using the ports
   lsof -i :9009
   lsof -i :9200
   
   # Stop conflicting processes
   make stop
   ```

2. **Container Build Issues**
   ```bash
   # Clean Docker cache
   docker system prune -a
   
   # Rebuild without cache
   docker-compose build --no-cache
   ```

3. **Memory Issues**
   ```bash
   # Check container resources
   docker stats
   
   # Increase Docker memory limits
   # Restart Docker Desktop
   ```

### Log Analysis

```bash
# View all logs
docker-compose logs

# Follow specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Filter logs by time
docker-compose logs --since="1h" backend
```

## API Endpoints

### Core Endpoints
- `GET /api/alerts` - List all alerts
- `GET /api/alerts/:id` - Get specific alert
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/:id` - Update alert
- `PATCH /api/alerts/:id/review` - Mark as reviewed
- `DELETE /api/alerts/:id` - Delete alert

### Interview Task
- `PATCH /api/alerts/:id/escalate` - **TO BE IMPLEMENTED** by candidate

### Utility Endpoints
- `GET /api/health` - System health
- `GET /api/health/ready` - Readiness probe
- `GET /api/health/live` - Liveness probe

## Development vs Production

### Development Features
- **Hot Reload**: Both frontend and backend support hot reload
- **Mock Data**: 20 realistic ECG alert samples
- **Debug Logs**: Verbose logging enabled
- **CORS**: Permissive CORS for localhost

### Production Considerations
- **Real Database**: Replace mock service with PostgreSQL
- **Authentication**: Implement JWT/OAuth
- **Rate Limiting**: Add API rate limiting
- **Monitoring**: Add Prometheus/Grafana
- **Logging**: Centralized logging (ELK stack)
- **Backup**: Automated data backups
- **SSL/TLS**: HTTPS everywhere

## Migration from Mock to Real Database

When moving to production:

1. **Add PostgreSQL service** to docker-compose
2. **Update backend** to use TypeORM with real database
3. **Add migrations** for database schema
4. **Implement data seeding** for initial setup
5. **Add backup/restore** procedures

Example PostgreSQL addition:
```yaml
services:
  postgres:
    image: postgres:13
    environment:
      POSTGRES_DB: healthcare
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

## Support and Maintenance

### Regular Tasks
- Monitor container health and resource usage
- Update dependencies regularly
- Review security patches
- Backup configuration and any persistent data
- Monitor application logs for errors

### Useful Commands
```bash
# System status
make status

# Complete system restart
make stop && make start

# View system health
make health

# Clean and rebuild
make clean && make init && make start
```

This deployment guide provides a foundation for both development and production deployments using Docker containerization, focusing on simplicity and maintainability while considering healthcare compliance requirements.