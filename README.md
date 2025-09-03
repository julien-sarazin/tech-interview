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

You are tasked with creating a feature that allows doctors to:
- View a list of patient ECG alerts (status: pending, reviewed, escalated)
- Mark an alert as reviewed
- The system must notify a monitoring dashboard if a high-risk alert is escalated

### Technical Stack
- **Frontend:** Angular
- **Backend:** NestJS + Mock Data Service
- **Deployment:** Docker Compose
- **Data:** In-memory mock service with sample alerts

## Candidate Notes

You will walk through your thought process while implementing:

1. A backend API in NestJS to manage ECG alerts with mock data
2. A frontend Angular component to list and update alert status
3. A containerized deployment plan using Docker Compose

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