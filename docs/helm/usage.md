# Helm Chart Usage for Task Management Application

## Chart Structure
- `base/`: Contains the core Helm chart templates and default values.
- `environments/`: Contains environment-specific values files (dev, qa, staging, production).

## Deployment
To deploy the application to a specific environment, use the following command:

```bash
helm upgrade --install task-management ./helm-charts/base \
  -f ./helm-charts/environments/<environment>/values.yaml
```

Replace `<environment>` with one of `dev`, `qa`, `staging`, or `production`.

## Configuration
- Use the values files to customize replica counts, image tags, service types, and resource limits per environment.
- Environment variables and secrets can be injected via Helm templates.

## Notes
- Ensure Kubernetes context is set to the target cluster and namespace before deployment.
- Use Helm lint to validate charts before deployment:

```bash
helm lint ./helm-charts/base
```
