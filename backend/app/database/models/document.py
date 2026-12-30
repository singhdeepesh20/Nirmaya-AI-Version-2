"""Document metadata and normalized extracted medical observations."""

from datetime import UTC, datetime
from decimal import Decimal
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    ForeignKey,
    ForeignKeyConstraint,
    Index,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base, TimestampMixin

if TYPE_CHECKING:
    from app.database.models.user import User


class Document(TimestampMixin, Base):
    __tablename__ = "documents"
    __table_args__ = (
        CheckConstraint("file_size > 0", name="positive_file_size"),
        CheckConstraint(
            "upload_status IN ('pending', 'uploaded', 'deletion_requested', 'failed')",
            name="valid_upload_status",
        ),
        UniqueConstraint("user_id", "id", name="uq_documents_user_id_id"),
        Index("ix_documents_user_created", "user_id", "created_at"),
    )

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    filename: Mapped[str] = mapped_column(String(255))
    original_filename: Mapped[str] = mapped_column(String(255))
    file_type: Mapped[str] = mapped_column(String(100))
    file_size: Mapped[int] = mapped_column()
    storage_key: Mapped[str] = mapped_column(String(512), unique=True)
    document_category: Mapped[str | None] = mapped_column(String(80), index=True)
    upload_status: Mapped[str] = mapped_column(String(30), default="pending", index=True)
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))

    user: Mapped["User"] = relationship(back_populates="documents")
    medical_records: Mapped[list["MedicalRecord"]] = relationship(back_populates="document")


class MedicalRecord(Base):
    """One normalized observation; numeric values stay queryable and unit-aware."""

    __tablename__ = "medical_records"
    __table_args__ = (
        Index("ix_medical_records_user_recorded", "user_id", "recorded_at"),
        ForeignKeyConstraint(["user_id", "document_id"], ["documents.user_id", "documents.id"], ondelete="CASCADE"),
    )

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    document_id: Mapped[UUID] = mapped_column(index=True)
    record_type: Mapped[str] = mapped_column(String(80), index=True)
    parameter_name: Mapped[str] = mapped_column(String(160), index=True)
    parameter_value: Mapped[Decimal | None] = mapped_column(Numeric(18, 6))
    text_value: Mapped[str | None] = mapped_column(Text)
    unit: Mapped[str | None] = mapped_column(String(40))
    reference_range: Mapped[str | None] = mapped_column(String(120))
    recorded_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(UTC))

    document: Mapped[Document] = relationship(back_populates="medical_records")
