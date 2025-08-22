// Neo4j Data Model for Warehouse Route Planning

// Create constraints
CREATE CONSTRAINT ON (w:Warehouse) ASSERT w.id IS UNIQUE;
CREATE CONSTRAINT ON (l:Location) ASSERT l.id IS UNIQUE;
CREATE CONSTRAINT ON (t:Task) ASSERT t.id IS UNIQUE;

// Create nodes
CREATE (w1:Warehouse {id: 'WH1', name: 'Main Warehouse'});
CREATE (l1:Location {id: 'L1', name: 'Loading Dock'});
CREATE (l2:Location {id: 'L2', name: 'Storage Area'});
CREATE (t1:Task {id: 'T1', description: 'Pick items', status: 'pending'});

// Create relationships
CREATE (w1)-[:CONNECTS_TO {distance: 100}]->(l1);
CREATE (l1)-[:CONNECTS_TO {distance: 50}]->(l2);
CREATE (l2)-[:ASSIGNED_TO]->(t1);
