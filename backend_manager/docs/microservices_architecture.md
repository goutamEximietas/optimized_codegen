# Microservices Architecture for Task Management Application

## Overview
This document defines the microservices architecture for the backend of the task management application. The architecture consists of three main microservices:

- Order Ingestion Service
- Inventory Management Service
- Warehouse Orchestration Service

Each service is designed to be independently deployable, scalable, and maintainable, communicating asynchronously via Kafka topics and synchronously via REST APIs.

## Microservices

### 1. Order Ingestion Service
- Technology: Java 17, Spring Boot 3
- Responsibilities: Accept orders via REST API and CSV uploads, stage orders in PostgreSQL, publish order-created events to Kafka.

### 2. Inventory Management Service
- Technology: GoLang, Gin Framework
- Responsibilities: Consume order-created Kafka events, manage inventory state, expose REST APIs for inventory queries, use Redis for caching.

### 3. Warehouse Orchestration Service
- Technology: Python, FastAPI
- Responsibilities: Orchestrate warehouse operations, integrate with IoT devices via MQTT/gRPC, use Neo4j for graph data.

## Communication
- Kafka Topics:
  - order-created
  - inventory-reserved
  - order-status
- REST APIs for synchronous operations

## Data Storage
- PostgreSQL for order staging
- Redis for caching inventory data
- Neo4j for warehouse graph data

## Security
- OAuth2 and JWT for authentication and authorization
- API keys and RBAC for access control

## Error Handling
- Consistent error response format
- Logging with traceId correlation
- Retry and circuit breaker patterns

## Deployment
- Containerized microservices
- Kubernetes orchestration

## Monitoring
- Centralized logging
- Metrics and alerting
