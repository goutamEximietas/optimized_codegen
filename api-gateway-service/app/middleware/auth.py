from fastapi import Request, HTTPException
from fastapi.security import OAuth2PasswordBearer
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse
import logging

logger = logging.getLogger("api-gateway")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/token")

class AuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        token = request.headers.get("Authorization")
        trace_id = request.headers.get("X-Trace-Id", "")
        if not token:
            logger.warning(f"[{trace_id}] Missing Authorization header")
            return JSONResponse(status_code=401, content={"errorCode": "Unauthorized", "message": "Missing Authorization header", "traceId": trace_id})
        # TODO: Validate token (OAuth2, API Key, JWT)
        # For demo, accept any non-empty token
        response = await call_next(request)
        return response
