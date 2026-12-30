"""Import models here so Alembic can discover all table metadata."""

from app.database.models.chat import Conversation, Message
from app.database.models.document import Document, MedicalRecord
from app.database.models.user import User

__all__ = ["Conversation", "Document", "MedicalRecord", "Message", "User"]
