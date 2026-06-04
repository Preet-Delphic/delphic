import './HeroSideScroll.css';

/** Rotated slot height ≈ horizontal text width at 100px Industrial Gothic */
const WORDS = [
  { label: 'TRUST', span: 220 },
  { label: 'INNOVATION', span: 480 },
  { label: 'CREATE', span: 260 },
] as const;

export function HeroSideScroll() {
  const loop = [...WORDS, ...WORDS];

  return (
    <div className="hero-side-scroll" aria-hidden>
      <div className="hero-side-scroll__viewport">
        <div className="hero-side-scroll__track">
          {loop.map(({ label, span }, index) => (
            <span
              key={`${label}-${index}`}
              className="hero-side-scroll__item"
              style={{ '--word-span': `${span}px` } as React.CSSProperties}
            >
              <span className="hero-side-scroll__word">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
