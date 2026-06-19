import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Careers', to: '/career' },
  { label: 'Our Team', to: '/team' },
  { label: 'Fun & Activities', to: '/activities' },
] as const;

type HeaderProps = {
  variant?: 'hero' | 'fixed';
};

const headerVariantClasses = {
  hero: 'absolute top-0 left-0 right-0',
  fixed: 'fixed top-0 left-0 right-0 w-full border-b border-[rgba(16,16,16,0.6)]',
} as const;

export function Header({ variant = 'hero' }: HeaderProps) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- closing menu on nav is intentional
  useEffect(() => { setIsMenuOpen(false); }, [location.pathname]);

  return (
    <header
      className={`relative z-20 box-border flex h-[88px] w-full items-center justify-between bg-white px-[clamp(1rem,3vw,2.5rem)] max-[640px]:h-20 max-[640px]:px-4 max-[480px]:px-3 ${headerVariantClasses[variant]}`}
      data-node-id="1:555"
    >
      <Link
        to="/"
        className="relative z-[1] block h-[51px] w-[100px] shrink-0 max-[640px]:h-11 max-[640px]:w-[86px]"
        aria-label="Delphic Global home"
        data-node-id="1:556"
      >
        <img
          src="/assets/header/logo.png"
          alt="Delphic"
          width={100}
          height={51}
          className="absolute inset-0 h-full max-w-none w-full object-contain object-left pointer-events-none"
        />
      </Link>

      <nav
        className="absolute left-1/2 -translate-x-1/2 shrink-0 flex items-center rounded-[64px] border border-black bg-white/30 px-[clamp(1rem,2vw,1.5rem)] py-3 max-[640px]:hidden"
        aria-label="Main navigation"
        data-node-id="1:558"
      >
        <ul className="flex shrink-0 items-start gap-[clamp(1.5rem,3vw,2.5rem)] m-0 p-0 list-none" data-node-id="1:559">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`font-nav text-base font-normal leading-none uppercase whitespace-nowrap no-underline hover:text-[#003578] ${
                  location.pathname === item.to ? 'text-primary' : 'text-[#101010]'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-3">
        <a
          href="/#contact"
          className="group relative z-[1] box-border inline-flex h-14 shrink-0 items-center gap-4 rounded-full bg-primary py-4 pr-[39px] pl-[55px] no-underline hover:bg-[#003a85] hover:shadow-[0_4px_16px_rgba(0,72,160,0.35)] active:bg-[#002f6e] active:scale-[0.98] max-[640px]:h-10 max-[640px]:gap-2 max-[640px]:py-3 max-[640px]:px-3 max-[400px]:pl-3.5 max-[400px]:pr-3.5"
          data-node-id="1:564"
        >
          <span className="font-clash text-base leading-6 font-medium text-white text-center whitespace-nowrap max-[640px]:hidden" data-node-id="1:566">
            Get In Touch
          </span>
          <span className="flex shrink-0 items-center self-stretch" data-node-id="1:567">
            <img
              src="/assets/header/cta-arrow.svg"
              alt=""
              width={24}
              height={24}
              className="block h-6 w-[23.781px] shrink-0 transition-opacity duration-[450ms] ease-in-out group-hover:opacity-[0.85] max-[640px]:h-5 max-[640px]:w-5"
            />
          </span>
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="hidden max-[640px]:flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full border border-black/15 bg-white max-[480px]:h-10 max-[480px]:w-10"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          <span className={`block h-[2px] w-5 bg-[#101010] transition-transform duration-300 ${isMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block h-[2px] w-5 bg-[#101010] transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-[2px] w-5 bg-[#101010] transition-transform duration-300 ${isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="absolute top-full left-0 right-0 z-30 hidden max-[640px]:block border-b border-[rgba(16,16,16,0.6)] bg-white shadow-[0_12px_24px_rgba(16,16,16,0.08)]"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-4">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block rounded-2xl px-4 py-3 font-nav text-base font-normal uppercase no-underline hover:bg-primary/5 hover:text-[#003578] ${
                    location.pathname === item.to ? 'bg-primary/5 text-primary' : 'text-[#101010]'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
