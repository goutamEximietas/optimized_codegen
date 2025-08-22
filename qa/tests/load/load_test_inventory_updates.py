"""
Load test script for inventory update API
"""

import time
import requests
from concurrent.futures import ThreadPoolExecutor

API_URL = "http://localhost:8000/api/inventory/update"
NUM_REQUESTS = 10000
MAX_WORKERS = 100

inventory_payload = {
    "item_id": "item1",
    "quantity": 100
}

def send_inventory_update():
    response = requests.post(API_URL, json=inventory_payload)
    return response.status_code

if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = [executor.submit(send_inventory_update) for _ in range(NUM_REQUESTS)]
        results = [f.result() for f in futures]

    success_count = results.count(200)
    print(f"Successful inventory updates: {success_count} / {NUM_REQUESTS}")
