import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
import time

class TaskManagementE2ETest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        chrome_options = Options()
        chrome_options.add_argument('--headless')
        chrome_options.add_argument('--no-sandbox')
        chrome_options.add_argument('--disable-dev-shm-usage')
        cls.driver = webdriver.Chrome(options=chrome_options)
        cls.driver.implicitly_wait(10)
        cls.base_url = "http://localhost:3000"

    def test_task_creation_and_management(self):
        driver = self.driver
        driver.get(f"{self.base_url}/login")

        # Login
        username_input = driver.find_element(By.ID, "username")
        password_input = driver.find_element(By.ID, "password")
        login_button = driver.find_element(By.ID, "loginButton")

        username_input.send_keys("testuser")
        password_input.send_keys("password123")
        login_button.click()

        # Wait for dashboard
        time.sleep(2)

        # Navigate to task creation
        create_task_button = driver.find_element(By.ID, "createTaskButton")
        create_task_button.click()

        # Fill task form
        title_input = driver.find_element(By.ID, "taskTitle")
        description_input = driver.find_element(By.ID, "taskDescription")
        due_date_input = driver.find_element(By.ID, "taskDueDate")
        submit_button = driver.find_element(By.ID, "submitTaskButton")

        title_input.send_keys("E2E Test Task")
        description_input.send_keys("Task created during E2E test")
        due_date_input.send_keys("2024-12-31")
        submit_button.click()

        # Wait for task list update
        time.sleep(2)

        # Verify task appears in list
        tasks = driver.find_elements(By.CLASS_NAME, "taskItem")
        task_titles = [task.find_element(By.CLASS_NAME, "taskTitle").text for task in tasks]
        self.assertIn("E2E Test Task", task_titles)

    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

if __name__ == "__main__":
    unittest.main()
