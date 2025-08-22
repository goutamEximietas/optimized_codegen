-- PostgreSQL schema for order staging
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL UNIQUE,
    product_code VARCHAR(255) NOT NULL,
    quantity INT NOT NULL
);
