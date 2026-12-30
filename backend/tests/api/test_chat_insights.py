import pytest


@pytest.mark.asyncio
async def test_chat_persists_user_and_mock_assistant_messages(client):
    sent = await client.post("/api/v1/chat", json={"message": "Please explain my report"})
    assert sent.status_code == 201
    body = sent.json()
    assert body["user_message"]["content"] == "Please explain my report"
    assert "not enabled yet" in body["assistant_message"]["content"]
    detail = await client.get(f"/api/v1/chat/conversations/{body['conversation_id']}")
    assert [message["role"] for message in detail.json()["messages"]] == ["user", "assistant"]


@pytest.mark.asyncio
async def test_insights_returns_empty_state_without_records(client):
    response = await client.get("/api/v1/insights")
    assert response.status_code == 200
    assert response.json() == {
        "has_medical_data": False,
        "insights": [{"kind": "empty", "message": "No extracted medical records are available yet."}],
    }


@pytest.mark.asyncio
async def test_missing_conversation_is_not_found(client):
    response = await client.get("/api/v1/chat/conversations/00000000-0000-0000-0000-000000000001")
    assert response.status_code == 404
