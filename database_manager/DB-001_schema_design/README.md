# DB-001: PostgreSQL Schema Design

## Overview
This document outlines the schema design for the following modules:
- Orders
- Inventory
- Stock Adjustments
- Warehouse Task Management

## Schema Design Goals
- Ensure data integrity and normalization
- Support transactional consistency
- Optimize for query performance
- Facilitate scalability and maintainability

## Tables
### Orders
- order_id (PK)
- customer_id
- order_date
- status
- total_amount

### Inventory
- item_id (PK)
- item_name
- description
- quantity_available
- warehouse_id

### Stock Adjustments
- adjustment_id (PK)
- item_id (FK)
- adjustment_type (addition, subtraction)
- quantity_changed
- adjustment_date
- reason

### Warehouse Task Management
- task_id (PK)
- task_type
- assigned_to
- status
- created_at
- updated_at

## Next Steps
- Implement these schemas in PostgreSQL (DB-101)
- Define stored procedures for transactional operations
