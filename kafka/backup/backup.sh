#!/bin/bash
# Kafka backup script

BROKER_LIST="broker1:9092,broker2:9092,broker3:9092"
TOPICS=$(kafka-topics.sh --bootstrap-server $BROKER_LIST --list)
BACKUP_DIR="/backups/kafka/$(date +%Y%m%d%H%M%S)"
mkdir -p $BACKUP_DIR

for TOPIC in $TOPICS; do
  kafka-run-class.sh kafka.tools.ExportZkOffsets --broker-list $BROKER_LIST --topic $TOPIC --output-dir $BACKUP_DIR
done

echo "Kafka backup completed at $BACKUP_DIR"
