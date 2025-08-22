"""
E2E test script for order placement user journey
"""

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
import unittest
import time

class TestOrderPlacement(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.driver.get("http://localhost:3000")

    def test_place_order(self):
        driver = self.driver
        # Login
        driver.find_element(By.ID, "username").send_keys("testuser")
        driver.find_element(By.ID, "password").send_keys("password" + Keys.RETURN)
        time.sleep(2)

        # Navigate to order page
        driver.find_element(By.ID, "nav-orders").click()
        time.sleep(1)

        # Fill order form
        driver.find_element(By.ID, "item_id").send_keys("item123")
        driver.find_element(By.ID, "quantity").send_keys("2")
        driver.find_element(By.ID, "submit_order").click()
        time.sleep(2)

        # Verify order confirmation
        confirmation = driver.find_element(By.ID, "order_confirmation").text
        self.assertIn("Order placed successfully", confirmation)

    def tearDown(self):
        self.driver.quit()

if __name__ == '__main__':
    unittest.main()
