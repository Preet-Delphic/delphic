import { useEffect, useRef } from 'react';
import lottie, { type AnimationItem } from 'lottie-web';

const ROBOT_ANIMATION_URL = '/assets/chatbot/robot_chatbot_icon.json';

type RobotLauncherProps = {
  isOpen: boolean;
};

export function RobotLauncher({ isOpen }: RobotLauncherProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    fetch(ROBOT_ANIMATION_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load animation: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled || !containerRef.current) return;
        animRef.current = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: data,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      animRef.current?.destroy();
      animRef.current = null;
    };
  }, []);

  useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    if (isOpen) anim.pause();
    else anim.play();
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`h-[180px] w-[180px] max-[480px]:h-[150px] max-[480px]:w-[150px] bg-transparent border-0 rounded-none shadow-none overflow-visible pointer-events-none [&_svg]:!h-full [&_svg]:!w-full [&_svg]:origin-[center_bottom] [&_svg]:scale-[1.35] [&_svg]:[filter:drop-shadow(0_12px_28px_rgba(0,72,160,0.22))_drop-shadow(0_4px_10px_rgba(16,16,16,0.1))] max-[480px]:[&_svg]:scale-[1.3]${
        isOpen ? ' [&_svg]:opacity-90' : ''
      }`}
      aria-hidden
    />
  );
}
