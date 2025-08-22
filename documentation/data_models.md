# Data Models

This document describes the data models used across backend services.

## Order Ingestion Service
- Order: id, orderId, productCode, quantity

## Inventory Management Service
- Inventory: productCode, quantity

## Warehouse Orchestration Service
- Warehouse Graph: nodes (orders, inventory, locations), relationships

## Security
- User roles and permissions

## External Integrations
- ERP data structures

---

Diagrams and ER models are maintained in the design repository.