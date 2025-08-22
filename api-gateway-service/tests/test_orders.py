from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_create_order():
    order_data = {
        "customerId": "cust123",
        "items": [
            {"productId": "prod456", "quantity": 2}
        ]
    }
    response = client.post("/api/v1/orders/", json=order_data, headers={"Authorization": "Bearer token123", "X-Trace-Id": "trace-1"})
    assert response.status_code == 201
    json_resp = response.json()
    assert "orderId" in json_resp
    assert json_resp["status"] == "CREATED"

def test_list_orders():
    response = client.get("/api/v1/orders/", headers={"Authorization": "Bearer token123", "X-Trace-Id": "trace-2"})
    assert response.status_code == 200
    assert isinstance(response.json(), list)
