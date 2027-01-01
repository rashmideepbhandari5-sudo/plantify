from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    openai_api_key: str = ""
    openai_base_url: str | None = None
    chat_model: str = "gpt-4o"
    embed_model: str = "text-embedding-3-small"
    # openai_api_key: str = ""
    # openai_base_url: str | None = "http://127.0.0.1:1234/v1"   # set only for LM Studio or another compatible server
    # chat_model: str = "google/gemma-4-e4b"
    # embed_model: str = "text-embedding-qwen3-embedding-0.6b"
    top_k: int = 3
    image_detail: str = "low"  # "high" reads fine leaf damage better but costs more tokens
    internal_api_key: str = ""  # must match INTERNAL_API_KEY of the Node backend
    store_api_url: str = "http://127.0.0.1:8000/api"

    model_config = SettingsConfigDict(
        # backend/.env is shared with Node; an optional dev.env overrides it
        env_file=(
            Path(__file__).parents[3] / "backend" / ".env",
            Path(__file__).parent / "dev.env",
        ),
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
