#!/bin/bash
# Restore test script to verify backups

DB_NAME=task_management_test
BACKUP_DIR=/var/backups/postgres
S3_BUCKET=s3://my-backup-bucket

# Download latest full backup
aws s3 cp $S3_BUCKET/full_backup_$(date +"%Y-%m-%d" --date='last sunday').dump $BACKUP_DIR/full_backup_test.dump

# Drop and recreate test database
psql -c "DROP DATABASE IF EXISTS $DB_NAME;"
psql -c "CREATE DATABASE $DB_NAME;"

# Restore backup
pg_restore -d $DB_NAME $BACKUP_DIR/full_backup_test.dump

# Run simple validation query
psql -d $DB_NAME -c "SELECT COUNT(*) FROM orders;"
