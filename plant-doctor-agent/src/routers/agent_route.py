import logging
import secrets
from typing import Literal

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field

from src.agent_orchestrator import Orchestrator
from src.config.config import settings


async def require_internal_key(x_internal_key: str = Header(default="")):
    """Only the Node backend may call the agent; users authenticate there."""
    expected = settings.internal_api_key
    if not expected or not secrets.compare_digest(x_internal_key.encode(), expected.encode()):
        raise HTTPException(status_code=401, detail="Not authorized")


router = APIRouter(prefix="/api", tags=["Agent"], dependencies=[Depends(require_internal_key)])


class Image(BaseModel):
    format: Literal["jpeg", "png", "webp", "gif"]
    data: str = Field(..., max_length=8_000_000)  # base64


class Turn(BaseModel):
    sender: Literal["user", "bot"]
    message: str


class DiagnoseRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=2000)
    image: Image | None = None
    history: list[Turn] = []


class DiagnoseResponse(BaseModel):
    answer: str


@router.post("/diagnose", response_model=DiagnoseResponse)
async def diagnose(req: DiagnoseRequest):
    try:
        orchestrator = Orchestrator([turn.model_dump() for turn in req.history])
        image = req.image.model_dump() if req.image else None
        return DiagnoseResponse(answer=await orchestrator.run(req.question, image))
    except Exception:
        logging.exception("Agent failed")
        raise HTTPException(status_code=500, detail="Agent failed")
