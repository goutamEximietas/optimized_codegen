from neo4j import GraphDatabase
from app.core.config import settings

class Neo4jDriver:
    def __init__(self):
        self.driver = GraphDatabase.driver(settings.neo4j_uri, auth=(settings.neo4j_user, settings.neo4j_password))

    def close(self):
        self.driver.close()

    def create_order_node(self, order_id: str):
        with self.driver.session() as session:
            session.run("CREATE (o:Order {orderId: $order_id})", order_id=order_id)
