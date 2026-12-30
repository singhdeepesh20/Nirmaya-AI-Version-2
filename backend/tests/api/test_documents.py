from uuid import uuid4

import pytest

from app.core.security import get_current_user
from app.database.models import User
from app.main import app


@pytest.mark.asyncio
async def test_create_document_does_not_claim_file_upload(client):
    response = await client.post(
        "/api/v1/documents",
        json={"original_filename": "report.pdf", "file_type": "application/pdf", "file_size": 1234},
    )
    assert response.status_code == 202
    assert response.json()["document"]["upload_status"] == "pending"
    assert response.json()["upload_url"] is None
    assert "No file has been uploaded" in response.json()["message"]


@pytest.mark.asyncio
async def test_document_validation_rejects_empty_file(client):
    response = await client.post(
        "/api/v1/documents",
        json={"original_filename": "report.pdf", "file_type": "application/pdf", "file_size": 0},
    )
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"


@pytest.mark.asyncio
async def test_documents_list_supports_pagination_and_filter(client):
    for filename, category in (("a.pdf", "lab"), ("b.pdf", "scan")):
        await client.post(
            "/api/v1/documents",
            json={
                "original_filename": filename,
                "file_type": "application/pdf",
                "file_size": 42,
                "document_category": category,
            },
        )
    response = await client.get("/api/v1/documents?category=lab&limit=1&offset=0")
    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["document_category"] == "lab"


@pytest.mark.asyncio
async def test_document_from_another_user_is_hidden(client):
    created = await client.post(
        "/api/v1/documents",
        json={"original_filename": "private.pdf", "file_type": "application/pdf", "file_size": 42},
    )
    other = User(id=uuid4(), cognito_sub="other", email="other@example.invalid", full_name="Other")

    async def other_user() -> User:
        return other

    app.dependency_overrides[get_current_user] = other_user
    response = await client.get(f"/api/v1/documents/{created.json()['document']['id']}")
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_delete_hides_metadata_and_confirmation_does_not_claim_upload(client):
    created = await client.post(
        "/api/v1/documents",
        json={"original_filename": "report.pdf", "file_type": "application/pdf", "file_size": 43},
    )
    document_id = created.json()["document"]["id"]
    confirm = await client.post(f"/api/v1/documents/{document_id}/confirm-upload")
    assert confirm.status_code == 409
    deleted = await client.delete(f"/api/v1/documents/{document_id}")
    assert deleted.status_code == 204
    hidden = await client.get(f"/api/v1/documents/{document_id}")
    assert hidden.status_code == 404
