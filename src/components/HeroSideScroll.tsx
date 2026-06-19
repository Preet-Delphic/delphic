/** Rotated slot height - compact values tighten word gaps on small desktop. */
const WORDS = [
  { label: 'TRUST', span: 120, spanCompact: 75 },
  { label: 'INNOVATION', span: 270, spanCompact: 175 },
  { label: 'CREATE', span: 165, spanCompact: 105 },
] as const;

export function HeroSideScroll() {
  const loop = [...WORDS, ...WORDS];

  return (
    <div
      className="absolute top-[88px] left-0 z-[8] h-[calc(100%-88px)] w-[clamp(80px,9vw,140px)] pointer-events-none max-[640px]:hidden"
      aria-hidden
    >
      <div className="absolute inset-0 overflow-hidden pt-6 min-[641px]:pt-8">
        <div className="flex flex-col items-center gap-0 pb-0 will-change-transform animate-hero-side-scroll motion-reduce:animate-none min-[641px]:origin-[center_top] min-[641px]:scale-[1.5]">
          {loop.map(({ label, span, spanCompact }, index) => (
            <span
              key={`${label}-${index}`}
              className="relative w-[clamp(72px,8vw,130px)] shrink-0 overflow-visible min-[641px]:h-[var(--span-compact)]"
              style={
                {
                  height: `${span}px`,
                  '--span-compact': `${spanCompact}px`,
                } as React.CSSProperties
              }
            >
              <span className="absolute top-1/2 left-1/2 origin-center -translate-x-1/2 -translate-y-1/2 -rotate-90 font-industrial text-[clamp(48px,5.5vh,100px)] leading-normal font-normal whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_#0048a0] [paint-order:stroke_fill] min-[641px]:text-[clamp(62px,7.5vh,120px)]">
                {label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
