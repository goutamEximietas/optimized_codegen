"""
E2E test script for order tracking user journey
"""

from selenium import webdriver
from selenium.webdriver.common.by import By
import unittest
import time

class TestOrderTracking(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.driver.get("http://localhost:3000")

    def test_track_order(self):
        driver = self.driver
        # Login
        driver.find_element(By.ID, "username").send_keys("testuser")
        driver.find_element(By.ID, "password").send_keys("password")
        driver.find_element(By.ID, "login_button").click()
        time.sleep(2)

        # Navigate to tracking page
        driver.find_element(By.ID, "nav-tracking").click()
        time.sleep(1)

        # Enter order ID
        driver.find_element(By.ID, "order_id_input").send_keys("order123")
        driver.find_element(By.ID, "track_button").click()
        time.sleep(2)

        # Verify tracking status
        status = driver.find_element(By.ID, "order_status").text
        self.assertIn("In Transit", status)

    def tearDown(self):
        self.driver.quit()

if __name__ == '__main__':
    unittest.main()
