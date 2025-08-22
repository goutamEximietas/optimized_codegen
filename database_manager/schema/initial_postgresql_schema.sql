-- Initial PostgreSQL Schema Design for Orders, Inventory, Stock Adjustments, Warehouse Tasks

-- Orders Table
CREATE TABLE orders (
    order_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    order_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    status VARCHAR(50) NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Inventory Table
CREATE TABLE inventory (
    item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL CHECK (quantity >= 0),
    warehouse_location VARCHAR(100),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Stock Adjustments Table
CREATE TABLE stock_adjustments (
    adjustment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id UUID NOT NULL REFERENCES inventory(item_id),
    adjustment_type VARCHAR(50) NOT NULL,
    quantity_change INT NOT NULL,
    adjustment_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
    reason TEXT
);

-- Warehouse Tasks Table
CREATE TABLE warehouse_tasks (
    task_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_type VARCHAR(100) NOT NULL,
    assigned_to UUID,
    status VARCHAR(50) NOT NULL,
    scheduled_time TIMESTAMP WITH TIME ZONE,
    completed_time TIMESTAMP WITH TIME ZONE
);

-- Indexes for performance
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_inventory_product_name ON inventory(product_name);
CREATE INDEX idx_stock_adjustments_item_id ON stock_adjustments(item_id);
CREATE INDEX idx_warehouse_tasks_status ON warehouse_tasks(status);

-- Notes:
-- gen_random_uuid() requires the pgcrypto extension enabled.
-- This schema is a starting point and will be refined based on further requirements.
