type PeopleWhiteMarkProps = {
  className?: string;
  sizeClassName?: string;
  quadClassName?: string;
};

/** Figma 1:628–1:632 — white quarter-circle mark (top-right on blue) */
export function PeopleWhiteMark({
  className = '',
  sizeClassName = 'grid h-[160px] w-[160px] shrink-0 grid-cols-2 grid-rows-2 gap-[6.67px] max-[900px]:h-[121px] max-[900px]:w-[121px] max-[900px]:gap-[5px]',
  quadClassName = 'bg-white rounded-bl-full',
}: PeopleWhiteMarkProps) {
  return (
    <div className={`${sizeClassName} ${className}`} aria-hidden data-node-id="1:628">
      <div className={quadClassName} data-node-id="1:629" />
      <div className={quadClassName} data-node-id="1:631" />
      <div className={quadClassName} data-node-id="1:630" />
      <div className={quadClassName} data-node-id="1:632" />
    </div>
  );
}
