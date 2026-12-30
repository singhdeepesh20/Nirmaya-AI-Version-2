"""Conservative empty-state insights; never invent health measurements."""

from app.schemas.insights import InsightItem, InsightsResponse


class InsightsService:
    def build(self, record_count: int) -> InsightsResponse:
        if record_count == 0:
            return InsightsResponse(
                has_medical_data=False,
                insights=[InsightItem(kind="empty", message="No extracted medical records are available yet.")],
            )
        return InsightsResponse(
            has_medical_data=True,
            insights=[InsightItem(kind="availability", message="Medical records are available for review.")],
        )
