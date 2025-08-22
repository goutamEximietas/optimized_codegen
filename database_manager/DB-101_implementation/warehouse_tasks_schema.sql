-- Warehouse Task Management Table Schema
CREATE TABLE IF NOT EXISTS warehouse_tasks (
    task_id SERIAL PRIMARY KEY,
    task_type VARCHAR(100) NOT NULL,
    assigned_to VARCHAR(100),
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Trigger to update updated_at on row modification
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_updated_at
BEFORE UPDATE ON warehouse_tasks
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
