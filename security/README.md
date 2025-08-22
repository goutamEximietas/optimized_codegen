# Security Components

## Overview
This module provides middleware and utilities for OAuth2 authentication, JWT validation, API key management, and Role-Based Access Control (RBAC).

## Components

### OAuth2 and JWT Middleware
- Validates Bearer tokens in Authorization headers.
- Parses and verifies JWT tokens.
- Extracts claims for downstream authorization.

### API Key Manager
- Manages API keys and associated roles.
- Provides validation for incoming API keys.

### RBAC Middleware
- Enforces role-based access control based on JWT claims.

## Usage
- Integrate middleware in service routers.
- Configure secret keys and API keys securely.

## Testing
- Unit tests cover all components with >80% coverage.

## Security Best Practices
- Use HTTPS for all communications.
- Rotate keys regularly.
- Monitor authentication and authorization logs.
