import { PageLayout } from '../layouts/PageLayout';
import { ActivitiesMomentsSection } from '../components/ActivitiesMomentsSection';
import { CultureBandSection } from '../components/CultureBandSection';
import { SocialMediaSection } from '../components/SocialMediaSection';
import './ActivitiesPage.css';

const HERO_IMAGES = [
  '/assets/activities/culture-1.png',
  '/assets/activities/activity-1.png',
  '/assets/activities/activity-3.png',
] as const;

export function ActivitiesPage() {
  return (
    <PageLayout>
      <div className="activities frame" data-node-id="1:2571">
        {/* Hero — Figma 1:2572 */}
        <section className="activities-hero" data-node-id="1:2572">
          <div className="activities-hero__outer" data-node-id="1:2573">
            <div className="activities-hero__bg" aria-hidden>
              <video
                className="activities-hero__bg-video"
                src="/assets/hero/hero-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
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
                  <div className="activities-hero__shapes" data-node-id="1:2587">
                    {HERO_IMAGES.map((src, index) => (
                      <div
                        key={src}
                        className={`activities-hero__shape${
                          index === 0 ? ' activities-hero__shape--tall' : ''
                        }`}
                      >
                        <img src={src} alt="" />
                      </div>
                    ))}
                  </div>
                  <div className="activities-hero__wordmark flex " data-node-id="1:2591">
                    <img src="/assets/global-wordmark.png" alt="" width={248} height={126} />
                    <span className=''>Global</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work hard culture band */}
        <CultureBandSection />

        {/* Social media — Figma 1:2613 */}
        <SocialMediaSection />

        {/* Moments + activity grid — Figma 1:2655 */}
        <ActivitiesMomentsSection />
      </div>
    </PageLayout>
  );
}
