import { motion } from 'framer-motion';
import { assets } from '../assets';
import { barSlideFromLeft, barSlideFromRight, DesktopBigHeading, viewportOnce } from './animations';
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
      ? 'px-24 max-[640px]:px-4 max-[640px]:px-4'
      : 'px-12 max-[640px]:px-4 max-[640px]:px-4';

  return (
    <section
      className="relative box-border overflow-hidden bg-white py-8 max-[640px]:py-6 min-[641px]:py-32"
      data-node-id="1:2613"
    >
      <DesktopBigHeading
        as="p"
        className={`big-heading-outline pointer-events-none absolute top-0 z-[10] m-0 text-[100px] leading-none tracking-[-4px] whitespace-nowrap max-[640px]:hidden ${inset === 96 ? 'right-24' : 'right-12'}`}
        aria-hidden
        data-node-id="1:2614"
      >
        Social Media
      </DesktopBigHeading>

      <div className={`relative mx-auto max-w-[1440px] ${insetX}`}>
        <motion.div
          className="mb-4 hidden h-14 w-[calc(50%+1rem)] origin-left bg-primary max-[640px]:-ml-4 max-[640px]:block"
          aria-hidden
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={barSlideFromLeft}
        />

        <div
          className="relative z-[1] max-[640px]:flex max-[640px]:flex-col max-[640px]:gap-6 min-[641px]:grid min-[641px]:grid-cols-[423px_minmax(0,1fr)] min-[641px]:items-start min-[641px]:gap-[41px]"
          data-node-id="1:2615"
        >
          <div
            className="py-4 max-[640px]:w-full min-[641px]:py-11"
            data-node-id="1:2616"
          >
            <p className="section-label" data-node-id="1:2620">
              Social Media
            </p>
            <h2
              className="display-heading home-section-heading m-0 mb-1 text-[87px] font-normal leading-[78px] tracking-[-2px] text-[#101010] max-[640px]:text-[clamp(36px,8vw,72px)] min-[641px]:leading-[78px]"
              data-node-id="1:2621"
            >
              <span className="block leading-[inherit]">Follow us</span>
              <span className="block leading-[inherit]">
                on <span className="text-primary">Instagram</span>
              </span>
            </h2>
            <p
              className="body-text m-0 max-w-[423px] max-[640px]:mt-3 max-[640px]:max-w-none"
              data-node-id="1:2623"
            >
              Behind-the-scenes moments, team highlights, celebrations, and a peek
              into life at Delphic.
            </p>
            <div className="mt-4 flex flex-col gap-6 max-[640px]:gap-4" data-node-id="1:2624">
              <a
                href="https://instagram.com/delphicglobal"
                className="inline-flex items-center gap-2 pt-2 font-clash text-[39px] leading-normal text-primary no-underline lowercase max-[640px]:pt-0 max-[640px]:text-[clamp(24px,6vw,32px)]"
                target="_blank"
                rel="noopener noreferrer"
                data-node-id="1:2625"
              >
                @Delphicglobal
                <img src={assets.activities.socialArrow} alt="" width={26} height={26} loading="lazy" decoding="async" />
              </a>
              <div className="flex items-center gap-2 max-[640px]:pt-0" data-node-id="1:2629">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex leading-none"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                  >
                    <img src={link.icon} alt="" width={36} height={36} loading="lazy" decoding="async" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-w-0 w-full max-[640px]:-mx-4 max-[640px]:px-4">
            <HorizontalScroll
              className="relative flex h-[501.328px] w-full min-w-0 gap-1 max-[640px]:h-auto max-[640px]:gap-2 max-[640px]:pl-2 max-[640px]:pr-2 max-[640px]:snap-none"
              data-node-id="1:2636"
            >
              {assets.activities.reels.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className="relative h-full min-w-0 flex-1 basis-0 cursor-pointer overflow-hidden border border-primary bg-[#101010] p-0 max-[640px]:h-[280px] max-[640px]:w-[min(68vw,250px)] max-[640px]:shrink-0 max-[640px]:snap-start max-[640px]:flex-none"
                  aria-label={`Play Instagram reel ${index + 1}`}
                >
                  <span className="absolute inset-0 z-0">
                    <img
                      className="social-media__reel-img block h-full w-full max-w-none object-cover object-center"
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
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
              <span
                className="hidden max-[640px]:block max-[640px]:h-px max-[640px]:w-2 max-[640px]:shrink-0"
                aria-hidden
              />
            </HorizontalScroll>
          </div>
        </div>

        <motion.div
          className="mt-4 hidden h-14 w-[calc(50%+1rem)] origin-right bg-primary max-[640px]:ml-auto max-[640px]:block max-[640px]:-mr-4"
          aria-hidden
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={barSlideFromRight}
        />
      </div>

      <motion.div
        className="absolute top-0 left-0 z-0 hidden h-14 w-[64.44%] origin-left bg-primary min-[641px]:block"
        aria-hidden
        data-node-id="1:2654"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={barSlideFromLeft}
      />
      <motion.div
        className="absolute bottom-0 left-[35.56%] z-0 hidden h-14 w-[64.44%] origin-right bg-primary min-[641px]:block"
        aria-hidden
        data-node-id="1:2653"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={barSlideFromRight}
      />
    </section>
  );
}
