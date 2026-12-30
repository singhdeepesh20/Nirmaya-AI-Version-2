"""Medical-record queries scoped to one patient."""

from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import MedicalRecord


class MedicalRecordRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def count_for_user(self, user_id: UUID) -> int:
        return (
            await self.session.scalar(
                select(func.count()).select_from(MedicalRecord).where(MedicalRecord.user_id == user_id)
            )
            or 0
        )
