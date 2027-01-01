import asyncio
import json
from typing import Any
from urllib.request import urlopen

from strands import tool

from src.config.config import settings


def fetch_plants() -> list[dict]:
    with urlopen(f"{settings.store_api_url}/plants", timeout=10) as response:
        return json.load(response)["plants"]


@tool
async def list_plants() -> dict[str, Any]:
    """List every plant the shop sells.

    Returns:
        dict[str, Any]: 'status' and 'plants' with name, botanical name, price (already
            discounted), discount_pct, stock, light, size, category, pet_safe and description.
    """
    fields = ("common_name", "botanical_name", "price", "discount_pct", "stock", "light",
              "size", "category", "pet_safe", "description")
    try:
        # to_thread: the blocking request must not stall the event loop
        plants = await asyncio.to_thread(fetch_plants)
        return {"status": "success", "plants": [{f: p[f] for f in fields} for p in plants]}
    except Exception as e:
        return {"status": "error", "message": f"Failed to fetch plants: {e}"}
