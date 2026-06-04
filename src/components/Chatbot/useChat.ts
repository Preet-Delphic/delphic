import { useCallback, useEffect, useRef, useState } from 'react';
import { streamChat } from './api';
import type { ChatMessage } from './types';

const STORAGE_KEY = 'delphic_chatbot_session';

interface UseChatOpts {
  language: string;
  onAssistantComplete?: (message: ChatMessage) => void;
}

export function useChat({ language, onAssistantComplete }: UseChatOpts) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hi! I'm Delphi, your assistant from Delphic Global. Ask me anything about our services, team, projects or how we can help your business.",
    },
  ]);
  const [sessionId, setSessionId] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : window.localStorage.getItem(STORAGE_KEY),
  );
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (sessionId) {
      try { window.localStorage.setItem(STORAGE_KEY, sessionId); } catch { /* ignore */ }
    }
  }, [sessionId]);

  const send = useCallback(
    async (text: string, opts?: { onAssistantText?: (full: string) => void }) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      setError(null);
      const userMsg: ChatMessage = { id: cryptoId(), role: 'user', content: trimmed };
      const assistantId = cryptoId();
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        streaming: true,
      };
      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      let collected = '';

      try {
        await streamChat(
          { sessionId, message: trimmed, language },
          {
            signal: controller.signal,
            onSession: (sid) => setSessionId(sid),
            onToken: (chunk) => {
              collected += chunk;
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, content: collected } : m)),
              );
            },
            onError: (msg) => setError(msg),
          },
        );
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError((err as Error).message || 'Something went wrong.');
        }
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, streaming: false } : m)),
        );
        const finalMsg: ChatMessage = {
          id: assistantId,
          role: 'assistant',
          content: collected,
        };
        opts?.onAssistantText?.(collected);
        if (collected) onAssistantComplete?.(finalMsg);
      }
    },
    [isStreaming, language, onAssistantComplete, sessionId],
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const resetSession = useCallback(() => {
    abortRef.current?.abort();
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setSessionId(null);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content:
          "Fresh start! Ask me anything about Delphic Global, Gulati Industries, our services or team.",
      },
    ]);
  }, []);

  return { messages, sessionId, isStreaming, error, send, stop, resetSession };
}

function cryptoId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
