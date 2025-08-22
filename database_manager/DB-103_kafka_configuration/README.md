# DB-103: Kafka Topic Configuration

## Overview
This module configures Kafka topics, partitions, retention policies, and Dead Letter Queue (DLQ) for asynchronous messaging.

## Configuration Details
- Topics: orders, inventory_updates, stock_adjustments, warehouse_tasks
- Partitions: 3 per topic for parallelism
- Retention: 7 days (604800000 ms)
- DLQ: Configured for failed message handling

## Implementation
- Kafka topic creation script: create_topics.sh

## Testing
- Run create_topics.sh to create topics
- Use Kafka console producer and consumer to test message flow
- Verify DLQ receives failed messages
