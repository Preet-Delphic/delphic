type MissionDelphicMarkProps = {
  className?: string;
  sizeClassName?: string;
};

/** Figma node 1:590 — exported mark asset */
export function MissionDelphicMark({
  className = '',
  sizeClassName = 'h-[158px] w-[158px]',
}: MissionDelphicMarkProps) {
  return (
    <img
      className={`block shrink-0 ${sizeClassName} ${className}`}
      src="/assets/mission/delphic-mark.png"
      alt=""
      width={178}
      height={178}
      aria-hidden
      loading="lazy"
      decoding="async"
      data-node-id="1:590"
    />
  );
}
