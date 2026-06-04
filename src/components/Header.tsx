import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Careers', to: '/career' },
  { label: 'Our Team', to: '/team' },
  { label: 'Fun & Activities', to: '/activities' },
] as const;

type HeaderProps = {
  variant?: 'hero' | 'fixed';
};

export function Header({ variant = 'hero' }: HeaderProps) {
  const location = useLocation();

  return (
    <header className={`header header--${variant}`} data-node-id="1:555">
      <Link
        to="/"
        className="header__logo"
        aria-label="Delphic Global home"
        data-node-id="1:556"
      >
        <img
          src="/assets/header/logo.png"
          alt="Delphic"
          width={100}
          height={51}
        />
      </Link>

      <div className="header__center" data-node-id="1:557">
        <nav
          className="header__nav-pill"
          aria-label="Main navigation"
          data-node-id="1:558"
        >
          <ul className="header__links" data-node-id="1:559">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={
                    location.pathname === item.to ? 'header__link--active' : ''
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/#contact" className="header__cta" data-node-id="1:564">
          <span className="header__cta-text" data-node-id="1:566">
            Get In Touch
          </span>
          <span className="header__cta-icon" data-node-id="1:567">
            <img
              src="/assets/header/cta-arrow.svg"
              alt=""
              width={24}
              height={24}
            />
          </span>
        </a>
      </div>

      <button
        type="button"
        className="header__menu"
        aria-label="Open menu"
        data-node-id="1:569"
      >
        <span className="header__menu-inner">
          <img
            src="/assets/header/menu-lines.svg"
            alt=""
            width={118}
            height={14}
          />
        </span>
      </button>
    </header>
  );
}
