import { useState } from 'react';
import { ChatMode } from './ChatMode';
import { VoiceMode } from './VoiceMode';
import { RobotLauncher } from './RobotLauncher';
import { LANGUAGES } from './types';

type Mode = 'chat' | 'voice';

const LANG_ARROW_BG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path d='M1 1l4 4 4-4' stroke='white' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>\")";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('chat');
  const [language, setLanguage] = useState('en-IN');

  return (
    <div className="fixed right-[15px] bottom-0 z-[999] font-clash max-[480px]:right-3">
      {isOpen && (
        <section
          className="fixed right-[15px] bottom-[106px] z-[1000] flex w-[380px] max-w-[calc(100vw-32px)] max-h-[calc(100vh-198px)] h-[min(620px,calc(100vh-198px))] flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_20px_60px_rgba(0,30,80,0.18),0_4px_16px_rgba(0,30,80,0.08)] animate-[chatbot-pop_0.25s_ease-out] max-[480px]:right-3 max-[480px]:bottom-24 max-[480px]:w-[calc(100vw-24px)] max-[480px]:max-h-[calc(100vh-164px)] max-[480px]:h-[min(560px,calc(100vh-164px))]"
          role="dialog"
          aria-label="Delphic chatbot"
        >
          <header className="flex shrink-0 items-center justify-between gap-3 bg-[linear-gradient(135deg,#0048a0,#003578)] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2">
              <span
                className="relative inline-grid h-[38px] w-[38px] place-items-center rounded-full border border-white/35 bg-white/15 before:h-[18px] before:w-[18px] before:rounded before:opacity-95 before:content-[''] before:bg-[linear-gradient(135deg,#fff_50%,transparent_50%)_top_left/50%_50%_no-repeat,radial-gradient(circle_at_100%_0%,#fff_50%,transparent_50%)_top_right/50%_50%_no-repeat,linear-gradient(45deg,#fff_50%,transparent_50%)_bottom_left/50%_50%_no-repeat,radial-gradient(circle_at_0%_100%,#fff_50%,transparent_50%)_bottom_right/50%_50%_no-repeat]"
                aria-hidden
              >
                <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#003578] bg-[#29c46f]" />
              </span>
              <div>
                <p className="m-0 text-base font-semibold tracking-[0.2px]">Delphi</p>
                <p className="mt-0.5 mr-0 mb-0 ml-0 text-[11px] tracking-[0.4px] uppercase opacity-85">
                  AI assistant · online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Language"
                className="appearance-none cursor-pointer rounded-full border border-white/25 bg-white/12 bg-no-repeat py-[5px] pr-[22px] pl-2 text-xs text-white"
                style={{ backgroundImage: LANG_ARROW_BG, backgroundPosition: 'right 8px center' }}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="text-[#101010]">
                    {l.native}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="inline-grid h-8 w-8 place-items-center rounded-full border border-white/18 bg-white/12 text-white cursor-pointer hover:bg-white/22 hover:scale-105"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div className="flex shrink-0 gap-1 bg-[#fafbfd] pt-2 px-2.5 border-b border-ink/10" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'chat'}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-[9px] border-0 bg-transparent font-[inherit] text-[13px] font-medium tracking-[0.3px] text-ink/60 border-b-2 border-b-transparent cursor-pointer hover:text-primary${mode === 'chat' ? ' text-primary border-b-primary' : ''}`}
              onClick={() => setMode('chat')}
            >
              <ChatIconSm /> Chat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'voice'}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-[9px] border-0 bg-transparent font-[inherit] text-[13px] font-medium tracking-[0.3px] text-ink/60 border-b-2 border-b-transparent cursor-pointer hover:text-primary${mode === 'voice' ? ' text-primary border-b-primary' : ''}`}
              onClick={() => setMode('voice')}
            >
              <MicIconSm /> Voice
            </button>
          </div>

          <div className="flex-1 min-h-0 flex flex-col overflow-hidden pt-4">
            {mode === 'chat' ? (
              <ChatMode language={language} visible={isOpen && mode === 'chat'} />
            ) : (
              <VoiceMode language={language} visible={isOpen && mode === 'voice'} />
            )}
          </div>

          <footer className="flex shrink-0 items-center justify-between bg-[#fafbfd] pt-1.5 px-4 pb-2.5 text-[10.5px] text-ink/60 tracking-[0.2px]">
            <span>Powered by Groq · Sarvam AI</span>
          </footer>
        </section>
      )}

      <button
        type="button"
        className={`relative inline-flex h-[180px] w-[180px] items-end justify-center overflow-visible border-0 bg-transparent p-0 cursor-pointer max-[480px]:h-[150px] max-[480px]:w-[150px] ${
          isOpen
            ? 'translate-y-[42px] hover:translate-y-[36px] hover:scale-[1.02]'
            : 'hover:-translate-y-1 hover:scale-[1.04]'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open Delphic chat assistant'}
        onClick={() => setIsOpen((v) => !v)}
      >
        <RobotLauncher isOpen={isOpen} />
        {isOpen && (
          <span
            className="hidden absolute top-2 right-0 z-[2] grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-primary text-white shadow-[0_2px_10px_rgba(0,72,160,0.4)]"
            aria-hidden
          >
            <CloseIcon />
          </span>
        )}
      </button>
    </div>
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
