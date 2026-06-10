import { assets } from '../assets';
import './ActivitiesMomentsSection.css';

const ACTIVITY_ITEMS = [
  {
    title: 'Team Outing - Lonavala Trip',
    desc: 'A refreshing break in the hills of relax, reconnect and recharge.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: 'Diwali Celebration',
    desc: 'Lights, laughter and lots of joy as we celebrated the festival of lights together.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: 'Leadership Workshop',
    desc: 'Learning, sharing, and growing together through insightful sessions.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: 'Cricket Tournament',
    desc: 'Team spirit in action as employees enjoyed friendly competition and camaraderie.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: "Women's Day Celebration",
    desc: 'Honoring the incredible women who inspire and lead every day.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: 'Food Festival',
    desc: 'A delicious spread and great company made it a memorable day.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: 'Community Clean-up Drive',
    desc: 'Giving back to society and making a positive impact together.',
    instagramUrl: 'https://instagram.com',
  },
  {
    title: 'Christmas Celebration',
    desc: 'Spreading cheer and holiday vibes with fun games and festivities.',
    instagramUrl: 'https://instagram.com',
  },
] as const;

type ActivitiesMomentsSectionProps = {
  inset?: 48 | 96;
};

export function ActivitiesMomentsSection({ inset = 48 }: ActivitiesMomentsSectionProps) {
  return (
    <section
      className={`moments-section moments-section--inset-${inset}`}
      data-node-id="1:2655"
    >
      <div className="moments-section__white-head" data-node-id="1:2658">
        <div className="moments-section__head" data-node-id="1:2659">
          <div className="moments-section__copy experts__intro" data-node-id="1:2660">
            <p className="moments-section__label section-label" data-node-id="1:2663">
              Delphic Culture
            </p>
            <h2 className="moments-section__title" data-node-id="1:2664">
              <span className="moments-section__title-line">
                We Connect, We Celebrate,
              </span>
              <span className="moments-section__title-line">
                We Create <span className="moments-section__title-accent">Moments</span>
              </span>
            </h2>
            <p className="moments-section__desc" data-node-id="1:2666">
              From team outings and festive celebrations to learning sessions and
              milestone achievements, every experience at Delphic strengthens our
              culture and brings our people closer together.
            </p>
          </div>
          <div className="moments-section__aside" data-node-id="1:2667">
            <img
              className="moments-section__logo"
              src={assets.activities.momentsLogo}
              alt="Delphic"
              width={130}
              height={52}
              data-node-id="1:2668"
            />
            <p className="moments-section__outline" aria-hidden data-node-id="1:2669">
              Activities
            </p>
          </div>
        </div>
      </div>

      <div className="moments-section__stage">
        <div className="moments-section__bg" aria-hidden>
          <video
            src="/assets/hero/hero-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
            data-node-id="1:2656"
          />
          <div className="moments-section__gradient" data-node-id="1:2657" />
        </div>

        <div className="moments-section__grid-wrap" data-node-id="1:2738">
          <div className="moments-section__grid">
            {ACTIVITY_ITEMS.map((item, index) => (
              <article key={item.title} className="moments-section__card">
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="moments-section__card-img"
                >
                  <img
                    src={assets.activities.activityCards[index]}
                    alt={item.title}
                  />
                  <svg
                    className="moments-section__instagram-icon"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <circle cx="17.5" cy="6.5" r="1.5" />
                  </svg>
                </a>
                <div className="moments-section__card-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
