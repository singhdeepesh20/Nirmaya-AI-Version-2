"""Patient-scoped conversation persistence queries."""

from datetime import UTC, datetime
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database.models import Conversation, Message


class ConversationRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def list_owned(self, user_id: UUID, offset: int, limit: int) -> list[Conversation]:
        rows = await self.session.scalars(
            select(Conversation)
            .where(Conversation.user_id == user_id)
            .order_by(Conversation.updated_at.desc())
            .offset(offset)
            .limit(limit)
        )
        return list(rows.all())

    async def get_owned(self, conversation_id: UUID, user_id: UUID) -> Conversation | None:
        return await self.session.scalar(
            select(Conversation)
            .options(selectinload(Conversation.messages))
            .where(Conversation.id == conversation_id, Conversation.user_id == user_id)
        )

    async def persist_exchange(
        self, user_id: UUID, conversation_id: UUID | None, user_text: str, assistant_text: str
    ) -> tuple[Conversation, Message, Message] | None:
        if conversation_id:
            conversation = await self.session.scalar(
                select(Conversation).where(Conversation.id == conversation_id, Conversation.user_id == user_id)
            )
            if conversation is None:
                return None
        else:
            conversation = Conversation(user_id=user_id, title=user_text[:80])
            self.session.add(conversation)
            await self.session.flush()
        conversation.updated_at = datetime.now(UTC)
        user_message = Message(conversation_id=conversation.id, user_id=user_id, role="user", content=user_text)
        assistant_message = Message(
            conversation_id=conversation.id,
            user_id=user_id,
            role="assistant",
            content=assistant_text,
        )
        self.session.add_all([user_message, assistant_message])
        await self.session.commit()
        await self.session.refresh(user_message)
        await self.session.refresh(assistant_message)
        return conversation, user_message, assistant_message
