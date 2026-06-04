"""Sarvam AI voice clients — Saarika (STT) and Bulbul (TTS).

Docs: https://docs.sarvam.ai
"""
from __future__ import annotations

import base64
from typing import Optional

import httpx

from .config import get_settings

SARVAM_BASE = "https://api.sarvam.ai"
TIMEOUT = httpx.Timeout(60.0, connect=10.0)


def _headers() -> dict:
    settings = get_settings()
    if not settings.sarvam_api_key:
        raise RuntimeError("SARVAM_API_KEY is not set")
    return {"api-subscription-key": settings.sarvam_api_key}


async def speech_to_text(audio_bytes: bytes, filename: str = "speech.webm", language_code: Optional[str] = None) -> dict:
    """Saarika — transcribes spoken audio to text.

    Returns: { transcript, language_code }
    """
    settings = get_settings()
    files = {
        "file": (filename, audio_bytes, "audio/webm"),
    }
    data = {"model": settings.sarvam_stt_model}
    if language_code and language_code != "auto":
        data["language_code"] = language_code

    async with httpx.AsyncClient(timeout=TIMEOUT) as client:
        resp = await client.post(
            f"{SARVAM_BASE}/speech-to-text",
            headers=_headers(),
            files=files,
            data=data,
        )
        resp.raise_for_status()
        body = resp.json()
    return {
        "transcript": body.get("transcript", ""),
        "language_code": body.get("language_code") or language_code or "en-IN",
    }


async def text_to_speech(text: str, language_code: str = "en-IN", speaker: Optional[str] = None) -> bytes:
    """Bulbul — converts text into spoken WAV audio. Returns raw audio bytes."""
    settings = get_settings()
    payload = {
        "inputs": [text[:1500]],  # Sarvam input cap
        "target_language_code": language_code,
        "speaker": speaker or settings.sarvam_tts_speaker,
        "model": settings.sarvam_tts_model,
        "enable_preprocessing": True,
        "speech_sample_rate": 22050,
    }

    async with httpx.AsyncClient(timeout=TIMEOUT) as client:
        resp = await client.post(
            f"{SARVAM_BASE}/text-to-speech",
            headers={**_headers(), "Content-Type": "application/json"},
            json=payload,
        )
        resp.raise_for_status()
        body = resp.json()

    audios = body.get("audios") or []
    if not audios:
        raise RuntimeError(f"Sarvam TTS returned no audio: {body}")
    return base64.b64decode(audios[0])
