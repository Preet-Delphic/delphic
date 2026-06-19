import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react';

type HorizontalScrollProps = ComponentProps<'div'> & {
  children: ReactNode;
};

/**
 * Touch-friendly horizontal strip for mobile/tablet.
 * data-lenis-prevent stops Lenis from hijacking swipe gestures.
 */
export function HorizontalScroll({ children, className = '', ...rest }: HorizontalScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const touchRef = useRef({ x: 0, y: 0, axis: null as 'x' | 'y' | null });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia('(max-width: 640px)');

    const onTouchStart = (e: TouchEvent) => {
      if (!mq.matches) return;
      touchRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        axis: null,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!mq.matches) return;
      const touch = touchRef.current;
      const dx = e.touches[0].clientX - touch.x;
      const dy = e.touches[0].clientY - touch.y;

      if (touch.axis === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        touch.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }

      if (touch.axis === 'x') {
        e.stopPropagation();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-lenis-prevent
      data-horizontal-scroll
      {...rest}
      className={[
        'max-[640px]:!flex max-[640px]:w-full max-[640px]:max-w-full max-[640px]:min-w-0',
        'max-[640px]:flex-nowrap max-[640px]:gap-3 max-[640px]:overflow-x-scroll max-[640px]:overflow-y-hidden',
        'max-[640px]:overscroll-x-contain max-[640px]:snap-x max-[640px]:snap-mandatory',
        'max-[640px]:touch-pan-x max-[640px]:pb-2',
        'max-[640px]:[-webkit-overflow-scrolling:touch]',
        'max-[640px]:[scrollbar-width:none] max-[640px]:[&::-webkit-scrollbar]:hidden',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
