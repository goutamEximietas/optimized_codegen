# Secrets Management

This directory contains configuration and documentation for managing secrets using AWS Secrets Manager.

## Overview
We use AWS Secrets Manager to securely store and manage secrets such as database credentials, API keys, and other sensitive information.

## Secrets Lifecycle Management
- Secrets are created and rotated automatically using AWS Secrets Manager.
- Kubernetes pods access secrets securely via IAM roles and Kubernetes service accounts.
- Secrets are injected into pods as environment variables or mounted volumes using the AWS Secrets Manager CSI driver.

## Setup Instructions
1. Ensure AWS Secrets Manager is configured with the required secrets.
2. Deploy the AWS Secrets Manager CSI driver in the Kubernetes cluster.
3. Annotate Kubernetes service accounts with IAM roles that have permissions to access secrets.
4. Use the CSI driver volume mounts or environment variables in pod specs to inject secrets.

## Example Kubernetes Pod Spec Snippet
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: example-pod
spec:
  serviceAccountName: secrets-access-sa
  containers:
  - name: app
    image: myapp:latest
    env:
    - name: DB_PASSWORD
      valueFrom:
        secretKeyRef:
          name: db-secret
          key: password
    volumeMounts:
    - name: secrets-store-inline
      mountPath: "/mnt/secrets"
      readOnly: true
  volumes:
  - name: secrets-store-inline
    csi:
      driver: secrets-store.csi.k8s.io
      readOnly: true
      volumeAttributes:
        secretProviderClass: aws-secrets
```

## Rotation Procedures
- Configure rotation in AWS Secrets Manager console or via AWS CLI.
- Pods automatically get updated secrets on restart or via CSI driver refresh.

## Testing
- Use kubectl exec to verify secrets are mounted or environment variables are set.
- Validate IAM permissions and secret access logs.
