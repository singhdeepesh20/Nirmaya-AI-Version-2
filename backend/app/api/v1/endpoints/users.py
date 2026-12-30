from fastapi import APIRouter, Depends

from app.core.security import get_current_user
from app.database.models import User
from app.schemas.user import UserResponse

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserResponse, summary="Get the authenticated user's profile")
async def read_current_user(user: User = Depends(get_current_user)) -> User:
    """Return the profile associated with the verified identity subject."""
    return user
