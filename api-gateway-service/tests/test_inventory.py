from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_get_inventory_item():
    response = client.get("/api/v1/inventory/item1", headers={"Authorization": "Bearer token123", "X-Trace-Id": "trace-3"})
    assert response.status_code == 200
    json_resp = response.json()
    assert json_resp["itemId"] == "item1"

def test_adjust_inventory():
    adjustment_data = {
        "adjustments": [
            {"itemId": "item1", "adjustment": 5}
        ]
    }
    response = client.post("/api/v1/admin/inventory/adjustments", json=adjustment_data, headers={"Authorization": "Bearer token123", "X-Trace-Id": "trace-4"})
    assert response.status_code == 200
    json_resp = response.json()
    assert json_resp["success"] is True
