"""
Load test script for order ingestion API
"""

import time
import requests
from concurrent.futures import ThreadPoolExecutor

API_URL = "http://localhost:8000/api/orders"
NUM_REQUESTS = 10000
MAX_WORKERS = 100

order_payload = {
    "order_id": "order123",
    "items": [{"item_id": "item1", "quantity": 1}],
    "customer_id": "cust123"
}

def send_order_request():
    response = requests.post(API_URL, json=order_payload)
    return response.status_code

if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = [executor.submit(send_order_request) for _ in range(NUM_REQUESTS)]
        results = [f.result() for f in futures]

    success_count = results.count(201)
    print(f"Successful requests: {success_count} / {NUM_REQUESTS}")
