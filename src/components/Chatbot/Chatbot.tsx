import { useState } from 'react';
import { ChatMode } from './ChatMode';
import { VoiceMode } from './VoiceMode';
import { LANGUAGES } from './types';
import './Chatbot.css';

type Mode = 'chat' | 'voice';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('chat');
  const [language, setLanguage] = useState('en-IN');

  return (
    <div className={`chatbot ${isOpen ? 'chatbot--open' : ''}`}>
      {isOpen && (
        <section
          className={`chatbot__panel chatbot__panel--${mode}`}
          role="dialog"
          aria-label="Delphic chatbot"
        >
          <header className="chatbot__header">
            <div className="chatbot__header-left">
              <span className="chatbot__avatar" aria-hidden>
                <span className="chatbot__avatar-dot" />
              </span>
              <div>
                <p className="chatbot__title">Delphi</p>
                <p className="chatbot__subtitle">AI assistant · online</p>
              </div>
            </div>
            <div className="chatbot__header-right">
              <select
                aria-label="Language"
                className="chatbot__lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.native}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="chatbot__icon-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div className="chatbot__tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'chat'}
              className={`chatbot__tab ${mode === 'chat' ? 'is-active' : ''}`}
              onClick={() => setMode('chat')}
            >
              <ChatIconSm /> Chat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'voice'}
              className={`chatbot__tab ${mode === 'voice' ? 'is-active' : ''}`}
              onClick={() => setMode('voice')}
            >
              <MicIconSm /> Voice
            </button>
          </div>

          <div className="chatbot__body">
            {mode === 'chat' ? (
              <ChatMode language={language} visible={isOpen && mode === 'chat'} />
            ) : (
              <VoiceMode language={language} visible={isOpen && mode === 'voice'} />
            )}
          </div>

          <footer className="chatbot__footer">
            <span>Powered by Groq · Sarvam AI</span>
          </footer>
        </section>
      )}

      <button
        type="button"
        className="chatbot__launcher"
        aria-label={isOpen ? 'Close chat' : 'Open Delphic chat assistant'}
        onClick={() => setIsOpen((v) => !v)}
      >
        {isOpen ? <CloseIcon /> : <ChatBubbleIcon />}
        {!isOpen && <span className="chatbot__pulse" aria-hidden />}
      </button>
    </div>
  );
}

function ChatBubbleIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-4l-4 4-1-4H7a3 3 0 0 1-3-3V5Z"
        fill="currentColor"
      />
      <circle cx="9" cy="9" r="1.2" fill="#0048a0" />
      <circle cx="12" cy="9" r="1.2" fill="#0048a0" />
      <circle cx="15" cy="9" r="1.2" fill="#0048a0" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChatIconSm() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-5l-4 4v-4H6a2 2 0 0 1-2-2V6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MicIconSm() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="3" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
