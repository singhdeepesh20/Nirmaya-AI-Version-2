"""FastAPI application entry point."""

import logging
import time
from uuid import uuid4

from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from starlette.middleware.base import RequestResponseEndpoint

from app.api.v1.router import router as v1_router
from app.core.config import get_settings
from app.core.exceptions import install_exception_handlers
from app.core.logging import configure_logging

settings = get_settings()
configure_logging(settings.log_level)
logger = logging.getLogger("niramaya.api")

app = FastAPI(
    title=settings.app_name,
    description="Backend foundation for the Niramaya AI healthcare information platform.",
    version="0.1.0",
    openapi_url=f"{settings.api_v1_prefix}/openapi.json",
    docs_url=f"{settings.api_v1_prefix}/docs",
    redoc_url=f"{settings.api_v1_prefix}/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-Request-ID"],
)
install_exception_handlers(app)
app.include_router(v1_router, prefix=settings.api_v1_prefix)


class HealthResponse(BaseModel):
    """Operational health response; does not imply database readiness."""

    status: str
    service: str


@app.middleware("http")
async def request_context(request: Request, call_next: RequestResponseEndpoint) -> Response:
    """Assign a request ID and emit a payload-free operational access log."""
    # Use a server-generated ID so clients cannot inject arbitrary values into logs/headers.
    request_id = str(uuid4())
    request.state.request_id = request_id
    started = time.perf_counter()
    response = await call_next(request)
    response.headers["X-Request-ID"] = request_id
    logger.info(
        "request completed",
        extra={
            "request_id": request_id,
            "method": request.method,
            "path": request.url.path,
            "status_code": response.status_code,
            "duration_ms": round((time.perf_counter() - started) * 1000, 2),
        },
    )
    return response


@app.get(
    "/health",
    response_model=HealthResponse,
    tags=["Operations"],
    summary="Check whether the API process is responding",
    description="Returns process health only. Database and external-service readiness are not checked.",
)
async def health_check() -> HealthResponse:
    """Report that the API process can accept requests."""
    return HealthResponse(status="ok", service=settings.app_name)
