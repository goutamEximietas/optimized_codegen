# Order Ingestion Service

## Overview
This service handles order ingestion via REST API and CSV uploads, stages orders in PostgreSQL, and publishes order-created events to Kafka.

## Technologies
- Java 17
- Spring Boot 3
- PostgreSQL
- Kafka
- Apache Commons CSV

## Setup
1. Configure PostgreSQL database and update `application.yml` with connection details.
2. Run the schema script located at `src/main/resources/db/schema.sql` to create necessary tables.
3. Configure Kafka broker at `localhost:9092` or update `application.yml` accordingly.

## Running the Service
- Build the project with Maven: `mvn clean install`
- Run the application: `mvn spring-boot:run`

## API Endpoints
- `POST /api/v1/orders` - Create a new order
- `POST /api/v1/orders/upload` - Upload CSV file with orders

## Testing
- Unit and integration tests are included.
- Run tests with: `mvn test`

## Documentation
- API documentation is available at `/swagger-ui.html` when the service is running.

## Notes
- Kafka topic `order-created` must exist and be accessible.
- Ensure proper error handling and logging are configured.
