# Infrastructure Code Guidelines

## AWS-only Resource Usage
- All infrastructure must be provisioned using AWS native resources.
- Use Terraform or CloudFormation with AWS providers.
- Avoid third-party or non-AWS resources.

## Code Review
- Enforce AWS resource usage in PR reviews.
- Validate Terraform plans for compliance.

## Security
- Follow AWS best practices for IAM, networking, and encryption.

## Documentation
- Maintain up-to-date documentation for all infrastructure code.
