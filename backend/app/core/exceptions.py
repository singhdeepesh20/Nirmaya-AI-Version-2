"""Stable API error shape and exception handlers."""

import logging

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError
from starlette import status

logger = logging.getLogger("niramaya.errors")


def error_body(code: str, message: str, request_id: str) -> dict[str, object]:
    return {"error": {"code": code, "message": message, "request_id": request_id}}


def install_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(HTTPException)
    async def http_error(request: Request, exc: HTTPException) -> JSONResponse:
        codes = {
            status.HTTP_400_BAD_REQUEST: "BAD_REQUEST",
            status.HTTP_401_UNAUTHORIZED: "UNAUTHORIZED",
            status.HTTP_403_FORBIDDEN: "FORBIDDEN",
            status.HTTP_404_NOT_FOUND: "NOT_FOUND",
            status.HTTP_409_CONFLICT: "CONFLICT",
            status.HTTP_413_REQUEST_ENTITY_TOO_LARGE: "PAYLOAD_TOO_LARGE",
            status.HTTP_503_SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
        }
        safe_messages = {
            400: "The request could not be processed.",
            401: "Authentication is required.",
            403: "You are not allowed to perform this action.",
            404: "The requested resource could not be found.",
            409: "The request conflicts with the current resource state.",
            413: "The submitted payload is too large.",
            503: "The service is temporarily unavailable.",
        }
        status_code = exc.status_code
        return JSONResponse(
            status_code=status_code,
            content=error_body(
                codes.get(status_code, "REQUEST_ERROR"),
                str(exc.detail)
                if status_code in {400, 404, 409, 413}
                else safe_messages.get(status_code, "The request could not be processed."),
                request.state.request_id,
            ),
            headers={**(exc.headers or {}), "X-Request-ID": request.state.request_id},
        )

    @app.exception_handler(RequestValidationError)
    async def validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:
        return JSONResponse(
            status_code=422,
            content=error_body("VALIDATION_ERROR", "Request input is invalid.", request.state.request_id),
            headers={"X-Request-ID": request.state.request_id},
        )

    @app.exception_handler(SQLAlchemyError)
    async def database_error(request: Request, exc: SQLAlchemyError) -> JSONResponse:
        logger.error(
            "database operation failed",
            extra={
                "request_id": request.state.request_id,
                "error_code": "DATABASE_UNAVAILABLE",
                "exception_type": type(exc).__name__,
            },
        )
        return JSONResponse(
            status_code=503,
            content=error_body(
                "DATABASE_UNAVAILABLE",
                "The service is temporarily unavailable.",
                request.state.request_id,
            ),
            headers={"X-Request-ID": request.state.request_id},
        )

    @app.exception_handler(Exception)
    async def unexpected_error(request: Request, exc: Exception) -> JSONResponse:
        logger.error(
            "unhandled request failure",
            extra={
                "request_id": request.state.request_id,
                "error_code": "INTERNAL_ERROR",
                "exception_type": type(exc).__name__,
            },
        )
        return JSONResponse(
            status_code=500,
            content=error_body("INTERNAL_ERROR", "An unexpected error occurred.", request.state.request_id),
            headers={"X-Request-ID": request.state.request_id},
        )
