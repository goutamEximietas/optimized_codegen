-- Orders Table Schema
CREATE TABLE IF NOT EXISTS orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL,
    order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL
);

-- Index for faster lookup by customer_id
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
