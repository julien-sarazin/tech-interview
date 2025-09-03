# Fullstack Engineer Technical Interview - Candidate Sheet

**Position:** Fullstack Engineer  
**Duration:** 1h30  
**Company:** Healthcare SaaS (Remote Cardiac Monitoring Platform)

## Scenario

You're joining a healthcare SaaS company that provides a remote cardiac monitoring platform. Clinics upload patient ECG data, doctors review it, and automated alerts are triggered when anomalies are detected. You'll design, build, and deploy a small feature end-to-end.

## Interview Structure

### Part 1: System Design (15 min)
Discuss requirements, propose architecture, identify components (frontend, backend, DB, APIs, deployment).

### Part 2: Backend - NestJS (30 min)
Implement an API endpoint in NestJS to store and retrieve patient alerts.

### Part 3: Frontend - Angular (15 min)
Implement a simple page to list alerts and their status.

### Part 4: Deployment & Containerization (20 min)
Describe Docker containerization setup and deployment strategy.

### Part 5: Discussion & Wrap-Up (10 min)
Discuss trade-offs, scalability, security, and HIPAA compliance.

## Case Study

### Existing Features (Already Implemented)
- View a list of patient ECG alerts with different statuses (pending, reviewed)
- Mark an alert as revie mwed with doctor notes
- Filter alerts by status
- Mock data service with 20 realistic ECG alerts (no escalated alerts initially)

### Interview Task: Implement Alert Escalation
**Your task:** Add the missing escalation feature that allows doctors to:
- **Escalate high-risk alerts** by clicking an "Escalate" button
- **Update alert status** from pending/reviewed to escalated
- **Track escalation timestamp** when alerts are escalated

The escalation functionality has been intentionally removed for you to implement during the interview.

### Technical Stack
- **Frontend:** Angular
- **Backend:** NestJS + Mock Data Service
- **Deployment:** Docker Compose
- **Data:** In-memory mock service with sample alerts

## Candidate Notes

The project includes a working healthcare alert management system. During the interview, you will:

1. **Review the existing codebase** and understand the architecture
2. **Implement the missing escalation feature** including:
   - Backend API endpoint (`PATCH /api/alerts/:id/escalate`)
   - Frontend service method (`escalateAlert`)
   - UI button and click handler
3. **Test your implementation** using the provided development environment
4. **Discuss** your approach, trade-offs, and potential improvements

Feel free to ask clarifying questions.

## 🚀 Quick Start

This project includes a comprehensive Makefile for easy development workflow automation.

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **Make** (usually pre-installed on macOS/Linux)

*Note: Docker is completely optional. The development stack runs entirely with Node.js and uses mock data.*

### Initialize Workspace
```bash
# Bootstrap the entire workspace
make init
```

### Start Development Stack
```bash
# Start backend + frontend with mock data
make start
```

### Access Applications
- **Frontend Dashboard**: http://localhost:9200
- **Backend API**: http://localhost:9009/api
- **API Health Check**: http://localhost:9009/api/health

### Available Commands

**Development (Node.js only):**
```bash
make help          # Show all available commands
make init          # Initialize workspace (install dependencies)
make start         # Start development stack (backend + frontend)
make stop          # Stop all services
make status        # Check service status
make test          # Run all tests
make clean         # Clean workspace
make logs          # View service logs
```

**Optional Docker Commands:**
```bash
make docker-build  # Build Docker images (optional)
make docker-start  # Start with Docker Compose (optional)
```

## 📁 Project Structure
```
├── backend/           # NestJS API application with mock data
├── frontend/          # Angular dashboard application
├── Makefile          # Development workflow automation
├── docker-compose.yml # Docker containerization configuration
└── README.md         # This file
```

## 📖 Detailed Documentation
- [Backend README](./backend/README.md) - NestJS API documentation
- [Frontend README](./frontend/README.md) - Angular application guide
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment instructions