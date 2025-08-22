-- Test queries to verify index usage and partitioning

EXPLAIN ANALYZE SELECT * FROM orders WHERE status = 'Pending';
EXPLAIN ANALYZE SELECT * FROM inventory WHERE item_name = 'Widget';
EXPLAIN ANALYZE SELECT * FROM stock_adjustments WHERE adjustment_date >= '2024-01-01' AND adjustment_date < '2024-02-01';
