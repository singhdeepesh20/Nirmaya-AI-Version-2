import pytest

from app.core.security import get_current_user
from app.main import app


@pytest.mark.asyncio
async def test_protected_endpoint_requires_authentication(client):
    app.dependency_overrides.pop(get_current_user)
    response = await client.get("/api/v1/users/me")
    assert response.status_code == 401
    assert response.json()["error"]["code"] == "UNAUTHORIZED"
