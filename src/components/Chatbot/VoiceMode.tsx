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

  return (
    <div className="voice-mode">
      <div className="voice-mode__stage">
        <button
          type="button"
          className={`voice-mode__orb voice-mode__orb--${stage}`}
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
          <span className="voice-mode__orb-inner">
            {stage === 'thinking' || stage === 'transcribing' ? (
              <SpinnerIcon />
            ) : stage === 'speaking' ? (
              <SpeakerIcon />
            ) : (
              <MicIcon />
            )}
          </span>
          <span className="voice-mode__ring voice-mode__ring--1" aria-hidden />
          <span className="voice-mode__ring voice-mode__ring--2" aria-hidden />
          <span className="voice-mode__ring voice-mode__ring--3" aria-hidden />
        </button>
      </div>

      <p className="voice-mode__status">{statusText[stage]}</p>

      <div className="voice-mode__transcript">
        {userTranscript && (
          <div className="voice-mode__turn voice-mode__turn--user">
            <span className="voice-mode__label">You</span>
            <p>{userTranscript}</p>
          </div>
        )}
        {assistantText && (
          <div className="voice-mode__turn voice-mode__turn--bot">
            <span className="voice-mode__label">Delphi</span>
            <p>{assistantText}{chat.isStreaming && <span className="chatbot__cursor" aria-hidden />}</p>
          </div>
        )}
        {!userTranscript && !assistantText && (
          <p className="voice-mode__hint">
            Ask about Delphic Global's services, leadership, projects or how
            we can help your business — in any of the supported languages.
          </p>
        )}
      </div>

      {(chat.error || voice.voiceError) && (
        <div className="chatbot__error">{chat.error || voice.voiceError}</div>
      )}

      <div className="voice-mode__controls">
        <label className="voice-mode__switch">
          <input
            type="checkbox"
            checked={autoConverse}
            onChange={(e) => setAutoConverse(e.target.checked)}
          />
          <span>Continuous conversation</span>
        </label>
        <button
          type="button"
          className="voice-mode__stop"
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
    <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden className="chatbot__spinner">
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
