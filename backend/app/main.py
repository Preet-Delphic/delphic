"""FastAPI app — wires together chat (SSE streaming) + voice (Sarvam) + sessions."""
from __future__ import annotations

import json
import logging
from typing import AsyncIterator, Optional

from fastapi import FastAPI, File, Form, HTTPException, Query, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response, StreamingResponse
from pydantic import BaseModel, Field

from .agent import stream_reply, warmup
from .config import get_settings
from .contact import ContactSubmission, ContactSubmissionResponse, process_contact_submission
from .sessions import sessions
from .voice import speech_to_text, text_to_speech

logger = logging.getLogger("delphic.chatbot")
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")

settings = get_settings()
app = FastAPI(title="Delphic Chatbot Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins,
    # Also permit any localhost/127.0.0.1 port for dev — covers Vite using a
    # different port if 5173 is taken, and avoids preflight 400s.
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
    max_age=86400,
)


@app.on_event("startup")
async def _on_startup() -> None:
    try:
        warmup()
        logger.info("Knowledge base + agent graph warmed up")
    except Exception as exc:
        logger.warning("Agent warmup skipped: %s", exc)


# ── Health ────────────────────────────────────────────────────────────────────


@app.get("/health")
async def health() -> dict:
    return {
        "status": "ok",
        "groq_configured": bool(settings.groq_api_key),
        "sarvam_configured": bool(settings.sarvam_api_key),
        "model": settings.groq_model,
    }


# ── Sessions ──────────────────────────────────────────────────────────────────


class SessionCreateRequest(BaseModel):
    language: str = Field(default="en-IN")


class SessionResponse(BaseModel):
    session_id: str
    language: str


@app.post("/api/session", response_model=SessionResponse)
async def create_session(payload: SessionCreateRequest) -> SessionResponse:
    sess = sessions.create(language=payload.language)
    return SessionResponse(session_id=sess.id, language=sess.language)


# ── Chat (SSE stream) ─────────────────────────────────────────────────────────


class ChatRequest(BaseModel):
    session_id: Optional[str] = None
    message: str
    language: Optional[str] = None


def _sse(event: str, data: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"


@app.post("/api/chat/stream")
async def chat_stream(payload: ChatRequest, request: Request) -> StreamingResponse:
    if not payload.message.strip():
        raise HTTPException(status_code=400, detail="message is required")

    session = sessions.get_or_create(payload.session_id, language=payload.language or "en-IN")

    async def generator() -> AsyncIterator[str]:
        yield _sse("session", {"session_id": session.id})
        try:
            async for token in stream_reply(session, payload.message, language=payload.language):
                if await request.is_disconnected():
                    break
                yield _sse("token", {"text": token})
            yield _sse("done", {"session_id": session.id})
        except Exception as exc:
            logger.exception("Chat stream failed")
            yield _sse("error", {"message": str(exc)})

    return StreamingResponse(
        generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )


# ── Contact form ──────────────────────────────────────────────────────────────


@app.post("/api/contact", response_model=ContactSubmissionResponse)
async def submit_contact(payload: ContactSubmission) -> ContactSubmissionResponse:
    return process_contact_submission(payload)


# ── Voice ─────────────────────────────────────────────────────────────────────


@app.post("/api/voice/stt")
async def voice_stt(
    file: UploadFile = File(...),
    language_code: Optional[str] = Form(default=None),
) -> dict:
    audio = await file.read()
    if not audio:
        raise HTTPException(status_code=400, detail="empty audio")
    try:
        return await speech_to_text(
            audio,
            filename=file.filename or "speech.webm",
            language_code=language_code,
        )
    except Exception as exc:
        logger.exception("STT failed")
        raise HTTPException(status_code=502, detail=f"sarvam stt failed: {exc}")


class TTSRequest(BaseModel):
    text: str
    language_code: str = "en-IN"
    speaker: Optional[str] = None


@app.post("/api/voice/tts")
async def voice_tts(payload: TTSRequest) -> Response:
    text = payload.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="text is required")
    try:
        audio = await text_to_speech(text, language_code=payload.language_code, speaker=payload.speaker)
    except Exception as exc:
        logger.exception("TTS failed")
        raise HTTPException(status_code=502, detail=f"sarvam tts failed: {exc}")
    return Response(content=audio, media_type="audio/wav")


# ── Dev entry point ───────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host=settings.host, port=settings.port, reload=True)
