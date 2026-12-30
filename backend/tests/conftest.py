from collections.abc import AsyncIterator

import pytest_asyncio
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import StaticPool

from app.core.security import get_current_user
from app.database.base import Base
from app.database.connection import get_session
from app.database.models import User
from app.main import app


@pytest_asyncio.fixture
async def client() -> AsyncIterator[AsyncClient]:
    engine = create_async_engine("sqlite+aiosqlite://", poolclass=StaticPool)
    async with engine.begin() as connection:
        await connection.run_sync(Base.metadata.create_all)
    factory = async_sessionmaker(engine, expire_on_commit=False)
    async with factory() as session:
        user = User(cognito_sub="test-subject", email="test@example.invalid", full_name="Test User")
        session.add(user)
        await session.commit()

    async def session_override() -> AsyncIterator[AsyncSession]:
        async with factory() as session:
            yield session

    async def user_override() -> User:
        async with factory() as session:
            return await session.get(User, user.id)

    app.dependency_overrides[get_session] = session_override
    app.dependency_overrides[get_current_user] = user_override
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as test_client:
        yield test_client
    app.dependency_overrides.clear()
    await engine.dispose()
