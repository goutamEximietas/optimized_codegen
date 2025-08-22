import requests
import time

# Performance test script simulating peak load

BASE_URL = "http://localhost:8080/api"

# Simulate concurrent users
CONCURRENT_USERS = 100

# Test data
TASK_DATA = {
    "title": "Performance Test Task",
    "description": "Testing performance under load",
    "dueDate": "2024-12-31"
}


def create_task():
    response = requests.post(f"{BASE_URL}/tasks", json=TASK_DATA)
    return response


def main():
    start_time = time.time()
    success_count = 0
    for _ in range(CONCURRENT_USERS):
        resp = create_task()
        if resp.status_code == 201:
            success_count += 1
    end_time = time.time()
    duration = end_time - start_time
    print(f"Created {success_count} tasks in {duration:.2f} seconds")


if __name__ == "__main__":
    main()
