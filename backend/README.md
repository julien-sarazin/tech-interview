# Healthcare Backend API

A NestJS-based REST API for managing ECG alerts in a healthcare monitoring system.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**

*Note: PostgreSQL and Docker are no longer required as this version uses in-memory mock data with 20 sample alerts.*

### Installation

1. **Clone and navigate to backend directory**
   ```bash
   cd backend/
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run start:dev
   ```

The API will be available at: **http://localhost:9009**

## 📋 Environment Configuration

The system now uses mock data by default. Environment configuration is optional:

```env
# Application Configuration (Optional)
NODE_ENV=development
PORT=9009
FRONTEND_URL=http://localhost:9200

# Monitoring Configuration (Optional)
MONITORING_ENABLED=true
PROMETHEUS_PORT=9090
```

**Data Source**: The application uses an in-memory mock data service with 20 pre-configured alert samples representing various cardiac conditions and statuses.

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run start` | Start the application in production mode |
| `npm run start:dev` | Start in development mode with hot reload |
| `npm run start:debug` | Start in debug mode |
| `npm run build` | Build the application for production |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:cov` | Run tests with coverage report |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## 📚 API Documentation

### Base URL
- **Development**: `http://localhost:9000/api`
- **Production**: `https://api.healthcare.local/api`

### Authentication
Currently uses basic authentication. In production, implement JWT tokens.

### Endpoints

#### Health Checks
```http
GET /api/health        # Overall health status
GET /api/health/ready  # Readiness probe (K8s)
GET /api/health/live   # Liveness probe (K8s)
```

#### Alert Management
```http
# Get all alerts
GET /api/alerts

# Get alerts by status
GET /api/alerts?status=pending

# Get high-risk alerts
GET /api/alerts/high-risk

# Get specific alert
GET /api/alerts/{id}

# Create new alert
POST /api/alerts
Content-Type: application/json
{
  "patientId": "P12345",
  "patientName": "John Doe",
  "ecgData": "base64_encoded_data",
  "severity": "high",
  "alertMessage": "Irregular heartbeat detected"
}

# Update alert
PUT /api/alerts/{id}
Content-Type: application/json
{
  "status": "reviewed",
  "reviewNotes": "Patient contacted, no immediate concern"
}

# Mark alert as reviewed
PATCH /api/alerts/{id}/review
Content-Type: application/json
{
  "reviewedBy": "Dr. Smith",
  "reviewNotes": "Reviewed and approved"
}

# Escalate alert
PATCH /api/alerts/{id}/escalate

# Delete alert
DELETE /api/alerts/{id}
```

### Response Format

**Success Response:**
```json
{
  "id": "uuid",
  "patientId": "P12345",
  "patientName": "John Doe",
  "status": "pending",
  "severity": "high",
  "alertMessage": "Irregular heartbeat detected",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "isHighRisk": true,
  "timeElapsed": "5m ago"
}
```

**Error Response:**
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

## 🗄️ Database Schema

### Alert Entity
```sql
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id VARCHAR NOT NULL,
  patient_name VARCHAR NOT NULL,
  ecg_data TEXT NOT NULL,
  status alert_status DEFAULT 'pending',
  severity alert_severity DEFAULT 'medium',
  alert_message TEXT NOT NULL,
  reviewed_by VARCHAR,
  review_notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  escalated_at TIMESTAMP
);
```

### Enums
```sql
CREATE TYPE alert_status AS ENUM ('pending', 'reviewed', 'escalated');
CREATE TYPE alert_severity AS ENUM ('low', 'medium', 'high', 'critical');
```

## 🔧 Development

### Code Structure
```
src/
├── alerts/           # Alert management module
│   ├── entities/     # TypeORM entities
│   ├── dto/          # Data Transfer Objects
│   ├── alerts.controller.ts
│   ├── alerts.service.ts
│   └── alerts.module.ts
├── health/           # Health check module
│   ├── health.controller.ts
│   ├── health.service.ts
│   └── health.module.ts
├── app.module.ts     # Root application module
└── main.ts           # Application entry point
```

### Adding New Features

1. **Create a new module**
   ```bash
   nest generate module feature-name
   nest generate controller feature-name
   nest generate service feature-name
   ```

2. **Add database entity**
   ```typescript
   // src/feature-name/entities/feature.entity.ts
   import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
   
   @Entity('features')
   export class Feature {
     @PrimaryGeneratedColumn('uuid')
     id: string;
   
     @Column()
     name: string;
   }
   ```

3. **Register in app.module.ts**
   ```typescript
   @Module({
     imports: [
       TypeOrmModule.forFeature([Feature]),
       FeatureModule,
     ],
   })
   ```

### Testing

**Unit Tests:**
```bash
npm run test
```

**E2E Tests:**
```bash
npm run test:e2e
```

**Test specific file:**
```bash
npm run test -- alerts.service.spec.ts
```

## 🐳 Docker Support

### Build Docker Image
```bash
docker build -t healthcare-backend .
```

### Run with Docker Compose
```bash
# In project root
docker-compose up backend
```

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
```

## 🚀 Production Deployment

### Environment Setup
```bash
# Production environment variables
NODE_ENV=production
DATABASE_HOST=your-db-host
DATABASE_PASSWORD=secure-password
```

### Build and Start
```bash
npm run build
npm run start:prod
```

### Kubernetes Deployment
```bash
# Deploy to Kubernetes
kubectl apply -f ../k8s/deployment-backend.yaml
```

## 🔍 Monitoring

### Health Endpoints
- `/api/health` - Application health status
- `/api/health/ready` - Kubernetes readiness probe
- `/api/health/live` - Kubernetes liveness probe

### Metrics
- Custom Prometheus metrics available at `/metrics`
- Application performance monitoring
- Database connection health
- Alert processing metrics

## ⚠️ Troubleshooting

### Common Issues

**Database Connection Error:**
```bash
# Check PostgreSQL is running
docker ps | grep postgres

# Check connection
psql -h localhost -U postgres -d healthcare
```

**Port Already in Use:**
```bash
# Kill process on port 9009
lsof -ti:9009 | xargs kill -9
```

**TypeORM Synchronization Issues:**
```bash
# Drop and recreate database
dropdb healthcare && createdb healthcare
```

### Debugging

**Enable Debug Logs:**
```bash
DEBUG=* npm run start:dev
```

**Database Query Logging:**
```typescript
// In app.module.ts
TypeOrmModule.forRoot({
  // ...
  logging: true,
  logger: 'advanced-console',
})
```

## 🔐 Security

### HIPAA Compliance
- All patient data is encrypted in transit and at rest
- Audit logging for all data access
- Input validation and sanitization
- Secure authentication and authorization

### Best Practices
- Use environment variables for secrets
- Validate all input data
- Implement proper error handling
- Regular security updates

## 📖 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Healthcare API Standards](https://www.hl7.org/fhir/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
