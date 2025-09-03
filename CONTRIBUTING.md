# Contributing to Healthcare ECG Alert Management System

Thank you for your interest in contributing to this healthcare monitoring platform! This guide will help you get started with development using our automated workflow.

## 🚀 Quick Development Setup

### 1. One-Command Setup
```bash
# Initialize the entire workspace
make init
```

This command will:
- Check prerequisites (Node.js, npm)
- Install all dependencies for backend and frontend
- Create environment configuration files

*Note: Docker is completely optional for development. All commands work with Node.js only.*

### 2. Start Development
```bash
# Start the complete stack
make start
```

This will start:
- NestJS backend API with mock data (http://localhost:9009)
- Angular frontend (http://localhost:9200)

### 3. Development Workflow

**Check status of all services:**
```bash
make status
```

**Run tests:**
```bash
make test
```

**Stop everything:**
```bash
make stop
```

## 🛠️ Development Commands

### Essential Commands
| Command | Purpose |
|---------|---------|
| `make help` | Show all available commands |
| `make init` | Initialize workspace |
| `make start` | Start full development stack |
| `make stop` | Stop all services |
| `make status` | Check service status |
| `make test` | Run all tests |

### Individual Services
| Command | Purpose |
|---------|---------|
| `make dev-backend` | Start only backend with mock data |
| `make dev-frontend` | Start only frontend |

### Code Quality
| Command | Purpose |
|---------|---------|
| `make lint` | Run linters |
| `make format` | Format code |
| `make full-test` | Run comprehensive tests |

### Data Management
| Command | Purpose |
|---------|---------|
| `make health` | Check mock data service status |

### Optional Containerization & Production
*Note: These commands are optional and only needed for containerized deployment.*

| Command | Purpose |
|---------|---------|
| `make docker-build` | Build Docker images (optional) |
| `make docker-start` | Start with Docker Compose (optional) |
| `make prod-build` | Build for production (Node.js only) |

## 📁 Project Structure

```
├── backend/              # NestJS API with mock data
│   ├── src/
│   │   ├── alerts/       # Alert management module
│   │   │   ├── mock-data.service.ts  # Mock data service
│   │   │   └── ...
│   │   ├── health/       # Health check endpoints
│   │   └── ...
│   ├── Dockerfile
│   └── README.md
├── frontend/             # Angular Dashboard
│   ├── src/
│   │   ├── app/
│   │   │   ├── alerts/   # Alert components
│   │   │   ├── models/   # TypeScript interfaces
│   │   │   └── services/ # API services
│   │   └── ...
│   ├── Dockerfile
│   └── README.md
├── Makefile            # Development automation
└── docker-compose.yml  # Docker containerization
```

## 🔧 Making Changes

### Backend Development
1. **Start backend only:**
   ```bash
   make dev-backend
   ```

2. **Make your changes** in `backend/src/`

3. **Test your changes:**
   ```bash
   cd backend && npm test
   ```

4. **API will hot-reload** automatically

### Frontend Development
1. **Start frontend only:**
   ```bash
   make dev-frontend
   ```

2. **Make your changes** in `frontend/src/`

3. **Test your changes:**
   ```bash
   cd frontend && npm test
   ```

4. **App will hot-reload** automatically

### Full Stack Development
1. **Start everything:**
   ```bash
   make start
   ```

2. **Make changes** to both backend and frontend

3. **Test integration:**
   ```bash
   make test
   ```

## 🧪 Testing Strategy

### Unit Tests
```bash
# Test backend
cd backend && npm test

# Test frontend
cd frontend && npm test

# Test everything
make test
```

### Integration Tests
```bash
# Full test suite including E2E
make full-test
```

### Manual Testing
- **Frontend**: http://localhost:9200
- **Backend API**: http://localhost:9009/api
- **Health Check**: http://localhost:9009/api/health

## 📝 Code Standards

### Backend (NestJS/TypeScript)
- Follow NestJS conventions
- Use mock data service for data operations
- Implement proper DTOs for validation
- Add comprehensive error handling
- Write unit tests for services and controllers

### Frontend (Angular/TypeScript)
- Follow Angular style guide
- Use Angular Material for UI components
- Implement proper TypeScript types
- Use RxJS for reactive programming
- Write component and service tests

### General Guidelines
- **Commit Messages**: Use conventional commits format
- **Code Style**: Use provided linters and formatters
- **Documentation**: Update READMEs for new features
- **Testing**: Add tests for new functionality

## 🔄 Git Workflow

### Feature Development
1. **Create feature branch:**
   ```bash
   git checkout -b feature/alert-notifications
   ```

2. **Make changes and test:**
   ```bash
   make test
   make lint
   ```

3. **Commit changes:**
   ```bash
   git add .
   git commit -m "feat: add email notifications for critical alerts"
   ```

4. **Create pull request**

### Before Committing
```bash
# Ensure everything works
make test
make lint
make status  # Check all services are healthy
```

## 🐛 Debugging

### Common Issues

**Service connection issues:**
```bash
make status  # Check service status
make logs    # View service logs
make health  # Check mock data service
```

**Port conflicts:**
```bash
make stop    # Stop all services
make start   # Restart everything
```

**Dependency issues:**
```bash
make clean   # Clean everything
make init    # Reinitialize
```

### Debug Mode
```bash
# Backend debug mode
cd backend && npm run start:debug

# Frontend debug mode
cd frontend && ng serve --source-map
```

## 🚀 Deployment

### Local Production Build
```bash
make prod-build
```

### Docker Deployment
```bash
make docker-build
make docker-start
```

# Kubernetes deployment removed - using Docker Compose for containerization

## 📖 Additional Resources

- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [API Documentation](http://localhost:3000/api/docs) (when running)

## 🤝 Contributing Guidelines

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make changes** following code standards
4. **Test thoroughly** (`make full-test`)
5. **Commit changes** (`git commit -m 'feat: add amazing feature'`)
6. **Push to branch** (`git push origin feature/amazing-feature`)
7. **Create Pull Request**

### Code Review Checklist
- [ ] All tests passing (`make test`)
- [ ] Code follows style guidelines (`make lint`)
- [ ] Documentation updated
- [ ] No breaking changes (or properly documented)
- [ ] HIPAA compliance maintained
- [ ] Security considerations addressed

## 🔐 Security Considerations

- **Patient Data**: Always handle PHI according to HIPAA guidelines
- **API Security**: Implement proper authentication and authorization
- **Input Validation**: Sanitize all user inputs
- **Dependency Updates**: Keep dependencies up to date
- **Environment Variables**: Never commit secrets to git

## 📞 Getting Help

- **Issues**: Create GitHub issues for bugs or feature requests
- **Documentation**: Check individual README files
- **Quick Help**: Run `make help` for available commands

Thank you for contributing to healthcare technology! 🏥✨
