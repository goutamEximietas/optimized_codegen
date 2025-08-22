"""
Unit tests for backend services of Task Management Web Application
"""

import unittest
from backend_services import TaskService, UserService

class TestTaskService(unittest.TestCase):
    def setUp(self):
        self.task_service = TaskService()

    def test_create_task(self):
        task = self.task_service.create_task("Test Task", "Description", "user1")
        self.assertIsNotNone(task)
        self.assertEqual(task.title, "Test Task")
        self.assertEqual(task.assigned_to, "user1")

    def test_get_task(self):
        task = self.task_service.create_task("Test Task", "Description", "user1")
        fetched_task = self.task_service.get_task(task.id)
        self.assertEqual(fetched_task.id, task.id)

class TestUserService(unittest.TestCase):
    def setUp(self):
        self.user_service = UserService()

    def test_create_user(self):
        user = self.user_service.create_user("user1", "User One")
        self.assertIsNotNone(user)
        self.assertEqual(user.username, "user1")

    def test_get_user(self):
        user = self.user_service.create_user("user1", "User One")
        fetched_user = self.user_service.get_user("user1")
        self.assertEqual(fetched_user.username, "user1")

if __name__ == '__main__':
    unittest.main()
