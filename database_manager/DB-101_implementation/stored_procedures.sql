-- Stored Procedures for transactional operations

-- Procedure to create a new order
CREATE OR REPLACE FUNCTION create_order(p_customer_id INT, p_status VARCHAR, p_total_amount NUMERIC)
RETURNS INT AS $$
DECLARE
    new_order_id INT;
BEGIN
    INSERT INTO orders (customer_id, status, total_amount)
    VALUES (p_customer_id, p_status, p_total_amount)
    RETURNING order_id INTO new_order_id;
    RETURN new_order_id;
END;
$$ LANGUAGE plpgsql;

-- Procedure to update inventory quantity
CREATE OR REPLACE FUNCTION update_inventory_quantity(p_item_id INT, p_quantity_change INT)
RETURNS VOID AS $$
BEGIN
    UPDATE inventory
    SET quantity_available = quantity_available + p_quantity_change
    WHERE item_id = p_item_id;
END;
$$ LANGUAGE plpgsql;

-- Procedure to add stock adjustment
CREATE OR REPLACE FUNCTION add_stock_adjustment(p_item_id INT, p_adjustment_type VARCHAR, p_quantity_changed INT, p_reason TEXT)
RETURNS VOID AS $$
BEGIN
    INSERT INTO stock_adjustments (item_id, adjustment_type, quantity_changed, reason)
    VALUES (p_item_id, p_adjustment_type, p_quantity_changed, p_reason);
    PERFORM update_inventory_quantity(p_item_id, CASE WHEN p_adjustment_type = 'addition' THEN p_quantity_changed ELSE -p_quantity_changed END);
END;
$$ LANGUAGE plpgsql;

-- Procedure to update warehouse task status
CREATE OR REPLACE FUNCTION update_warehouse_task_status(p_task_id INT, p_status VARCHAR)
RETURNS VOID AS $$
BEGIN
    UPDATE warehouse_tasks
    SET status = p_status
    WHERE task_id = p_task_id;
END;
$$ LANGUAGE plpgsql;
