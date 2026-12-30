"""JWT verification for isolated local development and Cognito production tokens."""

from typing import Any

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.database.connection import get_session
from app.database.models import User
from app.integrations.identity.cognito import verify_cognito_access_token
from app.repositories.user_repository import UserRepository

bearer = HTTPBearer(auto_error=False)


async def get_identity_claims(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
) -> dict[str, Any]:
    settings = get_settings()
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.")
    token = credentials.credentials
    try:
        if settings.auth_mode == "development":
            if not settings.dev_token_secret:
                raise ValueError("Development token signing secret is not configured.")
            claims = jwt.decode(token, settings.dev_token_secret, algorithms=["HS256"], audience="niramaya-local")
        elif settings.auth_mode == "cognito":
            if not all((settings.cognito_region, settings.cognito_user_pool_id, settings.cognito_client_id)):
                raise ValueError("Cognito configuration is incomplete.")
            claims = verify_cognito_access_token(token, settings)
        else:
            raise ValueError("Unsupported authentication mode.")
    except (jwt.PyJWTError, ValueError) as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid access token.") from exc
    if not claims.get("sub"):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid access token.")
    return claims


async def get_current_user(
    claims: dict[str, Any] = Depends(get_identity_claims),
    session: AsyncSession = Depends(get_session),
) -> User:
    repository = UserRepository(session)
    user = await repository.get_by_subject(claims["sub"])
    if user is None:
        email = claims.get("email")
        if not email:
            raise HTTPException(status_code=403, detail="Authenticated account has no email claim.")
        user = await repository.create_from_identity(
            subject=claims["sub"], email=email, full_name=claims.get("name", "")
        )
    return user
