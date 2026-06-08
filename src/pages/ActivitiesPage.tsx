import { PageLayout } from '../layouts/PageLayout';
import './ActivitiesPage.css';

const CULTURE_PHOTOS = [
  '/assets/activities/culture-1.png',
  '/assets/activities/culture-2.png',
  '/assets/activities/culture-3.png',
  '/assets/activities/culture-4.png',
  '/assets/activities/culture-5.png',
  '/assets/activities/culture-6.png',
];

const REELS = [
  '/assets/activities/reel-1.jpg',
  '/assets/activities/reel-2.jpg',
  '/assets/activities/reel-3.jpg',
  '/assets/activities/reel-4.jpg',
];

const ACTIVITIES = [
  {
    title: 'Team Outing - Lonavala Trip',
    desc: 'A refreshing break in the hills of relax, reconnect and recharge.',
    image: '/assets/activities/activity-1.jpg',
  },
  {
    title: 'Diwali Celebration',
    desc: 'Lights, laughter and lots of joy as we celebrated the festival of lights together.',
    image: '/assets/activities/activity-2.jpg',
  },
  {
    title: 'Leadership Workshop',
    desc: 'Learning, sharing, and growing together through insightful sessions.',
    image: '/assets/activities/activity-3.jpg',
  },
  {
    title: 'Cricket Tournament',
    desc: 'Team spirit in action as employees enjoyed friendly competition and camaraderie.',
    image: '/assets/activities/activity-4.jpg',
  },
  {
    title: "Women's Day Celebration",
    desc: 'Honoring the incredible women who inspire and lead every day.',
    image: '/assets/activities/activity-5.jpg',
  },
  {
    title: 'Food Festival',
    desc: 'A delicious spread and great company made it a memorable day.',
    image: '/assets/activities/activity-6.jpg',
  },
  {
    title: 'Community Clean-up Drive',
    desc: 'Giving back to society and making a positive impact together.',
    image: '/assets/activities/activity-7.jpg',
  },
  {
    title: 'Christmas Celebration',
    desc: 'Spreading cheer and holiday vibes with fun games and festivities.',
    image: '/assets/activities/activity-8.jpg',
  },
] as const;

export function ActivitiesPage() {
  return (
    <PageLayout>
      <div className="activities frame" data-node-id="1:2571">
        {/* Hero — Figma 1:2572 */}
        <section className="activities-hero" data-node-id="1:2572">
          <div className="activities-hero__outer" data-node-id="1:2573">
            <div className="activities-hero__bg" aria-hidden />
            <div className="activities-hero__card" data-node-id="1:2575">
              <div className="activities-hero__layout" data-node-id="1:2576">
                <div className="activities-hero__copy" data-node-id="1:2577">
                  <h1 className="activities-hero__title" data-node-id="1:2578">
                    <span className="activities-hero__blue">Company Fun &amp;</span>
                    <span className="activities-hero__dark-line">
                      ACTIVITIES.
                      <img
                        className="activities-hero__accent"
                        src="/assets/expertise/heading-accent.svg"
                        alt=""
                        width={48}
                        height={24}
                      />
                    </span>
                  </h1>
                  <p className="activities-hero__desc" data-node-id="1:2580">
                    At Delphic, we believe great work happens in a great environment.
                    Here&apos;s a glimpse of how we celebrate, connect, and grow
                    together as a team.
                  </p>
                </div>
                <div className="activities-hero__aside" data-node-id="1:2581">
                  <div className="activities-hero__shapes" aria-hidden data-node-id="1:2587">
                    <div className="activities-hero__shape activities-hero__shape--tall" />
                    <div className="activities-hero__shape" />
                    <div className="activities-hero__shape" />
                  </div>
                  <div className="activities-hero__wordmark" data-node-id="1:2591">
                    <img src="/assets/global-wordmark.png" alt="" width={248} height={126} />
                    <span>Global</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work hard culture band */}
        <section className="activities-culture">
          <div className="activities-culture__blue" aria-hidden />
          <div className="activities-culture__inner frame-inner">
            <p className="activities-culture__label">Delphic Culture</p>
            <h2 className="activities-culture__title">
              Work Hard, Have Fun, Grow{' '}
              <span className="activities-culture__accent">Together</span>
            </h2>
          </div>
          <div className="activities-culture__mosaic">
            {CULTURE_PHOTOS.map((src, i) => (
              <div key={src} className="activities-culture__tile">
                <img src={src} alt="" loading={i > 2 ? 'lazy' : 'eager'} />
              </div>
            ))}
          </div>
        </section>

        {/* Social media */}
        <section className="activities-social frame-inner">
          <p className="activities-social__outline" aria-hidden>
            Social Media
          </p>
          <div className="activities-social__copy">
            <p className="activities-social__label">Social Media</p>
            <h2 className="activities-social__title">
              Follow us on <span>Instagram</span>
            </h2>
            <p className="activities-social__desc">
              Behind-the-scenes moments, team highlights, celebrations, and a
              peek into life at Delphic.
            </p>
            <a
              href="https://instagram.com/delphicglobal"
              className="activities-social__handle"
              target="_blank"
              rel="noopener noreferrer"
            >
              @Delphicglobal
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
                <path
                  d="M6 20L20 6M20 6H8M20 6V18"
                  stroke="#0048a0"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
          <div className="activities-social__reels">
            {REELS.map((src) => (
              <div key={src} className="activities-social__reel">
                <img src={src} alt="" />
                <span className="activities-social__play" aria-hidden>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#0048a0">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
          <div className="activities-social__bar activities-social__bar--left" aria-hidden />
          <div className="activities-social__bar activities-social__bar--right" aria-hidden />
        </section>

        {/* Moments + activity grid */}
        <section className="activities-moments">
          <div className="activities-moments__head frame-inner">
            <div className="activities-moments__copy">
              <p className="activities-moments__label">Delphic Culture</p>
              <h2 className="activities-moments__title">
                We Connect, We Celebrate,
                <br />
                We Create <span>Moments</span>
              </h2>
              <p className="activities-moments__desc">
                From team outings and festive celebrations to learning sessions
                and milestone achievements, every experience at Delphic
                strengthens our culture and brings our people closer together.
              </p>
            </div>
            <div className="activities-moments__aside">
              <img src="/assets/header/logo.png" alt="" width={100} height={51} />
              <p className="activities-moments__outline" aria-hidden>
                Activities
              </p>
            </div>
          </div>

          <div className="activities-grid frame-inner">
            {ACTIVITIES.map((item) => (
              <article key={item.title} className="activities-card">
                <div className="activities-card__img">
                  <img src={item.image} alt="" />
                </div>
                <div className="activities-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
