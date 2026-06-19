/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs */
import { useEffect, useRef, useState } from 'react';
import { useChat } from './useChat';
import { useVoice } from './useVoice';
import type { ChatMessage } from './types';

interface VoiceModeProps {
  language: string;
  visible: boolean;
}

type Stage =
  | 'idle'         // Waiting for user to start
  | 'listening'    // Mic open, capturing
  | 'transcribing' // STT in flight
  | 'thinking'     // LLM streaming
  | 'speaking';    // TTS playing

const ORB_BASE_SHADOW =
  'shadow-[0_18px_40px_rgba(0,72,160,0.35),inset_0_0_0_calc(2px+var(--level)*14px)_rgba(255,255,255,0.18)]';

export function VoiceMode({ language, visible }: VoiceModeProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [autoConverse, setAutoConverse] = useState(true);
  const lastAssistantRef = useRef<string>('');
  const lastUserRef = useRef<string>('');

  const chat = useChat({ language });

  const voice = useVoice({
    language,
    autoStop: true,
    silenceMs: 1500,
    onSpeakingEnd: () => {
      setStage('idle');
      if (autoConverseRef.current) {
        // Brief pause then start listening again for a continuous dialogue.
        window.setTimeout(() => beginListening(), 350);
      }
    },
    onTranscript: (text) => {
      lastUserRef.current = text;
      setStage('thinking');
      chat.send(text, {
        onAssistantText: (full) => {
          lastAssistantRef.current = full;
          if (full) {
            setStage('speaking');
            voice.speak(full);
          } else {
            setStage('idle');
          }
        },
      });
    },
  });

  // Latest version of autoConverse for callbacks
  const autoConverseRef = useRef(autoConverse);
  useEffect(() => {
    autoConverseRef.current = autoConverse;
  }, [autoConverse]);

  // Mirror chat → stage so the visual stays in sync when streaming starts
  useEffect(() => {
    if (chat.isStreaming) setStage('thinking');
  }, [chat.isStreaming]);

  // Mirror voice recording state
  useEffect(() => {
    if (voice.state === 'recording') setStage('listening');
    else if (voice.state === 'processing') setStage('transcribing');
  }, [voice.state]);

  // If the panel is closed, stop everything.
  useEffect(() => {
    if (!visible) {
      voice.cancelRecording();
      voice.stopSpeaking();
      setStage('idle');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const beginListening = () => {
    if (voice.state !== 'idle' || chat.isStreaming || voice.isSpeaking) return;
    voice.startRecording();
  };

  const stopEverything = () => {
    voice.cancelRecording();
    voice.stopSpeaking();
    chat.stop();
    setStage('idle');
  };

  const statusText: Record<Stage, string> = {
    idle: autoConverse
      ? 'Tap the mic to start a conversation'
      : 'Tap the mic and speak',
    listening: 'Listening… I will stop when you do',
    transcribing: 'Got it, transcribing…',
    thinking: 'Thinking…',
    speaking: 'Speaking…',
  };

  const lastTurn = pickLastTurn(chat.messages);
  const userTranscript = lastUserRef.current || lastTurn.user;
  const assistantText = lastAssistantRef.current || lastTurn.assistant;

  const isListening = stage === 'listening';
  const orbStateClasses =
    stage === 'speaking'
      ? 'bg-[linear-gradient(135deg,#29c46f,#0c7a3f)] shadow-[0_18px_40px_rgba(41,196,111,0.35)] cursor-pointer'
      : stage === 'thinking' || stage === 'transcribing'
        ? `bg-[linear-gradient(135deg,#6b7280,#374151)] ${ORB_BASE_SHADOW} cursor-progress`
        : `bg-[linear-gradient(135deg,#0048a0,#003578)] ${ORB_BASE_SHADOW} cursor-pointer`;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 pt-3.5 px-4 pb-3 bg-[radial-gradient(circle_at_50%_0%,rgba(0,72,160,0.08),transparent_220px),#fff]">
      <div className="relative grid place-items-center pt-[18px] pb-3">
        <button
          type="button"
          className={`relative grid h-[132px] w-[132px] place-items-center rounded-full border-0 text-white hover:opacity-90 ${orbStateClasses}`}
          onClick={() => {
            if (stage === 'listening') voice.stopRecording();
            else if (stage === 'speaking') voice.stopSpeaking();
            else if (stage === 'idle') beginListening();
          }}
          style={{ '--level': Math.min(1, voice.level * 4) } as React.CSSProperties}
          aria-label={
            stage === 'listening' ? 'Stop recording' : stage === 'speaking' ? 'Stop voice' : 'Start speaking'
          }
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/18">
            {stage === 'thinking' || stage === 'transcribing' ? (
              <SpinnerIcon />
            ) : stage === 'speaking' ? (
              <SpeakerIcon />
            ) : (
              <MicIcon />
            )}
          </span>
          <span
            className={`absolute inset-0 rounded-full border-2 border-[rgba(0,72,160,0.45)] opacity-0 pointer-events-none${
              isListening ? ' animate-[voice-orb-ring_1.8s_ease-out_infinite]' : ''
            }`}
            aria-hidden
          />
          <span
            className={`absolute inset-0 rounded-full border-2 border-[rgba(0,72,160,0.45)] opacity-0 pointer-events-none${
              isListening ? ' animate-[voice-orb-ring_1.8s_ease-out_infinite] [animation-delay:0.6s]' : ''
            }`}
            aria-hidden
          />
          <span
            className={`absolute inset-0 rounded-full border-2 border-[rgba(0,72,160,0.45)] opacity-0 pointer-events-none${
              isListening ? ' animate-[voice-orb-ring_1.8s_ease-out_infinite] [animation-delay:1.2s]' : ''
            }`}
            aria-hidden
          />
        </button>
      </div>

      <p className="m-0 text-center text-[13px] font-medium text-primary tracking-[0.3px]">{statusText[stage]}</p>

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-2.5 rounded-[14px] bg-[#f7f8fb] p-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[rgba(0,72,160,0.18)] [&::-webkit-scrollbar-thumb]:rounded-lg">
        {userTranscript && (
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold tracking-[0.6px] uppercase text-ink/60">You</span>
            <p className="m-0 text-sm leading-[1.45] whitespace-pre-wrap break-words text-primary font-medium">
              {userTranscript}
            </p>
          </div>
        )}
        {assistantText && (
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold tracking-[0.6px] uppercase text-ink/60">Delphi</span>
            <p className="m-0 text-sm leading-[1.45] whitespace-pre-wrap break-words text-[#101010]">
              {assistantText}
              {chat.isStreaming && (
                <span
                  className="inline-block h-4 w-[7px] ml-[3px] align-[-3px] bg-current opacity-70 animate-[chatbot-blink_0.85s_steps(2,start)_infinite]"
                  aria-hidden
                />
              )}
            </p>
          </div>
        )}
        {!userTranscript && !assistantText && (
          <p className="m-0 p-2.5 text-[12.5px] leading-[1.5] text-ink/60 text-center">
            Ask about Delphic Global's services, leadership, projects or how
            we can help your business — in any of the supported languages.
          </p>
        )}
      </div>

      {(chat.error || voice.voiceError) && (
        <div className="self-stretch px-3 py-2 rounded-[10px] bg-[rgba(220,38,38,0.08)] border border-[rgba(220,38,38,0.25)] text-[#b91c1c] text-xs">
          {chat.error || voice.voiceError}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 pt-1">
        <label className="inline-flex items-center gap-2 text-xs text-ink/60 cursor-pointer select-none">
          <input
            type="checkbox"
            className="accent-primary h-3.5 w-3.5"
            checked={autoConverse}
            onChange={(e) => setAutoConverse(e.target.checked)}
          />
          <span>Continuous conversation</span>
        </label>
        <button
          type="button"
          className="px-3.5 py-[7px] rounded-full border border-primary text-primary bg-white text-xs font-medium cursor-pointer [&:not(:disabled):hover]:bg-[rgba(0,72,160,0.08)] disabled:opacity-45 disabled:cursor-not-allowed"
          onClick={stopEverything}
          disabled={stage === 'idle' && !chat.isStreaming && !voice.isSpeaking}
        >
          End turn
        </button>
      </div>
    </div>
  );
}

function pickLastTurn(messages: ChatMessage[]): { user: string; assistant: string } {
  let user = '';
  let assistant = '';
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (!assistant && m.role === 'assistant' && m.id !== 'welcome') assistant = m.content;
    else if (!user && m.role === 'user') user = m.content;
    if (user && assistant) break;
  }
  return { user, assistant };
}

function MicIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="3" width="6" height="12" rx="3" fill="currentColor" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden className="animate-[chatbot-spin_0.9s_linear_infinite]">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" fill="none" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 9h4l5-4v14l-5-4H4V9Z" fill="currentColor" />
      <path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
