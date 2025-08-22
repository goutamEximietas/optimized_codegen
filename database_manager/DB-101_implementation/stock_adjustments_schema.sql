-- Stock Adjustments Table Schema
CREATE TABLE IF NOT EXISTS stock_adjustments (
    adjustment_id SERIAL PRIMARY KEY,
    item_id INT NOT NULL REFERENCES inventory(item_id),
    adjustment_type VARCHAR(20) NOT NULL CHECK (adjustment_type IN ('addition', 'subtraction')),
    quantity_changed INT NOT NULL,
    adjustment_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reason TEXT
);

-- Index for faster lookup by item_id
CREATE INDEX IF NOT EXISTS idx_stock_adjustments_item_id ON stock_adjustments(item_id);
