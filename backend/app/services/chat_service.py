"""Chat business workflow with an injectable assistant and scoped repository."""

from uuid import UUID

from app.database.models import Conversation, Message, User
from app.repositories.conversation_repository import ConversationRepository


class MockAssistantService:
    def reply(self, message: str) -> str:
        del message
        return (
            "The assistant integration is not enabled yet. I can help explain information after "
            "a future report-grounded service is connected."
        )


class ChatService:
    def __init__(self, repository: ConversationRepository, assistant: MockAssistantService | None = None) -> None:
        self.repository = repository
        self.assistant = assistant or MockAssistantService()

    async def send(
        self, user: User, conversation_id: UUID | None, message: str
    ) -> tuple[Conversation, Message, Message] | None:
        reply = self.assistant.reply(message)
        return await self.repository.persist_exchange(user.id, conversation_id, message, reply)

    async def list(self, user_id: UUID, offset: int, limit: int) -> list[Conversation]:
        return await self.repository.list_owned(user_id, offset, limit)

    async def get(self, conversation_id: UUID, user_id: UUID) -> Conversation | None:
        return await self.repository.get_owned(conversation_id, user_id)
