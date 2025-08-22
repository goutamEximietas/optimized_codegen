#!/bin/bash
# Script to trigger secrets rotation in AWS Secrets Manager

SECRET_ID="my-db-secret"

# Rotate the secret using AWS CLI
aws secretsmanager rotate-secret --secret-id $SECRET_ID

if [ $? -eq 0 ]; then
  echo "Secret rotation triggered successfully for $SECRET_ID"
else
  echo "Failed to trigger secret rotation for $SECRET_ID" >&2
  exit 1
fi
