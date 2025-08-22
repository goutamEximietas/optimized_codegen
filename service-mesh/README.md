# Istio Service Mesh Configuration

This directory contains Istio configuration files for the task management application.

## Overview
- Implements JWT validation for secure authentication.
- Defines traffic routing policies for canary and blue-green deployments.

## Configuration Files
- virtual-service.yaml: Defines routing rules.
- destination-rule.yaml: Configures subsets and policies.
- jwt-policy.yaml: Enforces JWT validation.

## Setup Instructions
1. Apply DestinationRule and VirtualService to the cluster.
2. Configure JWT policy with the issuer and JWKS URI.
3. Use labels to control traffic routing for canary or blue-green deployments.

## Testing
- Use curl or HTTP clients with JWT tokens to test access.
- Verify traffic routing by checking pod labels and request distribution.
