import { assets } from '../assets';
import './SocialMediaSection.css';

const SOCIAL_LINKS = [
  { href: 'https://twitter.com/delphicglobal', icon: assets.activities.socialTwitter, label: 'X' },
  { href: 'https://linkedin.com/company/delphicglobal', icon: assets.activities.socialLinkedin, label: 'LinkedIn' },
  { href: 'https://facebook.com/delphicglobal', icon: assets.activities.socialFacebook, label: 'Facebook' },
] as const;

function ReelPlayIcon() {
  return (
    <svg
      className="social-media__play-icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M8 5.033C8 2.723 10.534 1.264 12.597 2.385L21.409 9.353C21.889 9.608 22.291 9.99 22.571 10.456C22.851 10.922 23 11.456 23 12C23 12.544 22.851 13.078 22.571 13.544C22.291 14.01 21.889 14.392 21.409 14.647L12.597 21.614C10.534 22.737 8 21.277 8 18.968V5.033Z"
        fill="#101010"
      />
    </svg>
  );
}

type SocialMediaSectionProps = {
  inset?: 48 | 96;
};

export function SocialMediaSection({ inset = 48 }: SocialMediaSectionProps) {
  return (
    <section
      className={`social-media social-media--inset-${inset}`}
      data-node-id="1:2613"
    >
      <div className="social-media__inner" data-node-id="1:2615">
        <p className="social-media__outline" aria-hidden data-node-id="1:2614">
          Social Media
        </p>
        <div className="social-media__copy experts__intro" data-node-id="1:2616">
          <p className="social-media__label section-label" data-node-id="1:2620">
            Social Media
          </p>
          <h2 className="social-media__title" data-node-id="1:2621">
            <span className="social-media__title-line">Follow us</span>
            <span className="social-media__title-line">
              on <span className="social-media__title-accent">Instagram</span>
            </span>
          </h2>
          <p className="social-media__desc" data-node-id="1:2623">
            Behind-the-scenes moments, team highlights, celebrations, and a peek
            into life at Delphic.
          </p>
          <div className="social-media__links" data-node-id="1:2624">
            <a
              href="https://instagram.com/delphicglobal"
              className="social-media__handle"
              target="_blank"
              rel="noopener noreferrer"
              data-node-id="1:2625"
            >
              @Delphicglobal
              <img
                src={assets.activities.socialArrow}
                alt=""
                width={26}
                height={26}
              />
            </a>
            <div className="social-media__icons" data-node-id="1:2629">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="social-media__icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <img src={link.icon} alt="" width={36} height={36} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="social-media__reels" data-node-id="1:2636">
          {assets.activities.reels.map((src, index) => (
            <button
              key={src}
              type="button"
              className="social-media__reel"
              aria-label={`Play Instagram reel ${index + 1}`}
            >
              <span className="social-media__reel-media">
                <img className="social-media__reel-img" src={src} alt="" />
              </span>
              <span className="social-media__play" aria-hidden>
                <span className="social-media__play-circle">
                  <ReelPlayIcon />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="social-media__bar social-media__bar--top"
        aria-hidden
        data-node-id="1:2654"
      />
      <div
        className="social-media__bar social-media__bar--bottom"
        aria-hidden
        data-node-id="1:2653"
      />
    </section>
  );
}
