/**
 * API client for the chatbot backend (FastAPI).
 *
 * Override the base URL by setting `VITE_CHATBOT_API` in `.env.local`,
 * otherwise it falls back to `http://localhost:8000`.
 */

// Default to '' (relative) so requests go through the Vite proxy / same origin
// in production. Override with VITE_CHATBOT_API if the backend is on a
// different origin.
const API_BASE =
  (import.meta.env.VITE_CHATBOT_API as string | undefined)?.replace(/\/$/, '') ||
  '';

export interface CreateSessionResponse {
  session_id: string;
  language: string;
}

export async function createSession(language: string): Promise<CreateSessionResponse> {
  const res = await fetch(`${API_BASE}/api/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language }),
  });
  if (!res.ok) throw new Error(`session failed: ${res.status}`);
  return res.json();
}

export interface StreamHandlers {
  onSession?: (sessionId: string) => void;
  onToken: (text: string) => void;
  onDone?: () => void;
  onError?: (message: string) => void;
  signal?: AbortSignal;
}

export async function streamChat(
  params: { sessionId: string | null; message: string; language: string },
  handlers: StreamHandlers,
): Promise<void> {
  const res = await fetch(`${API_BASE}/api/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
    body: JSON.stringify({
      session_id: params.sessionId,
      message: params.message,
      language: params.language,
    }),
    signal: handlers.signal,
  });

  if (!res.ok || !res.body) {
    const detail = await res.text().catch(() => '');
    throw new Error(`chat stream failed: ${res.status} ${detail}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let sepIdx: number;
    while ((sepIdx = buffer.indexOf('\n\n')) !== -1) {
      const rawEvent = buffer.slice(0, sepIdx);
      buffer = buffer.slice(sepIdx + 2);
      const parsed = parseSseBlock(rawEvent);
      if (!parsed) continue;
      switch (parsed.event) {
        case 'session':
          if (parsed.data.session_id) handlers.onSession?.(parsed.data.session_id);
          break;
        case 'token':
          handlers.onToken(parsed.data.text || '');
          break;
        case 'done':
          handlers.onDone?.();
          break;
        case 'error':
          handlers.onError?.(parsed.data.message || 'unknown error');
          break;
      }
    }
  }
}

interface SseBlock {
  event: string;
  data: Record<string, unknown> & { session_id?: string; text?: string; message?: string };
}

function parseSseBlock(raw: string): SseBlock | null {
  let event = 'message';
  const dataLines: string[] = [];
  for (const line of raw.split('\n')) {
    if (line.startsWith('event:')) event = line.slice(6).trim();
    else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
  }
  if (!dataLines.length) return null;
  try {
    return { event, data: JSON.parse(dataLines.join('\n')) };
  } catch {
    return { event, data: {} };
  }
}

export async function transcribeAudio(blob: Blob, languageCode: string): Promise<{ transcript: string; language_code: string }> {
  const form = new FormData();
  form.append('file', blob, 'speech.webm');
  if (languageCode && languageCode !== 'auto') form.append('language_code', languageCode);

  const res = await fetch(`${API_BASE}/api/voice/stt`, { method: 'POST', body: form });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`stt failed: ${res.status} ${text}`);
  }
  return res.json();
}

export async function synthesizeSpeech(text: string, languageCode: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/voice/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language_code: languageCode }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`tts failed: ${res.status} ${detail}`);
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}
