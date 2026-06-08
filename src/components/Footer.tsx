import { Link } from 'react-router-dom';
import { assets } from '../assets';
import './Footer.css';

const FOOTER_NAV = [
  { label: 'Company', to: '/' },
  { label: 'Careers', to: '/career' },
  { label: 'projects', to: '/#services' },
  { label: 'team', to: '/team' },
] as const;

export function Footer() {
  return (
    <footer className="footer frame" data-node-id="1:4408">
      <div className="footer__cta-wrap" data-node-id="1:4469">
        <img
          className="footer__cta-tab footer__cta-tab--left"
          src={assets.footer.tabLeft}
          alt=""
          aria-hidden
          data-node-id="1:4411"
        />
        <div className="footer__cta-card">
          <Link to="/#contact" className="footer__cta-btn" data-node-id="1:4470">
            <span data-node-id="1:4471">Contact US</span>
            <img
              src={assets.footer.arrowUpRight}
              alt=""
              width={20}
              height={20}
              aria-hidden
              data-node-id="1:4472"
            />
          </Link>
        </div>
        <img
          className="footer__cta-tab footer__cta-tab--right"
          src={assets.footer.tabRight}
          alt=""
          aria-hidden
          data-node-id="1:4430"
        />
      </div>

      <div className="footer__panel" data-node-id="1:4409">
        <div className="footer__grid" aria-hidden data-node-id="1:4432" />

        <div className="footer__tagline" data-node-id="1:4410">
          <p className="footer__tagline-line footer__tagline-line--dark">
            Reach out to discuss
          </p>
          <p className="footer__tagline-line footer__tagline-white">
            IT solutions, strategic partnerships,
          </p>
          <p className="footer__tagline-line">
            <span className="footer__tagline-white">and career </span>
            <span className="footer__tagline-line--dark">opportunities.</span>
          </p>
        </div>

        <div className="footer__brand" data-node-id="1:4452">
          <p className="footer__brand-name" data-node-id="1:4453">
            dELPHIC Global
          </p>
          <ul className="footer__contact-list" data-node-id="1:4454">
            <li data-node-id="1:4455">
              <img
                src={assets.footer.iconPhone}
                alt=""
                width={24}
                height={24}
                aria-hidden
              />
              <a href="tel:+917088618909">+91-70886 18909</a>
            </li>
            <li data-node-id="1:4459">
              <img
                src={assets.footer.iconMail}
                alt=""
                width={24}
                height={24}
                aria-hidden
              />
              <a href="mailto:info@delphic.in">info@delphic.in</a>
            </li>
            <li data-node-id="1:4465">
              <img
                src={assets.footer.iconLocation}
                alt=""
                width={24}
                height={24}
                aria-hidden
              />
              <address>
                Orchid Business Park, Sohna Road, Central Park II, Sector 48,
                Gurugram, Haryana – 122018
              </address>
            </li>
          </ul>
        </div>

        <nav className="footer__nav" aria-label="Footer" data-node-id="1:4425">
          {FOOTER_NAV.map((item) =>
            item.to.startsWith('/#') ? (
              <a key={item.label} href={item.to}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.to}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="footer__bottom" data-node-id="1:4412">
          <img
            className="footer__bottom-curve"
            src={assets.footer.bottomCurve}
            alt=""
            aria-hidden
          />
          <div className="footer__bottom-inner">
            <p className="footer__copy" data-node-id="1:4413">
              All rights reserved. Copyrights © 2022 Ltd.
            </p>
            <nav className="footer__legal" aria-label="Legal" data-node-id="1:4414">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms &amp; Conditions</a>
            </nav>
            <div className="footer__social" data-node-id="1:4417">
              <a href="#" aria-label="Twitter">
                <img src={assets.footer.socialTwitter} alt="" width={26} height={26} />
              </a>
              <a href="#" aria-label="Instagram">
                <img src={assets.footer.socialInstagram} alt="" width={26} height={26} />
              </a>
              <a href="#" aria-label="Facebook">
                <img src={assets.footer.socialFacebook} alt="" width={26} height={26} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
