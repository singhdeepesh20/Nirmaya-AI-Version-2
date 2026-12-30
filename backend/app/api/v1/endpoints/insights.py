from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import get_current_user
from app.database.connection import get_session
from app.database.models import User
from app.repositories.medical_record_repository import MedicalRecordRepository
from app.schemas.insights import InsightsResponse
from app.services.insights_service import InsightsService

router = APIRouter(prefix="/insights", tags=["Insights"])


@router.get("", response_model=InsightsResponse, summary="Get available health insight information")
async def get_insights(
    user: User = Depends(get_current_user), session: AsyncSession = Depends(get_session)
) -> InsightsResponse:
    count = await MedicalRecordRepository(session).count_for_user(user.id)
    return InsightsService().build(count)
