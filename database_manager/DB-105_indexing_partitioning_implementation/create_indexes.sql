-- Create indexes for frequently queried columns
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_inventory_item_name ON inventory(item_name);
CREATE INDEX IF NOT EXISTS idx_stock_adjustments_adjustment_date ON stock_adjustments(adjustment_date);
CREATE INDEX IF NOT EXISTS idx_warehouse_tasks_status ON warehouse_tasks(status);
