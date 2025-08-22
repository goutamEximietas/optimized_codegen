-- Test script for stored procedures

-- Test create_order
SELECT create_order(1, 'Pending', 100.00) AS new_order_id;

-- Test update_inventory_quantity
SELECT update_inventory_quantity(1, 10);

-- Test add_stock_adjustment
SELECT add_stock_adjustment(1, 'addition', 5, 'Restock');

-- Test update_warehouse_task_status
SELECT update_warehouse_task_status(1, 'Completed');
