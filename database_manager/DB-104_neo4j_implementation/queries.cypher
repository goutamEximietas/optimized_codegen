// Cypher Queries for Warehouse Route Optimization

// Find shortest path between two locations
MATCH (start:Location {id: 'L1'}), (end:Location {id: 'L2'})
CALL algo.shortestPath.stream(start, end, 'distance')
YIELD nodeId, cost
RETURN algo.getNodeById(nodeId).name AS location, cost

// Find tasks assigned to a warehouse
MATCH (w:Warehouse {id: 'WH1'})-[:CONNECTS_TO*]->(l:Location)<-[:ASSIGNED_TO]-(t:Task)
RETURN t.id, t.description, t.status
