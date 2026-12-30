from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class DocumentCreate(BaseModel):
    original_filename: str = Field(min_length=1, max_length=255)
    file_type: str = Field(min_length=1, max_length=100)
    file_size: int = Field(gt=0)
    document_category: str | None = Field(default=None, max_length=80)


class DocumentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    filename: str
    original_filename: str
    file_type: str
    file_size: int
    document_category: str | None
    upload_status: str
    created_at: datetime
    updated_at: datetime


class UploadWorkflowResponse(BaseModel):
    document: DocumentResponse
    upload_url: str | None
    workflow: str
    message: str
