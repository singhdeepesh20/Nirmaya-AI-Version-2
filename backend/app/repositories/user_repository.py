"""User persistence operations, always keyed by verified identity subject."""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import User


class UserRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_by_subject(self, subject: str) -> User | None:
        return await self.session.scalar(select(User).where(User.cognito_sub == subject))

    async def create_from_identity(self, subject: str, email: str, full_name: str) -> User:
        user = User(cognito_sub=subject, email=email, full_name=full_name)
        self.session.add(user)
        await self.session.commit()
        await self.session.refresh(user)
        return user
