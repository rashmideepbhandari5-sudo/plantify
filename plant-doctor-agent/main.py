import logging
from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI

from src.routers.agent_route import router as agent_router
from src.vectordb.vectordb import care_index


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Index the documents now, unless a saved index is still current.
    try:
        await care_index.build()
    except Exception as e:
        logging.getLogger("uvicorn.error").warning(
            "Indexing failed (%s). It will be retried on the first question.", e
        )
    yield


app = FastAPI(title="Plantify plant doctor", lifespan=lifespan)
app.include_router(agent_router)


@app.get("/")
async def read_root():
    return {"status": "Healthy"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8001)
