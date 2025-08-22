import paho.mqtt.client as mqtt
from app.core.config import settings
import logging

class MQTTClient:
    def __init__(self):
        self.client = mqtt.Client()
        self.client.on_connect = self.on_connect
        self.client.on_message = self.on_message

    def on_connect(self, client, userdata, flags, rc):
        logging.info(f"Connected to MQTT broker with result code {rc}")
        client.subscribe("iot/telemetry")

    def on_message(self, client, userdata, msg):
        logging.info(f"Received MQTT message on topic {msg.topic}: {msg.payload.decode()}")
        # TODO: Process telemetry data

    def start(self):
        self.client.connect(settings.mqtt_broker_host, settings.mqtt_broker_port, 60)
        self.client.loop_start()

    def stop(self):
        self.client.loop_stop()
        self.client.disconnect()
