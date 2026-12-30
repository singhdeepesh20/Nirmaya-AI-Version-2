from fastapi import APIRouter

from app.api.v1.endpoints import chat, documents, insights, users
from app.schemas import ErrorResponse

router = APIRouter(
    responses={
        401: {"model": ErrorResponse, "description": "Authentication required or token invalid."},
        403: {
            "model": ErrorResponse,
            "description": "Caller is not allowed to perform this action.",
        },
        404: {"model": ErrorResponse, "description": "Resource not found or not owned by caller."},
        409: {"model": ErrorResponse, "description": "Resource state conflicts with the request."},
        413: {"model": ErrorResponse, "description": "Configured request size limit exceeded."},
        422: {"model": ErrorResponse, "description": "Request validation failed."},
        503: {"model": ErrorResponse, "description": "Database or required service unavailable."},
    }
)
router.include_router(users.router)
router.include_router(documents.router)
router.include_router(chat.router)
router.include_router(insights.router)
