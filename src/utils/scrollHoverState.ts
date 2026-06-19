const WHEEL_END_MS = 250;

let wheelEndTimer: ReturnType<typeof setTimeout> | undefined;
let lastWheelTime = 0;
let lastScrollY = 0;

function isDesktopHoverCapable() {
  return window.matchMedia(
    '(hover: hover) and (pointer: fine) and (min-width: 641px)',
  ).matches;
}

function setScrollingBlocked(blocked: boolean) {
  document.documentElement.classList.toggle('is-scrolling', blocked);
}

/** Block hovers while the user is actively wheeling / key-scrolling. */
export function markWheelScrolling() {
  if (!isDesktopHoverCapable()) return;

  lastWheelTime = Date.now();
  setScrollingBlocked(true);

  if (wheelEndTimer) clearTimeout(wheelEndTimer);
  wheelEndTimer = setTimeout(() => {
    setScrollingBlocked(false);
  }, WHEEL_END_MS);
}

/** Block hovers during scroll momentum (Lenis smooth scroll). */
export function markScrollEvent() {
  if (!isDesktopHoverCapable()) return;

  const currentY = window.scrollY;
  if (Math.abs(currentY - lastScrollY) < 2) return;
  lastScrollY = currentY;

  setScrollingBlocked(true);

  if (wheelEndTimer) clearTimeout(wheelEndTimer);
  wheelEndTimer = setTimeout(() => {
    setScrollingBlocked(false);
  }, WHEEL_END_MS);
}

/** Re-enable hovers immediately when the user moves the mouse to interact. */
export function clearScrollingOnMouseIntent() {
  if (!isDesktopHoverCapable()) return;
  if (Date.now() - lastWheelTime < WHEEL_END_MS) return;

  if (wheelEndTimer) clearTimeout(wheelEndTimer);
  setScrollingBlocked(false);
}

export function clearDocumentScrolling() {
  if (wheelEndTimer) clearTimeout(wheelEndTimer);
  setScrollingBlocked(false);
  lastWheelTime = 0;
}

const KEY_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

export function isKeyScroll(event: KeyboardEvent) {
  return KEY_SCROLL_KEYS.has(event.key);
}
