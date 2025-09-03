# Healthcare ECG Alert Management System
# Makefile for development workflow automation

.PHONY: help init start stop clean test build logs status health dev-backend dev-frontend

# Default target
.DEFAULT_GOAL := help

# Colors for output
RED=\033[0;31m
GREEN=\033[0;32m
YELLOW=\033[1;33m
BLUE=\033[0;34m
NC=\033[0m # No Color

# Configuration
BACKEND_PORT=9009
FRONTEND_PORT=9200

help: ## Show this help message
	@echo "$(BLUE)Healthcare ECG Alert Management System$(NC)"
	@echo "$(BLUE)======================================$(NC)"
	@echo ""
	@echo "Available commands:"
	@echo ""
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(NC) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@echo ""

init: ## Initialize the workspace (install dependencies, setup environment)
	@echo "$(BLUE)🚀 Initializing Healthcare Workspace...$(NC)"
	@echo ""
	@$(MAKE) check-prerequisites
	@$(MAKE) install-dependencies
	@$(MAKE) setup-environment
	@echo ""
	@echo "$(GREEN)✅ Workspace initialization complete!$(NC)"
	@echo "$(YELLOW)🎯 Run 'make start' to start the development stack$(NC)"

start: ## Start the complete development stack (backend + frontend with mock data)
	@echo "$(BLUE)🚀 Starting Healthcare Development Stack...$(NC)"
	@echo ""
	@$(MAKE) start-backend &
	@sleep 3
	@$(MAKE) start-frontend &
	@echo ""
	@echo "$(GREEN)✅ Development stack started successfully!$(NC)"
	@echo ""
	@echo "$(YELLOW)📱 Frontend:$(NC) http://localhost:$(FRONTEND_PORT)"
	@echo "$(YELLOW)🔧 Backend:$(NC)  http://localhost:$(BACKEND_PORT)/api"
	@echo "$(YELLOW)💾 Data Source:$(NC) Mock data with 20 sample alerts"
	@echo ""
	@echo "$(BLUE)📋 Useful commands:$(NC)"
	@echo "  make status  - Check service status"
	@echo "  make logs    - View service logs"
	@echo "  make stop    - Stop all services"

stop: ## Stop all running services
	@echo "$(YELLOW)🛑 Stopping all services...$(NC)"
	@-pkill -f "ng serve" 2>/dev/null
	@-pkill -f "npm run start:dev" 2>/dev/null
	@-pkill -f "nest start" 2>/dev/null
	@echo "$(GREEN)✅ All services stopped$(NC)"

clean: ## Clean up workspace (remove node_modules, build artifacts)
	@echo "$(YELLOW)🧹 Cleaning workspace...$(NC)"
	@-rm -rf backend/node_modules
	@-rm -rf frontend/node_modules
	@-rm -rf backend/dist
	@-rm -rf frontend/dist
	@echo "$(GREEN)✅ Workspace cleaned$(NC)"

test: ## Run all tests (backend + frontend)
	@echo "$(BLUE)🧪 Running all tests...$(NC)"
	@echo ""
	@echo "$(YELLOW)Testing Backend...$(NC)"
	@cd backend && npm test
	@echo ""
	@echo "$(YELLOW)Testing Frontend...$(NC)"
	@cd frontend && npm test -- --watch=false --browsers=ChromeHeadless
	@echo ""
	@echo "$(GREEN)✅ All tests completed$(NC)"

build: ## Build all applications for production
	@echo "$(BLUE)🏗️  Building applications...$(NC)"
	@echo ""
	@echo "$(YELLOW)Building Backend...$(NC)"
	@cd backend && npm run build
	@echo ""
	@echo "$(YELLOW)Building Frontend...$(NC)"
	@cd frontend && npm run build
	@echo ""
	@echo "$(GREEN)✅ Build completed$(NC)"

# Optional Docker Commands (for containerized deployment)
docker-build: ## [OPTIONAL] Build Docker images for both applications
	@echo "$(BLUE)🐳 Building Docker images...$(NC)"
	@echo ""
	@echo "$(YELLOW)Building Backend Docker image...$(NC)"
	@cd backend && docker build -t healthcare-backend:latest .
	@echo ""
	@echo "$(YELLOW)Building Frontend Docker image...$(NC)"
	@cd frontend && docker build -t healthcare-frontend:latest .
	@echo ""
	@echo "$(GREEN)✅ Docker images built successfully$(NC)"

docker-start: ## [OPTIONAL] Start the stack using Docker Compose
	@echo "$(BLUE)🐳 Starting Docker stack...$(NC)"
	@docker-compose up -d
	@echo "$(GREEN)✅ Docker stack started$(NC)"
	@$(MAKE) status

logs: ## View logs from all services
	@echo "$(BLUE)📋 Service Logs$(NC)"
	@echo "$(BLUE)==============$(NC)"
	@echo ""
	@echo "$(YELLOW)Backend logs (last 20 lines):$(NC)"
	@-tail -n 20 backend/logs/app.log 2>/dev/null || echo "No backend logs found (run in console)"
	@echo ""
	@echo "$(YELLOW)Frontend logs:$(NC)"
	@echo "Frontend logs available in browser console and terminal where 'make start' was run"
	@echo ""

status: ## Check the status of all services
	@echo "$(BLUE)📊 Service Status$(NC)"
	@echo "$(BLUE)===============$(NC)"
	@echo ""
	@echo -n "$(YELLOW)Backend:$(NC)  "
	@if curl -s http://localhost:$(BACKEND_PORT)/api/health >/dev/null 2>&1; then \
		echo "$(GREEN)✅ Running$(NC)"; \
	else \
		echo "$(RED)❌ Stopped$(NC)"; \
	fi
	@echo -n "$(YELLOW)Frontend:$(NC) "
	@if curl -s http://localhost:$(FRONTEND_PORT) >/dev/null 2>&1; then \
		echo "$(GREEN)✅ Running$(NC)"; \
	else \
		echo "$(RED)❌ Stopped$(NC)"; \
	fi
	@echo -n "$(YELLOW)Data Source:$(NC) "
	@echo "$(GREEN)✅ Mock Data (20 alerts)$(NC)"
	@echo ""

health: ## Check health of all services with detailed information
	@echo "$(BLUE)🏥 Health Check$(NC)"
	@echo "$(BLUE)===============$(NC)"
	@echo ""
	@echo "$(YELLOW)Backend Health:$(NC)"
	@-curl -s http://localhost:$(BACKEND_PORT)/api/health | jq . 2>/dev/null || echo "Backend not responding"
	@echo ""
	@echo "$(YELLOW)Service Readiness:$(NC)"
	@-curl -s http://localhost:$(BACKEND_PORT)/api/health/ready | jq . 2>/dev/null || echo "Service not ready"
	@echo ""

# Internal targets
check-prerequisites:
	@echo "$(YELLOW)🔍 Checking prerequisites...$(NC)"
	@command -v node >/dev/null 2>&1 || { echo "$(RED)❌ Node.js is required but not installed.$(NC)" >&2; exit 1; }
	@command -v npm >/dev/null 2>&1 || { echo "$(RED)❌ npm is required but not installed.$(NC)" >&2; exit 1; }
	@echo "$(GREEN)✅ All prerequisites satisfied$(NC)"

# Database functions removed - using mock data instead
# setup-database:
# 	@echo "Database setup not needed - using mock data"

install-dependencies:
	@echo "$(YELLOW)📦 Installing dependencies...$(NC)"
	@echo "Installing backend dependencies..."
	@cd backend && npm install
	@echo "Installing frontend dependencies..."
	@cd frontend && npm install
	@command -v ng >/dev/null 2>&1 || npm install -g @angular/cli@17
	@echo "$(GREEN)✅ Dependencies installed$(NC)"

setup-environment:
	@echo "$(YELLOW)⚙️  Setting up environment files...$(NC)"
	@if [ ! -f backend/.env ]; then \
		echo "Creating backend/.env from template..."; \
		cp backend/.env.example backend/.env 2>/dev/null || echo "# Backend Environment Variables" > backend/.env; \
		echo "DATABASE_HOST=localhost" >> backend/.env; \
		echo "DATABASE_PORT=$(DB_PORT)" >> backend/.env; \
		echo "DATABASE_USERNAME=$(DB_USER)" >> backend/.env; \
		echo "DATABASE_PASSWORD=$(DB_PASSWORD)" >> backend/.env; \
		echo "DATABASE_NAME=$(DB_NAME)" >> backend/.env; \
		echo "NODE_ENV=development" >> backend/.env; \
		echo "PORT=$(BACKEND_PORT)" >> backend/.env; \
		echo "FRONTEND_URL=http://localhost:$(FRONTEND_PORT)" >> backend/.env; \
	fi
	@echo "$(GREEN)✅ Environment setup complete$(NC)"

# start-database: (Removed - using mock data)
# 	@echo "Database not needed - using mock data"

start-backend:
	@echo "$(YELLOW)🔧 Starting backend...$(NC)"
	@cd backend && npm run start:dev

start-frontend:
	@echo "$(YELLOW)📱 Starting frontend...$(NC)"
	@cd frontend && npm start

# Development helpers
dev-backend: ## Start only the backend in development mode
	@echo "$(YELLOW)🔧 Starting backend in development mode...$(NC)"
	@cd backend && npm run start:dev

dev-frontend: ## Start only the frontend in development mode
	@echo "$(YELLOW)📱 Starting frontend in development mode...$(NC)"
	@cd frontend && npm start

lint: ## Run linting for both applications
	@echo "$(BLUE)🔍 Running linters...$(NC)"
	@echo ""
	@echo "$(YELLOW)Linting Backend...$(NC)"
	@cd backend && npm run lint
	@echo ""
	@echo "$(YELLOW)Linting Frontend...$(NC)"
	@cd frontend && npm run lint
	@echo ""
	@echo "$(GREEN)✅ Linting completed$(NC)"

format: ## Format code for both applications
	@echo "$(BLUE)✨ Formatting code...$(NC)"
	@echo ""
	@echo "$(YELLOW)Formatting Backend...$(NC)"
	@cd backend && npm run format
	@echo ""
	@echo "$(YELLOW)Formatting Frontend...$(NC)"
	@cd frontend && npm run lint -- --fix
	@echo ""
	@echo "$(GREEN)✅ Code formatting completed$(NC)"

reset: ## Reset the entire workspace (clean + init)
	@echo "$(YELLOW)🔄 Resetting workspace...$(NC)"
	@$(MAKE) stop
	@$(MAKE) clean
	@$(MAKE) init
	@echo "$(GREEN)✅ Workspace reset completed$(NC)"

# Removed Kubernetes helpers - using Docker Compose for containerization

# Removed database helpers - using mock data instead of database

# Quick development commands
quick-start: ## Quick start for development (skip health checks)
	@$(MAKE) dev-backend &
	@sleep 3
	@$(MAKE) dev-frontend &
	@echo "$(GREEN)✅ Quick start completed$(NC)"

full-test: ## Run comprehensive tests including e2e
	@echo "$(BLUE)🧪 Running comprehensive tests...$(NC)"
	@$(MAKE) test
	@echo "$(YELLOW)Running E2E tests...$(NC)"
	@cd frontend && npm run e2e
	@echo "$(GREEN)✅ All tests completed$(NC)"

# Production helpers
prod-build: ## Build for production (Node.js builds only)
	@$(MAKE) build
	@echo ""
	@echo "$(BLUE)💡 Optional: Run 'make docker-build' to create Docker images$(NC)"

# Documentation
docs: ## Generate and serve documentation
	@echo "$(BLUE)📚 Generating documentation...$(NC)"
	@echo "Backend API documentation available at: http://localhost:$(BACKEND_PORT)/api"
	@echo "Frontend served at: http://localhost:$(FRONTEND_PORT)"
