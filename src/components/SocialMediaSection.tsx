import { assets } from '../assets';
import './SocialMediaSection.css';

const SOCIAL_LINKS = [
  { href: 'https://twitter.com/delphicglobal', icon: assets.activities.socialTwitter, label: 'X' },
  { href: 'https://linkedin.com/company/delphicglobal', icon: assets.activities.socialLinkedin, label: 'LinkedIn' },
  { href: 'https://facebook.com/delphicglobal', icon: assets.activities.socialFacebook, label: 'Facebook' },
] as const;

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
        <div className="social-media__copy" data-node-id="1:2616">
          <p className="social-media__label" data-node-id="1:2620">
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
          {assets.activities.reels.map((src) => (
            <div key={src} className="social-media__reel">
              <img src={src} alt="" />
              <span className="social-media__play" aria-hidden>
                <img
                  src={assets.activities.playIcon}
                  alt=""
                  width={24}
                  height={24}
                />
              </span>
            </div>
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
