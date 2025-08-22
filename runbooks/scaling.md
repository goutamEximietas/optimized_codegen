# Scaling Runbook

## Kubernetes Scaling
- Use Horizontal Pod Autoscaler (HPA) for automatic scaling.
- Manually scale deployments:
  ```bash
  kubectl scale deployment <deployment-name> --replicas=<count>
  ```

## Kafka Cluster Scaling
- Add broker nodes via AWS MSK console or Terraform.
- Monitor cluster load and adjust retention policies.

## Notes
- Coordinate scaling activities during low traffic periods.
