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
      <div
        className="flex-1 overflow-y-auto flex flex-col gap-2.5 pt-9 px-4 pb-3 bg-[radial-gradient(circle_at_100%_0%,rgba(0,72,160,0.04),transparent_220px),#fff] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[rgba(0,72,160,0.18)] [&::-webkit-scrollbar-thumb]:rounded-lg"
        ref={scrollerRef}
      >
        {chat.messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {chat.error && (
          <div className="self-stretch px-3 py-2 rounded-[10px] bg-[rgba(220,38,38,0.08)] border border-[rgba(220,38,38,0.25)] text-[#b91c1c] text-xs">
            {chat.error}
          </div>
        )}
        {voice.voiceError && (
          <div className="self-stretch px-3 py-2 rounded-[10px] bg-[rgba(220,38,38,0.08)] border border-[rgba(220,38,38,0.25)] text-[#b91c1c] text-xs">
            {voice.voiceError}
          </div>
        )}
      </div>

      {chat.messages.length <= 1 && !chat.isStreaming && (
        <div className="flex flex-wrap gap-1.5 px-4 pb-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              className="px-3 py-[7px] rounded-full bg-[rgba(0,72,160,0.08)] text-primary border border-[rgba(0,72,160,0.18)] text-xs cursor-pointer hover:bg-[rgba(0,72,160,0.16)]"
              onClick={() => handleSubmit(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        className="flex items-end gap-1.5 px-3 py-2.5 border-t border-ink/10 bg-[#fafbfd]"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <textarea
          ref={inputRef}
          className="flex-1 resize-none max-h-[100px] min-h-10 rounded-[14px] border border-ink/10 bg-white px-3 py-2.5 font-[inherit] text-sm text-[#101010] outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,72,160,0.12)] disabled:bg-[#f4f5f8] disabled:cursor-not-allowed"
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
          className={`shrink-0 inline-grid h-10 w-10 place-items-center rounded-full bg-[rgba(0,72,160,0.08)] text-primary cursor-pointer [&:not(:disabled):hover]:bg-[rgba(0,72,160,0.18)] [&:not(:disabled):hover]:scale-[1.06] disabled:opacity-50 disabled:cursor-not-allowed${
            voice.state === 'recording'
              ? ' bg-[#ef4444] text-white animate-[chatbot-mic-pulse_1.2s_ease-out_infinite]'
              : ''
          }`}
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
          className="shrink-0 inline-grid h-10 w-10 place-items-center rounded-full bg-primary text-white cursor-pointer [&:not(:disabled):hover]:bg-[#003578] disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!input.trim() || chat.isStreaming}
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </form>

      <button
        type="button"
        className="bg-transparent border-0 text-primary font-medium cursor-pointer hover:underline pt-0 px-4 pb-2 text-[11px] text-left self-start"
        onClick={chat.resetSession}
      >
        New conversation
      </button>
    </>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div
      className={`flex gap-1 max-w-[88%] animate-[chatbot-msg-in_0.2s_ease-out] ${
        isUser ? 'self-end flex-row-reverse' : 'self-start items-end'
      }`}
    >
      {!isUser && (
        <span
          className="relative shrink-0 grid h-7 w-7 place-items-center rounded-full bg-primary text-white before:h-[14px] before:w-[14px] before:rounded-[3px] before:content-[''] before:bg-[linear-gradient(135deg,#fff_50%,transparent_50%)_top_left/50%_50%_no-repeat,radial-gradient(circle_at_100%_0%,#fff_50%,transparent_50%)_top_right/50%_50%_no-repeat,linear-gradient(45deg,#fff_50%,transparent_50%)_bottom_left/50%_50%_no-repeat,radial-gradient(circle_at_0%_100%,#fff_50%,transparent_50%)_bottom_right/50%_50%_no-repeat]"
          aria-hidden
        >
          <span className="hidden" />
        </span>
      )}
      <div className="flex flex-col">
        <span
          className={`px-3.5 py-2.5 rounded-2xl text-sm leading-[1.45] whitespace-pre-wrap break-words ${
            isUser ? 'bg-primary text-white rounded-br-[4px]' : 'bg-[#f3f5f9] text-[#101010] rounded-bl-[4px]'
          }`}
        >
          {message.content || (message.streaming ? '' : ' ')}
          {message.streaming && (
            <span
              className="inline-block h-4 w-[7px] ml-[3px] align-[-3px] bg-current opacity-70 animate-[chatbot-blink_0.85s_steps(2,start)_infinite]"
              aria-hidden
            />
          )}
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
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="animate-[chatbot-spin_0.9s_linear_infinite]">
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
