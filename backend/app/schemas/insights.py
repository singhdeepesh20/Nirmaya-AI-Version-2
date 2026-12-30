from pydantic import BaseModel


class InsightItem(BaseModel):
    kind: str
    message: str


class InsightsResponse(BaseModel):
    has_medical_data: bool
    insights: list[InsightItem]
