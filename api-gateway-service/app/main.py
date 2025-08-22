from fastapi import FastAPI
import logging
from app.middleware.auth import AuthMiddleware
from app.routes import orders, inventory

app = FastAPI()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("api-gateway")

app.add_middleware(AuthMiddleware)

app.include_router(orders.router)
app.include_router(inventory.router)

@app.get("/health")
async def health_check():
    return {"status": "ok"}
