"""Patient-scoped document queries."""

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import Document


class DocumentRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_owned(self, document_id: UUID, user_id: UUID) -> Document | None:
        return await self.session.scalar(
            select(Document).where(
                Document.id == document_id,
                Document.user_id == user_id,
                Document.deleted_at.is_(None),
            )
        )

    async def list_owned(
        self, user_id: UUID, offset: int, limit: int, category: str | None, sort: str
    ) -> list[Document]:
        statement = select(Document).where(Document.user_id == user_id, Document.deleted_at.is_(None))
        if category:
            statement = statement.where(Document.document_category == category)
        column = Document.created_at.desc() if sort == "newest" else Document.created_at.asc()
        return list((await self.session.scalars(statement.order_by(column).offset(offset).limit(limit))).all())
