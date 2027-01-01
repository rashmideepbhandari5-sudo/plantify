import base64

from strands import Agent

from src.config.config import settings
from src.llm.model import chat_model
from src.prompts.prompts import (
    CARE_AGENT_SYSTEM_PROMPT,
    CATALOG_AGENT_SYSTEM_PROMPT,
    ORCHESTRATOR_SYSTEM_PROMPT,
)
from src.tools.care_tool import search_care_notes
from src.tools.plants_tool import list_plants


class Orchestrator:
    """One orchestrator (sees the photo) delegating to two specialist agents."""

    def __init__(self, history: list[dict] | None = None):
        model = chat_model()

        catalog_agent = Agent(
            model=model,
            system_prompt=CATALOG_AGENT_SYSTEM_PROMPT,
            tools=[list_plants],
            callback_handler=None,
        )
        care_agent = Agent(
            model=model,
            system_prompt=CARE_AGENT_SYSTEM_PROMPT,
            tools=[search_care_notes],
            callback_handler=None,
        )

        self.agent = Agent(
            model=model,
            system_prompt=ORCHESTRATOR_SYSTEM_PROMPT,
            messages=[
                {
                    "role": "user" if turn["sender"] == "user" else "assistant",
                    "content": [{"text": turn["message"]}],
                }
                for turn in history or []
            ],
            tools=[
                catalog_agent.as_tool(
                    name="catalog_specialist",
                    description="Looks up plants sold by the shop: price, stock, light, pet safety.",
                ),
                care_agent.as_tool(
                    name="care_specialist",
                    description="Answers plant care, pest and disease questions from the care notes.",
                ),
            ],
            callback_handler=None,
        )

    async def run(self, question: str, image: dict | None = None) -> str:
        """Answer a question, optionally about a photo: {"format": "jpeg", "data": <base64>}."""
        content = [{"text": question}]
        if image:
            content.append({
                "image": {
                    "format": image["format"],
                    "source": {"bytes": base64.b64decode(image["data"], validate=True)},
                    "detail": settings.image_detail,
                }
            })
        return str(await self.agent.invoke_async(content)).strip()
