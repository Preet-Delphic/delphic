import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bar" aria-hidden />
      <div className="container footer__inner">
        <p className="footer__tagline">
          Reach out to discuss IT solutions, strategic partnerships, and career{' '}
          <span className="footer__tagline-accent">opportunities.</span>
        </p>

        <nav className="footer__nav" aria-label="Footer">
          <Link to="/">Company</Link>
          <Link to="/career">Careers</Link>
          <a href="/#services">projects</a>
          <Link to="/team">team</Link>
        </nav>

        <div className="footer__bottom">
          <p className="footer__copy">
            All rights reserved. Copyrights © 2022 Ltd.
          </p>
          <nav className="footer__legal" aria-label="Legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </nav>
          <div className="footer__social">
            <a href="#" aria-label="LinkedIn">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor">
                <rect width="26" height="26" rx="4" fill="#0048a0" />
                <path
                  d="M8 11v8H5v-8h3zm-1.5-3.5a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5zM21 19h-3v-4c0-1-.5-2-2-2s-1.5 1-1.5 2v4h-3v-8h3v1.2c.6-1 1.5-1.2 2.5-1.2 2 0 3.5 1.2 3.5 4.5V19z"
                  fill="white"
                />
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg width="28" height="26" viewBox="0 0 28 26" fill="currentColor">
                <rect width="28" height="26" rx="4" fill="#0048a0" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
