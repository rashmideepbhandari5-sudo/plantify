from strands import tool

from src.vectordb.vectordb import care_index


@tool
async def search_care_notes(query: str) -> str:
    """Search the shop's plant care notes by meaning.

    Args:
        query (str): Symptoms or topic, e.g. "yellow lower leaves overwatering".

    Returns:
        str: The most relevant care note sections.
    """
    try:
        return await care_index.search(query)
    except Exception as e:
        return f"Care note search failed: {e}"
