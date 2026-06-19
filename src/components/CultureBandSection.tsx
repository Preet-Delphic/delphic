import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './animations';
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

function CulturePhotoStrip({
  activeIndex,
  setActiveIndex,
  className = '',
}: {
  activeIndex: number | null;
  setActiveIndex: (index: number | null) => void;
  className?: string;
}) {
  return (
    <HorizontalScroll
      className={`flex h-[501.328px] w-full gap-1 max-[640px]:h-auto max-[640px]:gap-2 ${className}`}
      data-node-id="1:2602"
      onMouseLeave={() => setActiveIndex(null)}
    >
      {CULTURE_PHOTOS.map((src, index) => {
        const flex =
          activeIndex === null ? DEFAULT_FLEX[index] : HOVER_FLEX[activeIndex][index];
        const isActive = activeIndex === index;

        return (
          <div
            key={src}
            className={`relative h-full min-w-[28px] shrink overflow-hidden [mix-blend-mode:luminosity] cursor-pointer transition-[flex-grow] duration-[0.55s] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none after:absolute after:inset-0 after:pointer-events-none after:transition-[background] after:duration-[0.55s] after:ease-in-out motion-reduce:after:transition-none after:content-[''] max-[640px]:!grow-0 max-[640px]:!basis-auto max-[640px]:h-[220px] max-[640px]:w-[min(68vw,250px)] max-[640px]:shrink-0 max-[640px]:snap-start ${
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
              decoding="async"
            />
          </div>
        );
      })}
    </HorizontalScroll>
  );
}

export function CultureBandSection({ inset = 48 }: CultureBandSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const insetX =
    inset === 96
      ? 'px-24 max-[640px]:px-4 max-[640px]:px-4'
      : 'px-12 max-[640px]:px-4 max-[640px]:px-4';

  return (
    <section className="overflow-hidden bg-white max-[640px]:pt-2" data-node-id="1:2594">
      {/* Mobile — photos first, then full blue block below (no overlap) */}
      <div className="max-[640px]:block min-[641px]:hidden">
        <motion.div
          className="relative z-[1] box-border overflow-hidden bg-white pb-3 max-[640px]:px-4"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <CulturePhotoStrip
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            className="max-[640px]:pl-2 max-[640px]:pr-2"
          />
        </motion.div>
        <motion.div
          className="relative z-[0] overflow-hidden bg-primary px-4 pt-5 pb-0"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <p className="section-label mt-0 mb-2 text-white" data-node-id="1:2599">
            Delphic Culture
          </p>
          <h2
            className="display-heading home-section-heading m-0 text-[87px] font-normal leading-[78px] tracking-[-2px] uppercase max-[640px]:text-[clamp(36px,8vw,72px)] max-[640px]:!leading-[0.92] max-[640px]:!tracking-[-0.5px]"
            data-node-id="1:2600"
          >
            <span className="block pb-2 leading-[inherit] text-white">Work Hard, Have Fun, Grow</span>
            <span className="relative isolate block px-0 py-3 leading-[inherit] text-[#101010]">
              <span
                className="absolute inset-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-white"
                aria-hidden
              />
              Together
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Desktop — heading then photos */}
      <div className="hidden min-[641px]:block">
        <div className="relative w-full overflow-hidden" data-node-id="1:2596">
          <div
            className="absolute top-1 right-0 left-0 z-0 h-[170px] bg-primary"
            aria-hidden
            data-node-id="1:2595"
          />
          <div className={`relative z-[1] box-border pt-11 ${insetX}`}>
            <p className="section-label mt-0 mb-6 text-white" data-node-id="1:2599">
              Delphic Culture
            </p>
            <h2
              className="m-0 font-industrial text-[87px] leading-[78px] font-normal text-white uppercase"
              data-node-id="1:2600"
            >
              <span className="block leading-[inherit]">Work Hard, Have Fun, Grow</span>
              <span className="block leading-[inherit] text-[#101010]">Together</span>
            </h2>
            <div className="h-[23px]" aria-hidden data-node-id="1:2601" />
          </div>
        </div>
        <div className={`box-border overflow-hidden pt-6 pb-[72px] ${insetX}`}>
          <CulturePhotoStrip activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
        </div>
      </div>
    </section>
  );
}
