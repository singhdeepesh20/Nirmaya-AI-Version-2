"""Validated application settings loaded from environment variables."""

from functools import lru_cache
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Runtime configuration; secrets should be supplied by the environment."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "Niramaya AI API"
    app_env: Literal["development", "test", "production"] = "development"
    api_v1_prefix: str = Field(default="/api/v1", pattern=r"^/")
    allowed_origins: list[str] = Field(default_factory=lambda: ["http://localhost:3000"])
    log_level: str = "INFO"
    database_url: str = "postgresql+asyncpg://localhost:5432/niramaya"
    auth_mode: Literal["development", "cognito"] = "development"
    dev_token_secret: str = ""
    cognito_region: str = ""
    cognito_user_pool_id: str = ""
    cognito_client_id: str = ""
    max_upload_bytes: int = Field(default=20 * 1024 * 1024, gt=0)

    @model_validator(mode="after")
    def validate_production_settings(self) -> "Settings":
        if self.app_env.lower() == "production":
            if self.auth_mode != "cognito":
                raise ValueError("Production requires AUTH_MODE=cognito.")
            if "*" in self.allowed_origins:
                raise ValueError("Production CORS origins must be explicit.")
            if not all((self.cognito_region, self.cognito_user_pool_id, self.cognito_client_id)):
                raise ValueError("Production Cognito settings are required.")
        if self.dev_token_secret and len(self.dev_token_secret) < 32:
            raise ValueError("DEV_TOKEN_SECRET must contain at least 32 characters when configured.")
        return self

    @property
    def cognito_issuer(self) -> str:
        return f"https://cognito-idp.{self.cognito_region}.amazonaws.com/{self.cognito_user_pool_id}"


@lru_cache
def get_settings() -> Settings:
    """Return one validated settings object for this application process."""
    return Settings()
