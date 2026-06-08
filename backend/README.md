# Delphic Chatbot — Backend

Realtime chat + voicebot backend for the Delphic Global website.

- **LLM**: [Groq](https://groq.com) (default `llama-3.3-70b-versatile`) — sub-second token latency.
- **Orchestration**: [LangGraph](https://github.com/langchain-ai/langgraph) agent (retrieve ➜ generate) with streaming tokens.
- **Retrieval**: BM25 over the markdown knowledge base extracted from the two company-profile PDFs (`app/data/*.md`). No embedding model required — keeps latency tiny.
- **STT**: Sarvam **Saarika** (`saarika:v2.5`)
- **TTS**: Sarvam **Bulbul** (`bulbul:v2` by default — set `SARVAM_TTS_MODEL=bulbul:v3` when v3 is enabled on your Sarvam account)
- **Sessions**: per-browser UUID with in-memory history (last 20 turns, 6h TTL).
- **Streaming**: Server-Sent Events.

## 1. Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# then edit .env and fill in GROQ_API_KEY + SARVAM_API_KEY
```

> Requires Python 3.10+ (LangGraph dependency). On macOS:
> `brew install python@3.11 && python3.11 -m venv .venv`

## 2. Run

```bash
source .venv/bin/activate
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Health check:

```bash
curl http://localhost:8000/health
```

## 3. API

| Method | Path                  | Purpose                                |
|--------|-----------------------|----------------------------------------|
| POST   | `/api/session`        | Create a new conversation session.     |
| POST   | `/api/chat/stream`    | SSE stream of assistant tokens.        |
| POST   | `/api/voice/stt`      | Multipart audio → text (Saarika).      |
| POST   | `/api/voice/tts`      | Text → WAV bytes (Bulbul).             |
| GET    | `/health`             | Liveness + config check.               |
| POST   | `/api/contact`        | Submit contact form (saved to `data/`). |

### Example — streaming chat

```bash
curl -N -X POST http://localhost:8000/api/chat/stream \
  -H 'Content-Type: application/json' \
  -d '{"message":"What services does Delphic offer?","language":"en-IN"}'
```

## 4. Update the knowledge base

The agent answers strictly from `backend/app/data/*.md`. To add or refresh
content, edit those files (use `## Heading` to break it into retrievable chunks),
then restart the server. No re-indexing step required.

### Example — contact form

```bash
curl -X POST http://localhost:8000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Jane Doe",
    "company": "Acme Corp",
    "email": "jane@acme.com",
    "phone": "+91 9876543210",
    "message": "We would like to discuss a new platform build."
  }'
```

Submissions are appended to `backend/data/contact_submissions.jsonl`. Set
`CONTACT_NOTIFY_EMAIL` and SMTP variables in `.env` to receive email alerts.

## 5. Notes

- The agent prompt forbids hallucination — if a user asks something outside the
  knowledge base, Delphi politely redirects to `info@delphic.in` / phone.
- For production, replace the in-memory `SessionStore` in `app/sessions.py` with
  Redis or a database, and put this service behind a reverse proxy.
