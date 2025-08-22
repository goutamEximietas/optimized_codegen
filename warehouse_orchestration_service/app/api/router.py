from fastapi import APIRouter

router = APIRouter()

@router.get("/status")
async def status():
    return {"service": "Warehouse Orchestration", "status": "running"}
