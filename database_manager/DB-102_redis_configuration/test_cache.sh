#!/bin/bash
# Test script for Redis caching

REDIS_CLI=redis-cli

# Test caching inventory item
$REDIS_CLI EVAL "local item_key = KEYS[1]; local item_value = ARGV[1]; local expiration = tonumber(ARGV[2]); redis.call('SET', item_key, item_value); redis.call('EXPIRE', item_key, expiration); return true" 1 inventory:1001 '{"name":"Widget","qty":50}' 3600

# Test caching session data
$REDIS_CLI EVAL "local session_key = KEYS[1]; local session_data = ARGV[1]; local expiration = tonumber(ARGV[2]); redis.call('SET', session_key, session_data); redis.call('EXPIRE', session_key, expiration); return true" 1 session:abcd1234 '{"user_id":1,"expires":"2024-12-31T23:59:59Z"}' 1800

# Check keys
$REDIS_CLI GET inventory:1001
$REDIS_CLI GET session:abcd1234
