import { useState } from 'react';
import { HorizontalScroll } from './HorizontalScroll';

const CULTURE_PHOTOS = [
  '/assets/activities/culture-1.png',
  '/assets/activities/culture-2.png',
  '/assets/activities/culture-3.png',
  '/assets/activities/culture-4.png',
  '/assets/activities/culture-5.png',
  '/assets/activities/culture-6.png',
] as const;

/** Default Figma proportions — 670 / 333 / 165 / 165 / 80 / 80 */
const DEFAULT_FLEX = [670, 333, 165, 165, 80, 80] as const;

/** Per-tile flex weights when that tile is hovered (others shrink unevenly) */
const HOVER_FLEX: readonly (readonly number[])[] = [
  [820, 148, 92, 68, 44, 31],
  [102, 820, 126, 74, 51, 38],
  [78, 112, 820, 88, 46, 33],
  [86, 94, 104, 820, 42, 29],
  [64, 88, 72, 96, 820, 35],
  [58, 76, 68, 82, 48, 820],
];

type CultureBandSectionProps = {
  /** Horizontal inset — 48px on Activities, 96px on Team join alignment */
  inset?: 48 | 96;
};

export function CultureBandSection({ inset = 48 }: CultureBandSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const insetX =
    inset === 96
      ? 'px-24 max-[900px]:px-12 max-[640px]:px-6'
      : 'px-12 max-[640px]:px-6';

  return (
    <section className="bg-white" data-node-id="1:2594">
      <div
        className="relative mx-[calc(50%-50vw)] box-border w-screen max-w-[100vw]"
        data-node-id="1:2596"
      >
        <div
          className="absolute top-1 right-0 left-0 z-0 h-[170px] bg-primary"
          aria-hidden
          data-node-id="1:2595"
        />
        <div className={`relative z-[1] box-border pt-11 ${insetX}`}>
          <p
            className="section-label mt-0 mb-6 font-industrial text-base leading-4 font-normal text-white"
            data-node-id="1:2599"
          >
            Delphic Culture
          </p>
          <h2
            className="m-0 font-industrial text-[87px] leading-[78px] font-normal text-white uppercase max-[900px]:text-[clamp(40px,8vw,87px)] max-[900px]:leading-[0.9]"
            data-node-id="1:2600"
          >
            Work Hard, Have Fun, Grow{' '}
            <span className="text-[#101010]">Together</span>
          </h2>
          <div className="h-[23px]" aria-hidden data-node-id="1:2601" />
        </div>
      </div>

      <div className={`box-border pt-6 pb-[72px] ${insetX}`}>
        <HorizontalScroll className="flex h-[501.328px] w-full gap-1 max-[900px]:h-auto max-[1024px]:gap-2" data-node-id="1:2602" onMouseLeave={() => setActiveIndex(null)}>
          {CULTURE_PHOTOS.map((src, index) => {
            const flex =
              activeIndex === null
                ? DEFAULT_FLEX[index]
                : HOVER_FLEX[activeIndex][index];
            const isActive = activeIndex === index;

            return (
              <div
                key={src}
                className={`relative h-full min-w-[28px] shrink overflow-hidden [mix-blend-mode:luminosity] cursor-pointer transition-[flex-grow] duration-[0.55s] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none after:absolute after:inset-0 after:pointer-events-none after:transition-[background] after:duration-[0.55s] after:ease-in-out motion-reduce:after:transition-none after:content-[''] max-[900px]:min-h-[200px] max-[1024px]:!grow-0 max-[1024px]:!basis-auto max-[1024px]:h-[240px] max-[1024px]:w-[min(65vw,220px)] max-[1024px]:shrink-0 max-[1024px]:snap-start ${
                  isActive ? 'z-[1] after:bg-black/8' : 'after:bg-black/20'
                }`}
                style={{ flexGrow: flex, flexBasis: 0 }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <img
                  className="block h-full w-full object-cover"
                  src={src}
                  alt=""
                  loading={index < 3 ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}
        </HorizontalScroll>
      </div>
    </section>
  );
}
