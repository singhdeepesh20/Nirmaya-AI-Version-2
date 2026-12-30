"""Storage interface; document logic does not depend on an AWS SDK."""

from typing import Protocol


class StorageAdapter(Protocol):
    def create_upload_url(self, storage_key: str, content_type: str, size: int) -> str | None: ...

    async def upload_confirmed(self, storage_key: str) -> bool: ...

    async def request_delete(self, storage_key: str) -> bool: ...
