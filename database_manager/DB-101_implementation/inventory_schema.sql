-- Inventory Table Schema
CREATE TABLE IF NOT EXISTS inventory (
    item_id SERIAL PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    description TEXT,
    quantity_available INT NOT NULL DEFAULT 0,
    warehouse_id INT NOT NULL
);

-- Index for faster lookup by warehouse_id
CREATE INDEX IF NOT EXISTS idx_inventory_warehouse_id ON inventory(warehouse_id);
