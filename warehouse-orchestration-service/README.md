# Warehouse Orchestration Service

## Overview
This service orchestrates warehouse operations integrating with IoT devices via MQTT and gRPC. It provides REST API endpoints for order management.

## Technologies
- Python 3.10+
- FastAPI
- MQTT (paho-mqtt)
- gRPC

## API Endpoints
- POST /api/v1/orders: Create a new order
- GET /api/v1/orders: List orders

## Running the Service
1. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
2. Run the FastAPI app:
   ```
   uvicorn app.main:app --reload
   ```
3. Run the gRPC server:
   ```
   python -m app.grpc.grpc_server
   ```

## Testing
- Unit and integration tests are in the `tests` directory.
- Run tests with:
  ```
  pytest
  ```

## Logging
- Logs include traceId for request correlation.

## Error Handling
- Consistent error response format with errorCode, message, and traceId.

---

Created by SeniorBackendDeveloper for task BE-103.