"""Contact form submissions — validation, persistence, optional email notify."""
from __future__ import annotations

import json
import logging
import smtplib
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path
from typing import Optional
from uuid import uuid4

from pydantic import BaseModel, EmailStr, Field

from .config import get_settings

logger = logging.getLogger("delphic.contact")

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
SUBMISSIONS_FILE = DATA_DIR / "contact_submissions.jsonl"


class ContactSubmission(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    company: str = Field(min_length=1, max_length=200)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=40)
    message: str = Field(min_length=1, max_length=5000)


class ContactSubmissionResponse(BaseModel):
    id: str
    message: str = "Thank you — we received your message and will be in touch soon."


def _normalize_phone(phone: Optional[str]) -> Optional[str]:
    if not phone:
        return None
    cleaned = phone.strip()
    if not cleaned or cleaned == "+91":
        return None
    return cleaned


def save_submission(payload: ContactSubmission) -> dict:
    submission_id = str(uuid4())
    record = {
        "id": submission_id,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "name": payload.name.strip(),
        "company": payload.company.strip(),
        "email": str(payload.email).strip().lower(),
        "phone": _normalize_phone(payload.phone),
        "message": payload.message.strip(),
    }

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with SUBMISSIONS_FILE.open("a", encoding="utf-8") as handle:
        handle.write(json.dumps(record, ensure_ascii=False) + "\n")

    logger.info("Contact submission saved id=%s email=%s", submission_id, record["email"])
    return record


def _send_notification(record: dict) -> None:
    settings = get_settings()
    if not settings.contact_notify_email:
        return

    if not settings.smtp_host:
        logger.info(
            "Contact notify email skipped (SMTP not configured). Submission id=%s",
            record["id"],
        )
        return

    phone_line = f"Phone: {record['phone']}\n" if record.get("phone") else ""
    body = (
        f"New contact form submission\n\n"
        f"Name: {record['name']}\n"
        f"Company: {record['company']}\n"
        f"Email: {record['email']}\n"
        f"{phone_line}"
        f"\nMessage:\n{record['message']}\n"
    )

    msg = EmailMessage()
    msg["Subject"] = f"Delphic website contact — {record['name']}"
    msg["From"] = settings.smtp_from or settings.smtp_user
    msg["To"] = settings.contact_notify_email
    msg["Reply-To"] = record["email"]
    msg.set_content(body)

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as smtp:
        if settings.smtp_user and settings.smtp_password:
            smtp.starttls()
            smtp.login(settings.smtp_user, settings.smtp_password)
        smtp.send_message(msg)

    logger.info("Contact notification emailed for submission id=%s", record["id"])


def process_contact_submission(payload: ContactSubmission) -> ContactSubmissionResponse:
    record = save_submission(payload)
    try:
        _send_notification(record)
    except Exception:
        logger.exception("Contact notification email failed for id=%s", record["id"])
    return ContactSubmissionResponse(id=record["id"])
