# Troubleshooting Runbook

## Common Issues
- Deployment failures
- High resource usage
- Kafka consumer lag
- Service mesh connectivity issues

## Diagnostic Commands
- `kubectl get pods -n <namespace>`
- `kubectl logs <pod-name> -n <namespace>`
- `kubectl describe pod <pod-name> -n <namespace>`
- `kubectl get events -n <namespace>`

## Resolution Steps
- Check pod logs for errors.
- Verify resource limits and adjust if needed.
- Restart pods or services.
- Review Istio policies and configurations.

## Notes
- Document all troubleshooting steps and outcomes.
