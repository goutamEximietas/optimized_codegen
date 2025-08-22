-- Enable pgcrypto extension for encryption
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Example: Encrypt sensitive column data using AES-256
-- Encrypt
UPDATE orders SET status = pgp_sym_encrypt(status::text, 'encryption_key', 'cipher-algo=aes256');

-- Decrypt
SELECT pgp_sym_decrypt(status::bytea, 'encryption_key') AS status_decrypted FROM orders;
