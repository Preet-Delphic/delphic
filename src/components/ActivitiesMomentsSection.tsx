import { assets } from '../assets';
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
      ? 'px-24 max-[900px]:px-12 max-[640px]:px-6'
      : 'px-12 max-[640px]:px-6';

  return (
    <section className="relative mb-24 bg-white" data-node-id="1:2655">
      <div
        className="box-border min-h-[326px] bg-white pt-[58px] pb-[42px] max-[640px]:min-h-0 max-[640px]:pt-10 max-[640px]:pb-8"
        data-node-id="1:2658"
      >
        <div
          className={`mx-auto box-border flex max-w-[1440px] items-start justify-between gap-12 ${insetX} max-[900px]:flex-col`}
          data-node-id="1:2659"
        >
          <div data-node-id="1:2660">
            <p
              className="mb-6 font-industrial text-base leading-4 font-normal tracking-[1.4px] text-primary uppercase"
              data-node-id="1:2663"
            >
              Delphic Culture
            </p>
            <h2
              className="mb-4 font-industrial text-[79px] leading-[73px] font-medium tracking-[-2px] text-[#101010] uppercase max-[1100px]:text-[clamp(40px,7vw,79px)] max-[1100px]:leading-[0.93]"
              data-node-id="1:2664"
            >
              <span className="block whitespace-nowrap max-[1100px]:whitespace-normal">
                We Connect, We Celebrate,
              </span>
              <span className="block whitespace-nowrap max-[1100px]:whitespace-normal">
                We Create <span className="text-primary">Moments</span>
              </span>
            </h2>
            <p className="m-0 max-w-[702px] font-clash text-base leading-[22.75px] font-medium text-ink/80" data-node-id="1:2666">
              From team outings and festive celebrations to learning sessions and
              milestone achievements, every experience at Delphic strengthens our
              culture and brings our people closer together.
            </p>
          </div>
          <div
            className="flex shrink-0 flex-col items-end gap-[46px] max-[900px]:w-full max-[900px]:items-start"
            data-node-id="1:2667"
          >
            <img
              className="block h-[52px] w-[130px] object-contain object-[right_center]"
              src={assets.activities.momentsLogo}
              alt="Delphic"
              width={130}
              height={52}
              data-node-id="1:2668"
            />
            <p
              className="m-0 pointer-events-none font-industrial text-[160px] leading-[157px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.5px_rgba(0,72,160,0.4)] [paint-order:stroke_fill] max-[1100px]:text-[clamp(64px,12vw,160px)] max-[1100px]:leading-[0.98] max-[480px]:text-[clamp(36px,15vw,64px)]"
              aria-hidden
              data-node-id="1:2669"
            >
              Activities
            </p>
          </div>
        </div>
      </div>

      <div className="relative max-[1024px]:overflow-visible pb-20">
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

        <div className={`relative z-[1] mx-auto box-border max-w-[1440px] pt-12 ${insetX}`} data-node-id="1:2738">
          <HorizontalScroll className="grid grid-cols-4 auto-rows-[285px] gap-2 max-[1100px]:grid-cols-2 max-[1024px]:auto-rows-auto">
            {ACTIVITY_ITEMS.map((item, index) => (
              <article key={item.title} className="isolate flex h-[285px] flex-col overflow-hidden bg-white max-[1024px]:w-[min(78vw,280px)] max-[1024px]:shrink-0 max-[1024px]:snap-start">
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-[2] box-border flex h-[194px] flex-[0_0_194px] cursor-pointer items-center justify-center overflow-hidden border-[6px] border-white no-underline transition-all duration-300 ease-in-out before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-black/40 before:opacity-0 before:transition-opacity before:duration-300 before:ease-in-out before:content-[''] hover:before:opacity-100"
                >
                  <img
                    className="block h-full w-full object-cover object-center transition-all duration-300 ease-in-out group-hover:opacity-70"
                    src={assets.activities.activityCards[index]}
                    alt={item.title}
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
                <div className="relative z-[1] box-border min-h-0 flex-1 p-3">
                  <h3 className="m-0 overflow-hidden font-clash text-xs leading-7 font-bold tracking-[0.45px] text-ellipsis whitespace-nowrap text-[#101010] uppercase max-[640px]:whitespace-normal">
                    {item.title}
                  </h3>
                  <p className="m-0 font-clash text-xs leading-[19.5px] font-medium text-ink/50">{item.desc}</p>
                </div>
              </article>
            ))}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}
