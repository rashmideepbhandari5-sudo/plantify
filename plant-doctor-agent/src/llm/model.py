from functools import lru_cache

from openai import AsyncOpenAI
from strands.models.openai import OpenAIModel

from src.config.config import settings


def client_args() -> dict:
    args = {"api_key": settings.openai_api_key}
    if settings.openai_base_url:
        args["base_url"] = settings.openai_base_url
    return args


async def embed_texts(texts: list[str]) -> list[list[float]]:
    async with AsyncOpenAI(**client_args()) as client:
        response = await client.embeddings.create(model=settings.embed_model, input=texts, encoding_format="float")
    return [item.embedding for item in response.data]


@lru_cache(maxsize=1)
def chat_model() -> OpenAIModel:
    return OpenAIModel(
        model_id=settings.chat_model,
        client_args=client_args(),
        params={"max_tokens": 2000, "temperature": 0.3},
    )
