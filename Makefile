.PHONY: help build up down test lint migrate session-start session-logs

help:
	@echo "Privileged Access Workstation - Management Commands"
	@echo "------------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "session-start      : Start a simulated privileged session"
	@echo "session-logs       : View privileged session audit logs"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api apps/worker core
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

session-start:
	docker-compose exec api python scripts/start-session/run.py --user admin@enterprise.com --role cloud-architect

session-logs:
	docker-compose exec api python scripts/audit/view_logs.py
