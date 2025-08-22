#!/bin/bash
# Kafka topic creation script

KAFKA_BIN_DIR=/usr/local/kafka/bin

# Create topics with 3 partitions and replication factor 1
$KAFKA_BIN_DIR/kafka-topics.sh --create --topic orders --partitions 3 --replication-factor 1 --config retention.ms=604800000
$KAFKA_BIN_DIR/kafka-topics.sh --create --topic inventory_updates --partitions 3 --replication-factor 1 --config retention.ms=604800000
$KAFKA_BIN_DIR/kafka-topics.sh --create --topic stock_adjustments --partitions 3 --replication-factor 1 --config retention.ms=604800000
$KAFKA_BIN_DIR/kafka-topics.sh --create --topic warehouse_tasks --partitions 3 --replication-factor 1 --config retention.ms=604800000

# Create Dead Letter Queue topic
$KAFKA_BIN_DIR/kafka-topics.sh --create --topic dlq --partitions 1 --replication-factor 1 --config retention.ms=604800000
