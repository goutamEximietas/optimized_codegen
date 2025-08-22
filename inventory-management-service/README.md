# Inventory Management Service

## Overview
This service manages inventory for the Task Management system. It provides REST API endpoints to get inventory item details and adjust inventory quantities. It integrates with Kafka for asynchronous messaging.

## Technologies
- Go 1.19
- Gin Framework
- Kafka (segmentio/kafka-go)
- Logrus for logging

## API Endpoints
- GET /api/v1/inventory/{itemId}: Get inventory details for an item
- POST /api/v1/admin/inventory/adjustments: Adjust inventory quantities

## Kafka Topics
- inventory-reserved: Consumed to update inventory when reserved
- inventory-updates: Produced when inventory is adjusted

## Running the Service
1. Ensure Kafka is running on localhost:9092
2. Build the project:
   ```
   go build -o inventory-management-service ./cmd/inventory
   ```
3. Run the service:
   ```
   ./inventory-management-service
   ```

## Testing
- Unit and integration tests are located in the internal directory.
- Run tests with:
  ```
  go test ./...
  ```

## Configuration
- Kafka brokers and other settings are hardcoded for demo; can be externalized.

## Logging
- Logs include traceId for request correlation.

## Error Handling
- Consistent error response format with errorCode, message, and traceId.

---

Created by SeniorBackendDeveloper for task BE-102.