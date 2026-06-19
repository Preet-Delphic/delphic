import { motion } from 'framer-motion';
import { assets } from '../assets';
import {
  DesktopBigHeading,
  fadeInLeft,
  fadeInRight,
  staggerContainerCards,
  viewportOnce,
} from './animations';
import { HorizontalScroll } from './HorizontalScroll';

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
  const insetX =
    inset === 96
      ? 'px-24 max-[640px]:px-4 max-[640px]:px-4'
      : 'px-12 max-[640px]:px-4 max-[640px]:px-4';

  return (
    <section className="relative mb-24 overflow-hidden bg-white max-[640px]:mb-10" data-node-id="1:2655">
      <div
        className="box-border min-h-[326px] bg-white pt-[58px] pb-[42px] max-[640px]:min-h-0 max-[640px]:pt-6 max-[640px]:pb-4"
        data-node-id="1:2658"
      >
        <motion.div
          className={`mx-auto box-border flex max-w-[1440px] items-start justify-between gap-12 ${insetX} max-[640px]:flex-col max-[640px]:gap-4`}
          data-node-id="1:2659"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <div data-node-id="1:2660">
            <motion.p className="section-label" data-node-id="1:2663" variants={fadeInLeft}>
              Delphic Culture
            </motion.p>
            <motion.h2
              className="display-heading home-section-heading m-0 mb-2 text-[clamp(48px,5.5vw,79px)] font-normal leading-[0.92] tracking-[-2px] text-[#101010] max-[640px]:text-[clamp(28px,7.5vw,48px)] max-[640px]:!tracking-[-0.5px] min-[641px]:mb-4"
              data-node-id="1:2664"
              variants={fadeInRight}
            >
              <span className="block leading-[inherit] tracking-[-1px]">We Connect, We Celebrate,</span>
              <span className="block leading-[inherit] tracking-[-1px]">
                We Create <span className="text-primary tracking-[-1px]">Moments</span>
              </span>
            </motion.h2>
            <motion.p
              className="body-text m-0 max-w-[702px] max-[640px]:mt-3 max-[640px]:max-w-none"
              data-node-id="1:2666"
              variants={fadeInLeft}
            >
              From team outings and festive celebrations to learning sessions and
              milestone achievements, every experience at Delphic strengthens our
              culture and brings our people closer together.
            </motion.p>
          </div>
          <motion.div
            className="flex shrink-0 flex-col items-end gap-[46px] max-[640px]:w-full max-[640px]:items-start max-[640px]:gap-4"
            data-node-id="1:2667"
            variants={fadeInRight}
          >
            <img
              className="block h-[52px] w-[130px] object-contain object-[right_center] max-[640px]:object-left"
              src={assets.activities.momentsLogo}
              alt="Delphic"
              width={130}
              height={52}
              loading="lazy"
              decoding="async"
              data-node-id="1:2668"
            />
            <DesktopBigHeading
              as="p"
              className="big-heading-outline m-0 text-[100px] leading-none tracking-[-4px] whitespace-nowrap max-[640px]:hidden"
              aria-hidden
              data-node-id="1:2669"
            >
              Activities
            </DesktopBigHeading>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative overflow-hidden pb-20 max-[640px]:pb-12">
        <div className="absolute inset-0 z-0" aria-hidden>
          <video
            className="block h-full w-full object-cover object-[center_top]"
            src="/assets/hero/hero-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
            data-node-id="1:2656"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,72,160,0.6)_37.981%,rgba(255,255,255,0.6)_100%)]"
            data-node-id="1:2657"
          />
        </div>

        <div
          className="relative z-[1] mx-auto box-border max-w-[1440px] px-12 pt-12 max-[1024px]:px-8 max-[640px]:px-4 max-[640px]:pt-8"
          data-node-id="1:2738"
        >
          <HorizontalScroll className="grid grid-cols-4 auto-rows-fr gap-3 max-[1199px]:grid-cols-2 max-[640px]:grid-cols-2 max-[640px]:auto-rows-auto max-[640px]:snap-none max-[640px]:gap-3 max-[640px]:pl-2 max-[640px]:pr-2">
            {ACTIVITY_ITEMS.map((item, index) => (
              <article
                key={item.title}
                className="isolate flex min-h-[330px] flex-col overflow-hidden bg-white max-[1199px]:min-h-[310px] max-[640px]:h-auto max-[640px]:min-h-0 max-[640px]:w-[min(72vw,268px)] max-[640px]:shrink-0 max-[640px]:overflow-visible"
              >
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-[2] box-border flex h-[194px] flex-[0_0_194px] cursor-pointer items-center justify-center overflow-hidden border-[6px] border-white no-underline transition-all duration-300 ease-in-out before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-black/40 before:opacity-0 before:transition-opacity before:duration-300 before:ease-in-out before:content-[''] hover:before:opacity-100 max-[1199px]:h-[180px] max-[1199px]:flex-[0_0_180px] max-[640px]:border-4"
                >
                  <img
                    className="block h-full w-full object-cover object-center transition-all duration-300 ease-in-out group-hover:opacity-70"
                    src={assets.activities.activityCards[index]}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <svg
                    className="pointer-events-none absolute z-[2] h-12 w-12 text-white opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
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
                <div className="relative z-[1] box-border min-h-0 flex-1 p-4 pt-3 max-[1199px]:p-4 max-[640px]:flex-none max-[640px]:p-2.5 max-[640px]:pb-3">
                  <h3 className="m-0 font-clash text-sm leading-5 font-bold tracking-[0.2px] text-[#101010] uppercase max-[640px]:mt-0 max-[640px]:text-sm max-[640px]:font-semibold max-[640px]:leading-normal max-[640px]:tracking-normal max-[640px]:whitespace-normal">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-2 font-clash text-sm leading-6 font-medium text-ink/55 max-[640px]:text-sm max-[640px]:leading-5 max-[640px]:font-normal max-[640px]:tracking-normal max-[640px]:text-ink/70">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}
