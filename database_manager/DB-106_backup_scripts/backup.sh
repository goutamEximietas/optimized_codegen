#!/bin/bash
# Backup script for PostgreSQL databases

# Variables
DB_NAME=task_management
S3_BUCKET=s3://my-backup-bucket
BACKUP_DIR=/var/backups/postgres
DATE=$(date +"%Y-%m-%d")

mkdir -p $BACKUP_DIR

# Full backup on Sundays
if [ $(date +"%u") -eq 7 ]; then
    pg_dump -Fc $DB_NAME > $BACKUP_DIR/full_backup_$DATE.dump
    aws s3 cp $BACKUP_DIR/full_backup_$DATE.dump $S3_BUCKET/full_backup_$DATE.dump
else
    # Incremental backup (using WAL archiving or pg_rman recommended, simplified here)
    pg_dump -Fc --data-only $DB_NAME > $BACKUP_DIR/incremental_backup_$DATE.dump
    aws s3 cp $BACKUP_DIR/incremental_backup_$DATE.dump $S3_BUCKET/incremental_backup_$DATE.dump
fi
