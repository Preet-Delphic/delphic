/** Rotated slot height tuned to keep the vertical marquee compact. */
const WORDS = [
  { label: 'TRUST', span: 180 },
  { label: 'INNOVATION', span: 410 },
  { label: 'CREATE', span: 260 },
] as const;

export function HeroSideScroll() {
  const loop = [...WORDS, ...WORDS];

  return (
    <div
      className="absolute top-0 left-0 z-[8] h-[777px] w-[140px] pointer-events-none max-[1100px]:hidden"
      aria-hidden
    >
      <div className="absolute top-0 left-0 h-[777px] w-[140px] overflow-hidden">
        <div className="flex flex-col items-center gap-0 pb-0 will-change-transform animate-hero-side-scroll motion-reduce:animate-none">
          {loop.map(({ label, span }, index) => (
            <span
              key={`${label}-${index}`}
              className="relative w-[120px] shrink-0 overflow-visible"
              style={{ height: `${span}px` }}
            >
              <span className="absolute top-1/2 left-1/2 origin-center -translate-x-1/2 -translate-y-1/2 -rotate-90 font-industrial text-[100px] leading-normal font-normal whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_#0048a0] [paint-order:stroke_fill]">
                {label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
