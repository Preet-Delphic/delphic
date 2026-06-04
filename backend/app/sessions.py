"""In-memory per-user chat session store.

Each browser visit gets a UUID4 session; we keep recent message history so the
LangGraph agent has conversational context across turns.
"""
from __future__ import annotations

import threading
import uuid
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from typing import Dict, List, Optional

MAX_MESSAGES = 20
SESSION_TTL_HOURS = 6


@dataclass
class Message:
    role: str  # "user" | "assistant"
    content: str
    ts: datetime = field(default_factory=datetime.utcnow)


@dataclass
class Session:
    id: str
    language: str = "en-IN"
    messages: List[Message] = field(default_factory=list)
    created_at: datetime = field(default_factory=datetime.utcnow)
    last_used: datetime = field(default_factory=datetime.utcnow)

    def append(self, role: str, content: str) -> None:
        self.messages.append(Message(role=role, content=content))
        if len(self.messages) > MAX_MESSAGES:
            self.messages = self.messages[-MAX_MESSAGES:]
        self.last_used = datetime.utcnow()


class SessionStore:
    def __init__(self) -> None:
        self._sessions: Dict[str, Session] = {}
        self._lock = threading.Lock()

    def create(self, language: str = "en-IN") -> Session:
        sid = str(uuid.uuid4())
        sess = Session(id=sid, language=language)
        with self._lock:
            self._sessions[sid] = sess
        self._gc()
        return sess

    def get(self, sid: str) -> Optional[Session]:
        with self._lock:
            sess = self._sessions.get(sid)
        if sess:
            sess.last_used = datetime.utcnow()
        return sess

    def get_or_create(self, sid: Optional[str], language: str = "en-IN") -> Session:
        if sid:
            existing = self.get(sid)
            if existing:
                return existing
        return self.create(language=language)

    def _gc(self) -> None:
        cutoff = datetime.utcnow() - timedelta(hours=SESSION_TTL_HOURS)
        with self._lock:
            stale = [k for k, s in self._sessions.items() if s.last_used < cutoff]
            for k in stale:
                del self._sessions[k]


sessions = SessionStore()
