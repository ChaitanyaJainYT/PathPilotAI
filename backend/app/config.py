from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment / .env file."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # External API keys
    groq_api_key: str = ""
    duffel_api_key: str = ""

    # Infra connection strings (see docker-compose.yml)
    database_url: str = "postgresql+psycopg2://postgres:postgres@localhost:5432/pathpilot"
    redis_url: str = "redis://localhost:6379/0"
    temporal_host: str = "localhost:7233"

    # Safety: hard freeze on any payment-related form fields
    payment_field_regex: str = r"(cvv|card[_ -]?number|expiry|expiration|input\[type=['\"]?password)"
    cache_ttl_seconds: int = 300


@lru_cache
def get_settings() -> Settings:
    return Settings()
