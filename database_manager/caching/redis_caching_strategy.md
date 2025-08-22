# Redis Caching Strategy for Inventory Items and Session Data

## Overview
This document outlines the caching strategy for Redis to optimize inventory item retrieval and session management.

## Inventory Caching
- Cache Key Pattern: `inventory:item:<item_id>`
- Data Stored: Serialized JSON of inventory item details (product_name, quantity, warehouse_location, last_updated)
- Expiration: 1 hour TTL to ensure freshness
- Eviction Policy: `volatile-lru` to evict least recently used keys with expiration set

## Session Data Caching
- Cache Key Pattern: `session:<session_id>`
- Data Stored: User session data
- Expiration: 30 minutes TTL
- Eviction Policy: `allkeys-lru` to evict least recently used keys when memory limit is reached

## Configuration Recommendations
- Maxmemory: Set according to available system memory, e.g., 4GB
- Persistence: Use RDB snapshots for durability
- Monitoring: Use Redis INFO command and alerts for memory usage and eviction stats

## Sample Redis Configuration Snippet
```
maxmemory 4gb
maxmemory-policy volatile-lru
save 900 1
save 300 10
save 60 10000
```

## Sample Code Snippet (Python)
```python
import redis

r = redis.Redis(host='localhost', port=6379, db=0)

# Set inventory item cache
item_id = '123e4567-e89b-12d3-a456-426614174000'
cache_key = f"inventory:item:{item_id}"
item_data = {
    'product_name': 'Widget',
    'quantity': 100,
    'warehouse_location': 'A1',
    'last_updated': '2024-06-01T12:00:00Z'
}
r.set(cache_key, json.dumps(item_data), ex=3600)  # 1 hour TTL

# Get inventory item cache
cached_item = r.get(cache_key)
if cached_item:
    item = json.loads(cached_item)
    print(item)
else:
    print('Cache miss')
```

## Next Steps
- Implement Redis configuration on staging environment
- Integrate caching logic in application code
- Monitor cache hit/miss ratios and adjust TTLs as needed
