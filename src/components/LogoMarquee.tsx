type LogoMarqueeProps = {
  logos: readonly string[];
};

/**
 * Infinite looping logo strip for mobile/tablet — logos only, no white card boxes.
 */
export function LogoMarquee({ logos }: LogoMarqueeProps) {
  const track = [...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden" aria-hidden>
      <div className="flex w-max animate-[logo-marquee_32s_linear_infinite] items-center gap-10 motion-reduce:animate-none">
        {track.map((logo, index) => (
          <img
            key={`${logo}-${index}`}
            className="block h-10 w-auto max-w-[120px] shrink-0 object-contain object-center"
            src={logo}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}
