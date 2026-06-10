import { useState } from 'react';
import './CultureBandSection.css';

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

  return (
    <section
      className={`culture-band culture-band--inset-${inset}`}
      data-node-id="1:2594"
    >
      <div className="culture-band__header" data-node-id="1:2596">
        <div className="culture-band__blue" aria-hidden data-node-id="1:2595" />
        <div className=" experts__intro culture-band__header-inner ">
          <p className="section-label culture-band__label " data-node-id="1:2599">
            Delphic Culture
          </p>
          <h2 className="culture-band__title" data-node-id="1:2600">
            Work Hard, Have Fun, Grow{' '}
            <span className="culture-band__accent">Together</span>
          </h2>
          <div className="culture-band__spacer" aria-hidden data-node-id="1:2601" />
        </div>
      </div>

      <div className="culture-band__content">
        <div
          className="culture-band__mosaic"
          data-node-id="1:2602"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {CULTURE_PHOTOS.map((src, index) => {
            const flex =
              activeIndex === null
                ? DEFAULT_FLEX[index]
                : HOVER_FLEX[activeIndex][index];

            return (
              <div
                key={src}
                className={`culture-band__tile${
                  activeIndex === index ? ' culture-band__tile--active' : ''
                }`}
                style={{ flexGrow: flex, flexBasis: 0 }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <img
                  src={src}
                  alt=""
                  loading={index < 3 ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
