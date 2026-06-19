import { useCallback, useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { assets } from '../assets';

type TestimonialPerson = {
  src: string;
  name: string;
  role: string;
  company: string;
};

const SWIPE_OFFSET = 48;
/** Center-to-center distance — tuned so ~52px of each side card peeks past the active card */
const SLIDE_OFFSET_PX = 128;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function buildPeople(): TestimonialPerson[] {
  const { featured, mosaicLeft, mosaicLeftExtra, mosaicRightExtra, mosaicRight } =
    assets.testimonials;

  const photos = [
    featured,
    ...mosaicLeft,
    mosaicLeftExtra,
    mosaicRightExtra,
    ...mosaicRight,
  ];

  return photos.map((src, index) => ({
    src,
    name: index === 0 ? 'Arjun Mehta' : 'Leadership Team',
    role: index === 0 ? 'CTO' : 'Executive',
    company: index === 0 ? 'Finvest Solutions' : 'Delphic Global',
  }));
}

const people = buildPeople();

function TestimonialCard({
  person,
  isActive,
  compact = false,
}: {
  person: TestimonialPerson;
  isActive: boolean;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <article className="box-border w-full overflow-hidden rounded-2xl border border-primary/35 bg-white p-1.5 shadow-[0_6px_24px_-8px_rgba(0,0,150,0.15)]">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#f3f4f6]">
          <img className="h-full w-full object-cover" src={person.src} alt={person.name} loading="lazy" decoding="async" />
        </div>
      </article>
    );
  }

  return (
    <article
      className={`box-border w-full rounded-2xl border bg-white p-2.5 text-center shadow-[0_8px_32px_-8px_rgba(0,0,150,0.2)] transition-shadow duration-300 ${
        isActive ? 'border-primary' : 'border-primary/40'
      }`}
    >
      <div className="mb-3 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f3f4f6]">
        <img className="h-full w-full object-cover" src={person.src} alt={person.name} loading="lazy" decoding="async" />
      </div>
      <h3 className="m-0 mb-0.5 font-nav text-base leading-6 font-bold text-[#0a0a0a]">
        {person.name}
      </h3>
      <p className="m-0 mb-1 font-nav text-xs leading-4 font-bold tracking-[0.6px] text-[#6a7282] uppercase">
        {person.role}
      </p>
      <p className="m-0 font-nav text-xs leading-4 font-medium text-primary">{person.company}</p>
    </article>
  );
}

export function TestimonialsMobileCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = people.length;

  const goNext = useCallback(() => {
    setActiveIndex((i) => mod(i + 1, count));
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => mod(i - 1, count));
  }, [count]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_OFFSET) goNext();
    else if (info.offset.x > SWIPE_OFFSET) goPrev();
  };

  const slides =
    count <= 1
      ? [{ index: 0, offset: 0 }]
      : [
          { index: mod(activeIndex - 1, count), offset: -1 },
          { index: activeIndex, offset: 0 },
          { index: mod(activeIndex + 1, count), offset: 1 },
        ];

  return (
    <div className="relative -mx-4 w-[calc(100%+2rem)] overflow-visible" data-lenis-prevent>
      <div className="relative mx-auto h-[min(380px,58vh)] w-full overflow-visible">
        {slides.map(({ index, offset }) => {
          const person = people[index];
          const isActive = offset === 0;
          const isSide = !isActive;

          return (
            <motion.div
              key={`${person.src}-${index}-${offset}`}
              className={`absolute top-1/2 left-1/2 -translate-y-1/2 touch-pan-y ${
                isActive
                  ? 'w-[min(200px,54vw)]'
                  : 'w-[min(168px,44vw)]'
              }`}
              drag={isActive ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={onDragEnd}
              animate={{
                x: `calc(-50% + ${offset * SLIDE_OFFSET_PX}px)`,
                scale: isActive ? 1 : 0.92,
                opacity: isActive ? 1 : 0.88,
                zIndex: isActive ? 20 : 10,
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{ pointerEvents: isActive ? 'auto' : 'none' }}
            >
              <TestimonialCard person={person} isActive={isActive} compact={isSide} />
            </motion.div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-6 px-4">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-primary/30 bg-white text-primary transition-colors hover:bg-primary hover:text-white"
            aria-label="Previous testimonial"
            onClick={goPrev}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path
                d="M11 4L6 9L11 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-primary/30 bg-white text-primary transition-colors hover:bg-primary hover:text-white"
            aria-label="Next testimonial"
            onClick={goNext}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path
                d="M7 4L12 9L7 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
