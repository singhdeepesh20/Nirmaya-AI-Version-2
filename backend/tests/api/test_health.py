import pytest


@pytest.mark.asyncio
async def test_health_returns_process_status(client):
    response = await client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert response.headers.get("x-request-id")
