#!/bin/bash
# Kafka restore script

BACKUP_DIR=$1
if [ -z "$BACKUP_DIR" ]; then
  echo "Usage: $0 <backup-directory>"
  exit 1
fi

BROKER_LIST="broker1:9092,broker2:9092,broker3:9092"

for FILE in $(ls $BACKUP_DIR); do
  kafka-run-class.sh kafka.tools.ImportZkOffsets --broker-list $BROKER_LIST --input-file $BACKUP_DIR/$FILE
done

echo "Kafka restore completed from $BACKUP_DIR"
