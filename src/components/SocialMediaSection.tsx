import { assets } from '../assets';
import { HorizontalScroll } from './HorizontalScroll';

const SOCIAL_LINKS = [
  { href: 'https://twitter.com/delphicglobal', icon: assets.activities.socialTwitter, label: 'X' },
  { href: 'https://linkedin.com/company/delphicglobal', icon: assets.activities.socialLinkedin, label: 'LinkedIn' },
  { href: 'https://facebook.com/delphicglobal', icon: assets.activities.socialFacebook, label: 'Facebook' },
] as const;

function ReelPlayIcon() {
  return (
    <svg
      className="block h-6 w-6 shrink-0"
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
  const insetX =
    inset === 96
      ? 'px-24 max-[900px]:px-12 max-[640px]:px-6'
      : 'px-12 max-[640px]:px-6';

  return (
    <section className="relative box-border overflow-visible bg-white py-32 max-[640px]:py-14" data-node-id="1:2613">
      <div
        className={`relative mx-auto box-border flex max-w-[1440px] items-start gap-[41px] overflow-visible ${insetX} max-[1100px]:flex-col max-[1100px]:gap-12`}
        data-node-id="1:2615"
      >
        <p
          className="pointer-events-none absolute top-[77px] left-[69.3%] z-[2] m-0 font-industrial text-[100px] leading-none tracking-[-4px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.5px_rgba(0,72,160,0.4)] [paint-order:stroke_fill] max-[1100px]:text-[clamp(48px,10vw,100px)] max-[640px]:top-12 max-[640px]:right-0 max-[640px]:left-auto max-[640px]:text-[48px] max-[640px]:[-webkit-text-stroke-width:1px]"
          aria-hidden
          data-node-id="1:2614"
        >
          Social Media
        </p>
        <div
          className="relative z-[1] flex-[0_0_423px] py-11 max-[1100px]:max-w-[423px] max-[1100px]:flex-none max-[1100px]:w-full max-[640px]:py-6"
          data-node-id="1:2616"
        >
          <p
            className="mb-6 font-industrial text-base leading-4 font-normal tracking-[1.4px] text-primary uppercase"
            data-node-id="1:2620"
          >
            Social Media
          </p>
          <h2
            className="mb-1 font-industrial text-[87px] leading-[78px] text-[#101010] uppercase max-[1100px]:text-[clamp(40px,8vw,87px)] max-[1100px]:leading-[0.9]"
            data-node-id="1:2621"
          >
            <span className="block">Follow us</span>
            <span className="block">
              on <span className="text-primary">Instagram</span>
            </span>
          </h2>
          <p className="m-0 max-w-[423px] font-clash text-base leading-normal font-medium text-ink/80" data-node-id="1:2623">
            Behind-the-scenes moments, team highlights, celebrations, and a peek
            into life at Delphic.
          </p>
          <div className="mt-4 flex flex-col gap-6" data-node-id="1:2624">
            <a
              href="https://instagram.com/delphicglobal"
              className="inline-flex items-center gap-2 pt-4 font-clash text-[39px] leading-normal text-primary no-underline lowercase max-[640px]:text-[clamp(28px,7vw,39px)]"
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
            <div className="flex items-center gap-2 pt-4" data-node-id="1:2629">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex leading-none"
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

        <HorizontalScroll
          className="relative z-[3] flex h-[501.328px] min-w-0 flex-1 gap-1 max-[1100px]:h-[420px] max-[1100px]:w-full max-[1024px]:h-auto max-[1024px]:gap-2"
          data-node-id="1:2636"
        >
          {assets.activities.reels.map((src, index) => (
            <button
              key={src}
              type="button"
              className="relative h-full min-w-0 flex-[1_1_0] cursor-pointer overflow-hidden border border-primary bg-[#101010] p-0 max-[1024px]:h-[280px] max-[1024px]:w-[min(70vw,240px)] max-[1024px]:shrink-0 max-[1024px]:snap-start max-[1024px]:flex-none"
              aria-label={`Play Instagram reel ${index + 1}`}
            >
              <span className="absolute inset-0 z-0">
                <img className="block h-full w-full max-w-none object-cover object-center" src={src} alt="" />
              </span>
              <span
                className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center before:absolute before:inset-0 before:bg-ink/12 before:content-['']"
                aria-hidden
              >
                <span className="relative z-[1] box-border flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
                  <ReelPlayIcon />
                </span>
              </span>
            </button>
          ))}
        </HorizontalScroll>
      </div>

      <div
        className="absolute top-0 left-0 z-0 h-14 w-[64.44%] bg-primary max-[640px]:w-1/2"
        aria-hidden
        data-node-id="1:2654"
      />
      <div
        className="absolute bottom-0 left-[35.56%] z-0 h-14 w-[64.44%] bg-primary max-[640px]:left-1/2 max-[640px]:w-1/2"
        aria-hidden
        data-node-id="1:2653"
      />
    </section>
  );
}
