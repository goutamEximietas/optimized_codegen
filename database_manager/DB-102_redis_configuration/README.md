# DB-102: Redis Caching Configuration

## Overview
This module configures Redis caching for inventory items and session management.

## Configuration Details
- Eviction Policy: allkeys-lru
- Data Expiration: Inventory items cached for 1 hour, sessions for 30 minutes

## Implementation
- Redis configuration file with eviction and expiration settings
- Sample scripts to set and get cache values

## Testing
- Instructions to test cache behavior and expiration

## Next Steps
- Implement Redis configuration
- Create test scripts
