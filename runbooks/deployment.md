# Deployment Runbook

## Overview
This runbook describes the deployment procedures for the Task Management application.

## CI/CD Pipeline Usage
- Use GitFlow branching strategy.
- Ensure all pipeline stages (lint, SAST, DAST, dependency scan) pass before deployment.

## Helm Chart Deployment
- Deploy using Helm with environment-specific values files.
- Example:
  ```bash
  helm upgrade --install task-management ./helm-charts/base -f ./helm-charts/environments/dev/values.yaml
  ```

## Rollback
- Use Helm rollback command:
  ```bash
  helm rollback task-management <revision>
  ```

## Notes
- Monitor deployment status with kubectl and Grafana dashboards.
