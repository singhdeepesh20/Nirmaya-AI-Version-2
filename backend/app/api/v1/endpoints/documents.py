from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import get_current_user
from app.database.connection import get_session
from app.database.models import User
from app.repositories.document_repository import DocumentRepository
from app.schemas.document import DocumentCreate, DocumentResponse, UploadWorkflowResponse
from app.services.document_service import DocumentService

router = APIRouter(prefix="/documents", tags=["Documents"])


@router.post(
    "",
    response_model=UploadWorkflowResponse,
    status_code=202,
    summary="Create a document upload request",
)
async def create_document(
    payload: DocumentCreate,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_session),
) -> UploadWorkflowResponse:
    document = await DocumentService(session).create_upload(
        user,
        payload.original_filename,
        payload.file_type,
        payload.file_size,
        payload.document_category,
    )
    upload_url = DocumentService(session).upload_url(document)
    return UploadWorkflowResponse(
        document=document,
        upload_url=upload_url,
        workflow="pending_upload" if upload_url else "pending_storage_configuration",
        message=(
            "Upload the file to the provided URL, then confirm it."
            if upload_url
            else "Metadata was recorded. No file has been uploaded; configure a storage adapter to continue."
        ),
    )


@router.get("", response_model=list[DocumentResponse], summary="List the current user's documents")
async def list_documents(
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    category: str | None = Query(default=None, max_length=80),
    sort: str = Query(default="newest", pattern="^(newest|oldest)$"),
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_session),
) -> list[DocumentResponse]:
    return await DocumentRepository(session).list_owned(user.id, offset, limit, category, sort)


@router.get(
    "/{document_id}",
    response_model=DocumentResponse,
    summary="Get a document owned by the current user",
)
async def get_document(
    document_id: UUID,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_session),
) -> DocumentResponse:
    document = await DocumentRepository(session).get_owned(document_id, user.id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found.")
    return DocumentResponse.model_validate(document)


@router.delete(
    "/{document_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Request deletion of a document",
)
async def delete_document(
    document_id: UUID,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_session),
) -> Response:
    document = await DocumentRepository(session).get_owned(document_id, user.id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found.")
    await DocumentService(session).delete(document)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post(
    "/{document_id}/confirm-upload",
    response_model=DocumentResponse,
    summary="Confirm document bytes were stored",
)
async def confirm_upload(
    document_id: UUID,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_session),
) -> DocumentResponse:
    document = await DocumentRepository(session).get_owned(document_id, user.id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found.")
    if not await DocumentService(session).confirm_upload(document):
        raise HTTPException(status_code=409, detail="Storage has not confirmed this upload.")
    return DocumentResponse.model_validate(document)
