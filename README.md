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

### Part 4: Deployment & Monitoring (20 min)
Describe Kubernetes deployment setup, basic monitoring, and alerting strategy.

### Part 5: Discussion & Wrap-Up (10 min)
Discuss trade-offs, scalability, security, and HIPAA compliance.

## Case Study

You are tasked with creating a feature that allows doctors to:
- View a list of patient ECG alerts (status: pending, reviewed, escalated)
- Mark an alert as reviewed
- The system must notify a monitoring dashboard if a high-risk alert is escalated

### Technical Stack
- **Frontend:** Angular
- **Backend:** NestJS + PostgreSQL
- **Deployment:** Kubernetes
- **Monitoring:** Prometheus + Grafana

## Candidate Notes

You will walk through your thought process while implementing:

1. A backend API in NestJS to manage ECG alerts
2. A frontend Angular component to list and update alert status
3. A deployment plan on Kubernetes with monitoring integration

Feel free to ask clarifying questions.