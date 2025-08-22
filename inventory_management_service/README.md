# Inventory Management Service

## Overview
This service manages inventory state, consumes Kafka events, exposes REST APIs, and integrates Redis cache.

## Technologies
- GoLang
- Gin Framework
- Kafka
- Redis

## Setup
1. Configure Kafka brokers and Redis connection in `config/config.yaml`.
2. Build the service: `go build -o inventory_management_service main.go`
3. Run the service: `./inventory_management_service`

## API Endpoints
- `GET /api/v1/inventory/:productCode` - Get inventory quantity
- `POST /api/v1/inventory` - Set inventory quantity

## Testing
- Unit tests included.
- Run tests with: `go test ./...`

## Notes
- Kafka consumer currently logs messages; processing logic to be implemented.
