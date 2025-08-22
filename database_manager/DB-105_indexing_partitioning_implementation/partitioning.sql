-- Partitioning for Orders table by order_date (monthly range partitions)
CREATE TABLE orders_y2024m01 PARTITION OF orders
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
CREATE TABLE orders_y2024m02 PARTITION OF orders
    FOR VALUES FROM ('2024-02-01') TO ('2024-03-01');

-- Partitioning for Inventory table by warehouse_id (list partitioning)
CREATE TABLE inventory_warehouse_1 PARTITION OF inventory
    FOR VALUES IN (1);
CREATE TABLE inventory_warehouse_2 PARTITION OF inventory
    FOR VALUES IN (2);

-- Partitioning for Stock Adjustments table by adjustment_date (monthly range partitions)
CREATE TABLE stock_adjustments_y2024m01 PARTITION OF stock_adjustments
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
CREATE TABLE stock_adjustments_y2024m02 PARTITION OF stock_adjustments
    FOR VALUES FROM ('2024-02-01') TO ('2024-03-01');
