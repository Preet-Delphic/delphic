import { motion } from 'framer-motion';
import { PageLayout } from '../layouts/PageLayout';
import { ActivitiesMomentsSection } from '../components/ActivitiesMomentsSection';
import { CultureBandSection } from '../components/CultureBandSection';
import { SocialMediaSection } from '../components/SocialMediaSection';
import { fadeInLeft, fadeInRight, viewportOnce } from '../components/animations';

const HERO_IMAGES = [
  '/assets/activities/culture-1.png',
  '/assets/activities/activity-1.png',
  '/assets/activities/activity-3.png',
] as const;

export function ActivitiesPage() {
  return (
    <PageLayout>
      <div className="page" data-node-id="1:2571">
        {/* Hero */}
        <section className="relative z-[2] box-border w-full overflow-hidden bg-white pb-8 max-[640px]:pb-6" data-node-id="1:2572">
          <div className="relative box-border w-full overflow-hidden isolate p-12 max-[640px]:p-4 max-[640px]:p-3" data-node-id="1:2573">
            <div className="absolute inset-0 z-0 overflow-hidden bg-primary pointer-events-none" aria-hidden>
              <video
                className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
                src="/assets/hero/hero-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div
              className="relative z-[1] box-border bg-white pt-7 px-9 pb-6 max-[640px]:px-5 max-[640px]:pt-5 max-[640px]:pb-4 max-[640px]:px-4"
              data-node-id="1:2575"
            >
              <div
                className="flex items-start justify-between gap-[84px] max-w-[1272px] w-full min-h-[320px] max-[640px]:flex-col max-[640px]:gap-6 max-[640px]:min-h-0"
                data-node-id="1:2576"
              >
                <motion.div
                  className="flex-1 max-w-[534px] flex flex-col gap-3 max-[640px]:max-w-none"
                  data-node-id="1:2577"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInLeft}
                >
                  <h1
                    className="display-heading home-section-heading m-0 text-[clamp(52px,6vw,87px)] font-normal leading-[0.92] tracking-[-2px] max-[640px]:text-[clamp(36px,8vw,72px)]"
                    data-node-id="1:2578"
                  >
                    <span className="block leading-[inherit] text-primary">Company Fun &amp;</span>
                    <span className="block leading-[inherit] text-black">ACTIVITIES.</span>
                  </h1>
                  <p
                    className="body-text m-0 max-w-[534px] text-black max-[640px]:mt-3 max-[640px]:max-w-none min-[641px]:mt-7 min-[641px]:text-lg min-[641px]:leading-[24.38px]"
                    data-node-id="1:2580"
                  >
                    At Delphic, we believe great work happens in a great environment.
                    Here&apos;s a glimpse of how we celebrate, connect, and grow
                    together as a team.
                  </p>
                </motion.div>
                <motion.div
                  className="flex-[0_0_430px] flex flex-col items-end justify-between gap-8 self-stretch min-h-[320px] max-[640px]:flex-none max-[640px]:w-full max-[640px]:min-h-0 max-[640px]:items-center max-[640px]:gap-4"
                  data-node-id="1:2581"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInRight}
                >
                  <div
                    className="relative z-[1] flex-none w-[330px] h-[140px] grid grid-cols-2 grid-rows-2 gap-[5px] overflow-hidden bg-white max-[640px]:w-[min(100%,300px)] max-[640px]:h-[180px]"
                    data-node-id="1:2587"
                  >
                    {HERO_IMAGES.map((src, index) => (
                      <div
                        key={src}
                        className={`relative overflow-hidden bg-[#d9d9d9] ${
                          index === 0 ? 'row-span-2 rounded-tl-3xl rounded-bl-3xl' : 'rounded-tr-3xl rounded-br-3xl'
                        }`}
                      >
                        <img className="block h-full w-full object-cover" src={src} alt="" loading="lazy" decoding="async" />
                      </div>
                    ))}
                  </div>
                  <div
                    className="flex items-center justify-end gap-1.5 w-full max-[640px]:justify-center max-[640px]:translate-y-0 min-[641px]:mt-0 min-[641px]:-translate-y-8"
                    data-node-id="1:2591"
                  >
                    <img
                      className="w-[250px] h-auto max-[640px]:w-[min(60vw,200px)] max-[360px]:w-[160px]"
                      src="/assets/global-wordmark.png"
                      alt=""
                      width={248}
                      height={126}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="font-clash text-[28px] font-medium leading-normal text-[#808080] capitalize tracking-[0.5px] mt-[25px] max-[640px]:mt-2 max-[640px]:text-2xl max-[360px]:text-xl">
                      Global
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <CultureBandSection />
        <SocialMediaSection />
        <ActivitiesMomentsSection />
      </div>
    </PageLayout>
  );
}
