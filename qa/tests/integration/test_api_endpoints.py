"""
Integration tests for API endpoints of Task Management Web Application
"""

import unittest
import requests

class TestAPIEndpoints(unittest.TestCase):
    BASE_URL = "http://localhost:8000/api"

    def test_create_task(self):
        payload = {"title": "Integration Test Task", "description": "Test description", "assigned_to": "user1"}
        response = requests.post(f"{self.BASE_URL}/tasks", json=payload)
        self.assertEqual(response.status_code, 201)
        data = response.json()
        self.assertIn("id", data)

    def test_get_task(self):
        # Create a task first
        payload = {"title": "Integration Test Task", "description": "Test description", "assigned_to": "user1"}
        create_resp = requests.post(f"{self.BASE_URL}/tasks", json=payload)
        task_id = create_resp.json().get("id")

        # Get the task
        response = requests.get(f"{self.BASE_URL}/tasks/{task_id}")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["id"], task_id)

if __name__ == '__main__':
    unittest.main()
