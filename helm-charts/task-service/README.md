# Task Service Helm Chart

## Overview
This Helm chart deploys the Task Service microservice with configurable parameters for different environments.

## Installation
```bash
helm install task-service ./task-service -f values.yaml -f values-<environment>.yaml
```

Replace `<environment>` with one of `dev`, `qa`, `staging`, or `production`.

## Usage
- Customize values in the environment-specific values files.
- The chart includes resource requests and limits, readiness and liveness probes.

## Upgrade
```bash
helm upgrade task-service ./task-service -f values.yaml -f values-<environment>.yaml
```

## Rollback
```bash
helm rollback task-service <revision>
```

## Notes
- Ensure resource requests and limits are appropriate for your environment.
- Readiness and liveness probes help maintain application health.
