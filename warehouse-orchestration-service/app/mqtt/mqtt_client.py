import paho.mqtt.client as mqtt
import logging

logger = logging.getLogger("warehouse-orchestration")

class MQTTClient:
    def __init__(self, broker_host='localhost', broker_port=1883):
        self.client = mqtt.Client()
        self.broker_host = broker_host
        self.broker_port = broker_port

    def connect(self):
        self.client.on_connect = self.on_connect
        self.client.on_message = self.on_message
        self.client.connect(self.broker_host, self.broker_port, 60)
        self.client.loop_start()
        logger.info(f"Connected to MQTT broker at {self.broker_host}:{self.broker_port}")

    def on_connect(self, client, userdata, flags, rc):
        logger.info(f"Connected with result code {rc}")
        self.client.subscribe("iot/devices/#")

    def on_message(self, client, userdata, msg):
        logger.info(f"Received MQTT message on topic {msg.topic}: {msg.payload.decode()}")
        # TODO: Process message

    def publish(self, topic, payload):
        self.client.publish(topic, payload)
        logger.info(f"Published MQTT message to topic {topic}")
