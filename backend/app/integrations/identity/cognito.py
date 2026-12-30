"""Cognito access-token verification isolated from route and business logic."""

from functools import lru_cache
from typing import Any

import jwt

from app.core.config import Settings


@lru_cache(maxsize=8)
def _jwks_client(uri: str) -> jwt.PyJWKClient:
    return jwt.PyJWKClient(uri, cache_keys=True)


def verify_cognito_access_token(token: str, settings: Settings) -> dict[str, Any]:
    """Verify signature, issuer, expiration, token use, and configured app client."""
    uri = f"{settings.cognito_issuer}/.well-known/jwks.json"
    signing_key = _jwks_client(uri).get_signing_key_from_jwt(token).key
    claims = jwt.decode(
        token,
        signing_key,
        algorithms=["RS256"],
        issuer=settings.cognito_issuer,
        options={"verify_aud": False},
    )
    if claims.get("client_id") != settings.cognito_client_id or claims.get("token_use") != "access":
        raise jwt.InvalidTokenError("Token is not an access token for this Cognito client.")
    return claims
