from fastapi import FastAPI
from app.api import router

app = FastAPI(title="Warehouse Orchestration Service", version="1.0.0")

app.include_router(router)

@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "ok"}
