-- Lua script to cache session data with expiration
local session_key = KEYS[1]
local session_data = ARGV[1]
local expiration = tonumber(ARGV[2]) -- seconds

redis.call('SET', session_key, session_data)
redis.call('EXPIRE', session_key, expiration)

return true
