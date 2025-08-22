# Order Ingestion Service

## Overview
This service handles order ingestion for the Task Management system. It provides REST API endpoints to create and list orders and integrates with Kafka to publish order-created events.

## Technologies
- Java 17
- Spring Boot 3
- Spring Kafka

## API Endpoints
- POST /api/v1/orders: Create a new order
- GET /api/v1/orders: List orders

## Kafka Topics
- order-created: Published when a new order is created

## Running the Service
1. Ensure Kafka is running on localhost:9092
2. Build the project:
   ```
   mvn clean package
   ```
3. Run the service:
   ```
   java -jar target/order-ingestion-service-1.0.0.jar
   ```

## Testing
- Unit and integration tests are located in `src/test/java`.
- Run tests with:
  ```
  mvn test
  ```

## Configuration
- Kafka bootstrap servers and other settings are in `src/main/resources/application.yml`.

## Logging
- Logs include traceId for request correlation.

## Error Handling
- Consistent error response format with errorCode, message, and traceId.

---

Created by SeniorBackendDeveloper for task BE-101.