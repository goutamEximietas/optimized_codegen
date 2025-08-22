-- Lua script to cache inventory item with expiration
local item_key = KEYS[1]
local item_value = ARGV[1]
local expiration = tonumber(ARGV[2]) -- seconds

redis.call('SET', item_key, item_value)
redis.call('EXPIRE', item_key, expiration)

return true
