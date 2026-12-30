"""Safe local adapter that never claims a file was stored."""

from app.integrations.storage.base import StorageAdapter


class MockStorageAdapter:
    def create_upload_url(self, storage_key: str, content_type: str, size: int) -> str | None:
        del storage_key, content_type, size
        return None

    async def upload_confirmed(self, storage_key: str) -> bool:
        del storage_key
        return False

    async def request_delete(self, storage_key: str) -> bool:
        del storage_key
        return True


def get_storage_adapter() -> StorageAdapter:
    """Return the local adapter until a production storage provider is configured."""
    return MockStorageAdapter()
