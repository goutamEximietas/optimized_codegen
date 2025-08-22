from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel, Field
import logging

logger = logging.getLogger("api-gateway")

router = APIRouter(prefix="/api/v1/inventory", tags=["Inventory"])

class InventoryItem(BaseModel):
    itemId: str
    productId: str
    quantityAvailable: int

class InventoryAdjustment(BaseModel):
    itemId: str
    adjustment: int

class InventoryAdjustmentRequest(BaseModel):
    adjustments: list[InventoryAdjustment]

class InventoryAdjustmentResponse(BaseModel):
    success: bool
    message: str

inventory_db = {
    "item1": InventoryItem(itemId="item1", productId="prod1", quantityAvailable=100),
}

@router.get("/{itemId}", response_model=InventoryItem)
async def get_inventory_item(itemId: str, request: Request):
    trace_id = request.headers.get("X-Trace-Id", "")
    logger.info(f"[{trace_id}] Get inventory item request for {itemId}")
    item = inventory_db.get(itemId)
    if not item:
        logger.error(f"[{trace_id}] Inventory item {itemId} not found")
        raise HTTPException(status_code=404, detail="Inventory item not found")
    return item

@router.post("/admin/inventory/adjustments", response_model=InventoryAdjustmentResponse)
async def adjust_inventory(request: Request, adjustment_request: InventoryAdjustmentRequest):
    trace_id = request.headers.get("X-Trace-Id", "")
    logger.info(f"[{trace_id}] Adjust inventory request")
    for adj in adjustment_request.adjustments:
        item = inventory_db.get(adj.itemId)
        if item:
            item.quantityAvailable += adj.adjustment
        else:
            inventory_db[adj.itemId] = InventoryItem(itemId=adj.itemId, productId="unknown", quantityAvailable=adj.adjustment)
    return InventoryAdjustmentResponse(success=True, message="Inventory adjusted successfully")
