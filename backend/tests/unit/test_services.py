from app.services.chat_service import MockAssistantService
from app.services.insights_service import InsightsService


def test_mock_assistant_is_explicit_about_unavailable_integration():
    assert "not enabled yet" in MockAssistantService().reply("anything")


def test_insights_does_not_fabricate_measurements():
    result = InsightsService().build(0)
    assert result.has_medical_data is False
    assert all("value" not in item.model_dump() for item in result.insights)
