"""Document metadata validation and upload lifecycle rules."""

from uuid import uuid4

from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.database.models import Document, User
from app.integrations.storage.mock import get_storage_adapter


class DocumentService:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create_upload(
        self, user: User, filename: str, file_type: str, size: int, category: str | None
    ) -> Document:
        if size > get_settings().max_upload_bytes:
            raise HTTPException(status_code=413, detail="Document exceeds the configured upload limit.")
        document = Document(
            user_id=user.id,
            filename=f"{uuid4()}",
            original_filename=filename,
            file_type=file_type,
            file_size=size,
            storage_key=f"users/{user.id}/documents/{uuid4()}",
            document_category=category,
            upload_status="pending",
        )
        self.session.add(document)
        await self.session.commit()
        await self.session.refresh(document)
        return document

    def upload_url(self, document: Document) -> str | None:
        return get_storage_adapter().create_upload_url(document.storage_key, document.file_type, document.file_size)

    async def confirm_upload(self, document: Document) -> bool:
        if document.upload_status != "pending":
            return False
        confirmed = await get_storage_adapter().upload_confirmed(document.storage_key)
        if confirmed:
            document.upload_status = "uploaded"
            await self.session.commit()
        return confirmed

    async def delete(self, document: Document) -> None:
        from datetime import UTC, datetime

        await get_storage_adapter().request_delete(document.storage_key)
        document.deleted_at = datetime.now(UTC)
        document.upload_status = "deletion_requested"
        await self.session.commit()
