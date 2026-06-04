import { useEffect, useRef, useState } from 'react';
import { useChat } from './useChat';
import { useVoice } from './useVoice';
import type { ChatMessage } from './types';

interface ChatModeProps {
  language: string;
  visible: boolean;
}

const SUGGESTIONS = [
  'What services does Delphic Global offer?',
  'Tell me about your leadership team',
  'Which industries do you serve?',
  'How can I contact Delphic Global?',
];

export function ChatMode({ language, visible }: ChatModeProps) {
  const [input, setInput] = useState('');
  const scrollerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const chat = useChat({ language });
  const voice = useVoice({
    language,
    onTranscript: (text) => {
      setInput('');
      chat.send(text);
    },
  });

  useEffect(() => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollTop = scrollerRef.current.scrollHeight;
  }, [chat.messages, chat.isStreaming]);

  useEffect(() => {
    if (visible) inputRef.current?.focus();
  }, [visible]);

  const handleSubmit = async (text?: string) => {
    const message = (text ?? input).trim();
    if (!message) return;
    setInput('');
    await chat.send(message);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <>
      <div className="chatbot__messages" ref={scrollerRef}>
        {chat.messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {chat.error && <div className="chatbot__error">{chat.error}</div>}
        {voice.voiceError && <div className="chatbot__error">{voice.voiceError}</div>}
      </div>

      {chat.messages.length <= 1 && !chat.isStreaming && (
        <div className="chatbot__suggestions">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              className="chatbot__chip"
              onClick={() => handleSubmit(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        className="chatbot__composer"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <textarea
          ref={inputRef}
          className="chatbot__input"
          placeholder={
            voice.state === 'recording'
              ? 'Listening… tap mic to stop'
              : 'Ask about Delphic Global…'
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          disabled={voice.state === 'processing'}
        />

        <button
          type="button"
          className={`chatbot__mic ${voice.state === 'recording' ? 'is-recording' : ''}`}
          onClick={() => {
            if (voice.state === 'recording') voice.stopRecording();
            else if (voice.state === 'idle') voice.startRecording();
          }}
          disabled={voice.state === 'processing' || chat.isStreaming}
          aria-label={voice.state === 'recording' ? 'Stop recording' : 'Record voice'}
          title="Quick voice input — switch to Voice tab for full conversation"
        >
          {voice.state === 'processing' ? <SpinnerIcon /> : <MicIcon />}
        </button>

        <button
          type="submit"
          className="chatbot__send"
          disabled={!input.trim() || chat.isStreaming}
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </form>

      <button type="button" className="chatbot__reset chatbot__reset--inline" onClick={chat.resetSession}>
        New conversation
      </button>
    </>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div className={`chatbot__bubble chatbot__bubble--${isUser ? 'user' : 'bot'}`}>
      {!isUser && (
        <span className="chatbot__bubble-avatar" aria-hidden>
          <span className="chatbot__avatar-dot" />
        </span>
      )}
      <div className="chatbot__bubble-body">
        <span className="chatbot__bubble-text">
          {message.content || (message.streaming ? '' : ' ')}
          {message.streaming && <span className="chatbot__cursor" aria-hidden />}
        </span>
      </div>
    </div>
  );
}

function MicIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="3" width="6" height="12" rx="3" fill="currentColor" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3.4 11.6 20.5 4.3a.6.6 0 0 1 .8.8l-7.3 17.1a.6.6 0 0 1-1.1 0L10 14l-7.2-2.4a.6.6 0 0 1 0-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="chatbot__spinner">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" fill="none" opacity="0.25" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
