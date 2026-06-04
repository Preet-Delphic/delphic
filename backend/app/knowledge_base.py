"""Knowledge base loader + BM25 retriever.

Lightweight by design — no embedding model needed. BM25 is fast (~ms) and
accurate for company-profile FAQ retrieval, keeping end-to-end latency minimal.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import List

from rank_bm25 import BM25Okapi

DATA_DIR = Path(__file__).parent / "data"

_TOKEN_RE = re.compile(r"[A-Za-z0-9]+")


def _tokenize(text: str) -> List[str]:
    return [t.lower() for t in _TOKEN_RE.findall(text)]


@dataclass
class Chunk:
    source: str
    title: str
    text: str


def _split_markdown(source: str, content: str) -> List[Chunk]:
    """Split a markdown doc by `## ` headings into retrievable chunks."""
    chunks: List[Chunk] = []
    current_title = "Overview"
    buffer: List[str] = []

    def flush() -> None:
        body = "\n".join(buffer).strip()
        if body:
            chunks.append(Chunk(source=source, title=current_title, text=body))

    for line in content.splitlines():
        if line.startswith("## "):
            flush()
            current_title = line[3:].strip()
            buffer = []
        else:
            buffer.append(line)
    flush()
    return chunks


class KnowledgeBase:
    def __init__(self, chunks: List[Chunk]):
        self.chunks = chunks
        self._bm25 = BM25Okapi([_tokenize(c.text + " " + c.title) for c in chunks])

    def search(self, query: str, k: int = 4) -> List[Chunk]:
        if not query.strip():
            return []
        tokens = _tokenize(query)
        if not tokens:
            return []
        scores = self._bm25.get_scores(tokens)
        ranked = sorted(zip(scores, self.chunks), key=lambda x: x[0], reverse=True)
        return [c for score, c in ranked[:k] if score > 0]

    def format_context(self, chunks: List[Chunk]) -> str:
        if not chunks:
            return "(no specific company information matched the question)"
        parts = []
        for c in chunks:
            parts.append(f"[{c.source} › {c.title}]\n{c.text}")
        return "\n\n---\n\n".join(parts)


def load_default_kb() -> KnowledgeBase:
    """Load both Delphic + Gulati profile docs."""
    chunks: List[Chunk] = []
    for path in sorted(DATA_DIR.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        chunks.extend(_split_markdown(path.stem.capitalize(), text))
    return KnowledgeBase(chunks)
