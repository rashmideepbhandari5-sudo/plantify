import asyncio
import hashlib
import json
import logging
from pathlib import Path

import faiss
import numpy as np

from src.config.config import settings
from src.llm.model import embed_texts

logger = logging.getLogger("uvicorn.error")
DATA = Path(__file__).parents[2] / "data"


class FaissDB:
    """FAISS index over every .md/.txt file in data/, saved to data/index/.

    Reused on the next start; rebuilt only when the documents or the embedding model change.
    """

    def __init__(self, data_dir: Path = DATA):
        self.data_dir = data_dir
        self.store = data_dir / "index"
        self.chunks: list[str] = []
        self.index = None
        self._lock = asyncio.Lock()

    def _read_chunks(self) -> list[str]:
        """One chunk per '## ' section; a file without headings is a single chunk."""
        chunks = []
        for path in sorted(self.data_dir.iterdir()):
            if path.suffix.lower() not in (".md", ".txt"):
                continue
            sections = path.read_text(encoding="utf-8").split("\n## ")
            chunks += [s.strip() for s in (sections[1:] or sections) if s.strip()]
        return chunks

    @staticmethod
    def _normalize(vectors: list[list[float]]) -> np.ndarray:
        # unit length, so inner product equals cosine similarity
        array = np.array(vectors, dtype="float32")
        faiss.normalize_L2(array)
        return array

    async def build(self) -> None:
        async with self._lock:
            if self.index is not None:
                return
            chunks = self._read_chunks()
            signature = hashlib.sha256(json.dumps([settings.embed_model, chunks]).encode()).hexdigest()
            index_file, meta_file = self.store / "care.faiss", self.store / "care.json"

            if index_file.exists() and meta_file.exists() and json.loads(meta_file.read_text())["signature"] == signature:
                self.index = faiss.read_index(str(index_file))
                logger.info("Loaded saved FAISS index (%d chunks)", len(chunks))
            else:
                vectors = self._normalize(await embed_texts(chunks))
                self.index = faiss.IndexFlatIP(vectors.shape[1])
                self.index.add(vectors)
                self.store.mkdir(exist_ok=True)
                faiss.write_index(self.index, str(index_file))
                meta_file.write_text(json.dumps({"signature": signature}))
                logger.info("Indexed %d chunks into FAISS", len(chunks))
            self.chunks = chunks

    async def search(self, query: str, k: int = settings.top_k) -> str:
        await self.build()
        vector = self._normalize(await embed_texts([query]))
        _, ids = self.index.search(vector, min(k, len(self.chunks)))
        return "\n\n".join(self.chunks[i] for i in ids[0])


care_index = FaissDB()
