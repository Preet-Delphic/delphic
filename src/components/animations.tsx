/* eslint-disable react-refresh/only-export-components */
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { type ElementType, type ReactNode, useEffect, useRef, useState } from 'react';
import type { Variants } from 'framer-motion';

export const viewportOnce = {
  once: true,
  amount: 0.2,
} as const;

export const ease = [0.25, 0.1, 0.25, 1] as const;

// ============================================================
// CORE ANIMATION VARIANTS
// ============================================================

export const fadeInLeft: Variants = {
  hidden: { x: -60, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.65, ease } },
};

export const fadeInRight: Variants = {
  hidden: { x: 70, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.65, ease } },
};

export const bigHeadingFadeInRight: Variants = {
  hidden: { x: 60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease },
  },
};

export const desktopBigHeadingViewport = {
  once: true,
  amount: 0.15,
} as const;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1025px)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)');
    const onChange = (event: MediaQueryListEvent) =>
      setIsDesktop(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export function useCanHover() {
  const [canHover, setCanHover] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = (event: MediaQueryListEvent) => setCanHover(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return canHover;
}

export const fadeUp: Variants = {
  hidden: { y: 35, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease } },
};

export const fadeDown: Variants = {
  hidden: { y: -35, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease } },
};

export const scaleIn: Variants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.65, ease } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const progressBarGrow: Variants = {
  hidden: { width: '0%' },
  visible: { width: '100%', transition: { duration: 0.7, ease } },
};

// ============================================================
// ADDITIONAL VARIANTS FOR SPECIFIC SECTIONS
// ============================================================

export const headingLineDown: Variants = {
  hidden: { y: 70, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease } },
};

export const cardStagger: Variants = {
  hidden: { y: 30, scale: 0.97, opacity: 0 },
  visible: { y: 0, scale: 1, opacity: 1, transition: { duration: 0.6, ease } },
};

export const staggerContainerCards: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const revealOverlayDown: Variants = {
  hidden: { scaleY: 0, transformOrigin: 'bottom' },
  visible: { scaleY: 1, transition: { duration: 0.5, ease } },
};

export const revealOverlayUp: Variants = {
  hidden: { translateY: '100%' },
  visible: { translateY: '0%', transition: { duration: 0.55, ease } },
};

export const syncContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0,
      delayChildren: 0,
    },
  },
};

export const barSlideFromLeft: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease } },
};

export const barSlideFromRight: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease } },
};

export const imageHover: Variants = {
  hover: { scale: 1.05, transition: { duration: 0.4, ease } },
};

export const buttonHover: Variants = {
  hover: { scale: 1.05, transition: { duration: 0.3, ease } },
  tap: { scale: 0.98, transition: { duration: 0.2 } },
};

export const cardHover: Variants = {
  hover: { translateY: -8, transition: { duration: 0.3, ease } },
};

// ============================================================
// CUSTOM HOOKS
// ============================================================

/**
 * Hook to animate counter numbers
 */
export function useCounter(
  from: number,
  to: number,
  duration: number = 2,
  isActive: boolean = true
): number {
  const motionValue = useMotionValue(from);
  const displayValue = useTransform(motionValue, (latest) =>
    Math.floor(latest)
  );

  useEffect(() => {
    if (!isActive) return;

    const controls = animate(motionValue, to, {
      duration,
      ease,
    });

    return controls.stop;
  }, [motionValue, to, duration, isActive]);

  // Convert motion value to regular number for display
  const [value, setValue] = useRef(from);
  useEffect(() => {
    return displayValue.onChange((latest) => {
      setValue.current = latest;
    });
  }, [displayValue, setValue]);

  return value.current;
}

/**
 * Hook to handle counter animation with suffix/prefix
 */
export function useCounterDisplay(
  from: number,
  to: number | string,
  duration: number = 2,
  isActive: boolean = true
): string {
  const motionValue = useMotionValue(from);
  const [displayValue, setDisplayValue] = useRef(from.toString());

  useEffect(() => {
    if (!isActive) return;

    const controls = animate(motionValue, typeof to === 'string' ? parseInt(to) : to, {
      duration,
      ease,
    });

    return controls.stop;
  }, [motionValue, to, duration, isActive]);

  useEffect(() => {
    return motionValue.onChange((latest) => {
      const formatted = Math.floor(latest).toString();
      setDisplayValue.current = formatted;
    });
  }, [motionValue, setDisplayValue]);

  return displayValue.current;
}

export const revealOverlay: Variants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 0.5, ease },
  },
};

export const counterAnimation = {
  duration: 1,
  ease,
};

type AnimatedProps = {
  children: ReactNode;
  className?: string;
};

export function AnimatedSection({ children, className }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function FadeInLeft({ children, className }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeInLeft}
    >
      {children}
    </motion.div>
  );
}

export function FadeInRight({ children, className }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeInRight}
    >
      {children}
    </motion.div>
  );
}

type DesktopBigHeadingProps = AnimatedProps & {
  as?: 'div' | 'p' | 'span';
};

export function DesktopBigHeading({
  children,
  className,
  as = 'div',
}: DesktopBigHeadingProps) {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={desktopBigHeadingViewport}
      variants={bigHeadingFadeInRight}
    >
      {children}
    </MotionTag>
  );
}

export function FadeUp({ children, className }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function SectionProgressBar({ className }: { className?: string }) {
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={progressBarGrow}
      aria-hidden
    />
  );
}

export function RevealSection({ children, className }: AnimatedProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, viewportOnce);
  const numericValue = Number.parseFloat(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, '');
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const hasDecimal = value.includes('.');
    return `${hasDecimal ? latest.toFixed(1) : Math.round(latest)}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, numericValue, counterAnimation);
    return controls.stop;
  }, [count, isInView, numericValue]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
