"""
Integration tests for Kafka message flows in Task Management Web Application
"""

import unittest
from kafka import KafkaProducer, KafkaConsumer
import json
import time

class TestKafkaMessageFlows(unittest.TestCase):
    TOPIC = 'task_updates'
    BOOTSTRAP_SERVERS = ['localhost:9092']

    def setUp(self):
        self.producer = KafkaProducer(bootstrap_servers=self.BOOTSTRAP_SERVERS,
                                      value_serializer=lambda v: json.dumps(v).encode('utf-8'))
        self.consumer = KafkaConsumer(self.TOPIC,
                                      bootstrap_servers=self.BOOTSTRAP_SERVERS,
                                      auto_offset_reset='earliest',
                                      enable_auto_commit=True,
                                      group_id='test-group',
                                      value_deserializer=lambda m: json.loads(m.decode('utf-8')))

    def test_send_receive_message(self):
        test_message = {"task_id": 123, "status": "completed"}
        self.producer.send(self.TOPIC, test_message)
        self.producer.flush()

        time.sleep(1)  # Wait for message to be available

        for message in self.consumer:
            if message.value == test_message:
                self.assertEqual(message.value["status"], "completed")
                break

if __name__ == '__main__':
    unittest.main()
