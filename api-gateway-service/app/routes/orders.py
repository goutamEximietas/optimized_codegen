from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel, Field
from typing import List
import uuid
import logging

logger = logging.getLogger("api-gateway")

router = APIRouter(prefix="/api/v1/orders", tags=["Orders"])

class OrderItem(BaseModel):
    productId: str
    quantity: int

class OrderRequest(BaseModel):
    customerId: str
    items: List[OrderItem]

class OrderResponse(BaseModel):
    orderId: str
    status: str
    createdAt: str

orders_db = []

@router.post("/", response_model=OrderResponse, status_code=201)
async def create_order(order: OrderRequest, request: Request):
    trace_id = request.headers.get("X-Trace-Id", str(uuid.uuid4()))
    logger.info(f"[{trace_id}] Received create order request")
    order_id = str(uuid.uuid4())
    status = "CREATED"
    created_at = "2024-01-01T00:00:00Z"  # Placeholder
    order_response = OrderResponse(orderId=order_id, status=status, createdAt=created_at)
    orders_db.append(order_response)
    logger.info(f"[{trace_id}] Order created with ID: {order_id}")
    return order_response

@router.get("/", response_model=List[OrderResponse])
async def list_orders(request: Request):
    trace_id = request.headers.get("X-Trace-Id", str(uuid.uuid4()))
    logger.info(f"[{trace_id}] Listing orders")
    return orders_db
