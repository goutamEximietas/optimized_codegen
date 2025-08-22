from fastapi import FastAPI
import logging

app = FastAPI()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("warehouse-orchestration")

@app.get("/health")
async def health_check():
    return {"status": "ok"}
