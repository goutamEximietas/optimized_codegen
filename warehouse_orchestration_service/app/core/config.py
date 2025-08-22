from pydantic import BaseSettings

class Settings(BaseSettings):
    kafka_bootstrap_servers: str = "localhost:9092"
    kafka_topic_order_created: str = "order-created"
    kafka_topic_inventory_reserved: str = "inventory-reserved"
    mqtt_broker_host: str = "localhost"
    mqtt_broker_port: int = 1883
    neo4j_uri: str = "bolt://localhost:7687"
    neo4j_user: str = "neo4j"
    neo4j_password: str = "password"

settings = Settings()
