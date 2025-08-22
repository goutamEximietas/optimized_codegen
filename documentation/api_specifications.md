# API Specifications

This document consolidates the API specifications for all backend services, aligned with OpenAPI 3.0 standards.

## Order Ingestion Service
- REST API for order creation and CSV upload
- Kafka topic: order-created

## Inventory Management Service
- REST API for inventory queries and updates
- Kafka topics: order-created, inventory-reserved

## Warehouse Orchestration Service
- REST API for warehouse operations
- Kafka topics: order-created, inventory-reserved, order-status
- MQTT for IoT telemetry
- gRPC for telemetry communication

## Security
- OAuth2 and JWT authentication
- API key management
- RBAC enforcement

## External Integrations
- SOAP ERP service

---

Detailed OpenAPI 3.0 YAML/JSON files are maintained within each service repository.