import { useEffect } from 'react';
import {
  clearDocumentScrolling,
  clearScrollingOnMouseIntent,
  isKeyScroll,
  markWheelScrolling,
  markScrollEvent,
} from '../utils/scrollHoverState';

/**
 * Blocks hover effects during active wheel/keyboard scroll and Lenis momentum
 * so cards/images don't flicker while scrolling past them.
 */
export function ScrollHoverGuard() {
  useEffect(() => {
    const mq = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 641px)',
    );

    const onMqChange = (event: MediaQueryListEvent) => {
      if (!event.matches) clearDocumentScrolling();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isKeyScroll(event)) markWheelScrolling();
    };

    mq.addEventListener('change', onMqChange);
    window.addEventListener('wheel', markWheelScrolling, { passive: true });
    window.addEventListener('scroll', markScrollEvent, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousemove', clearScrollingOnMouseIntent, {
      passive: true,
    });

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('wheel', markWheelScrolling);
      window.removeEventListener('scroll', markScrollEvent);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousemove', clearScrollingOnMouseIntent);
      clearDocumentScrolling();
    };
  }, []);

  return null;
}
