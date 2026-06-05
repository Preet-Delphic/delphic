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
      className="chatbot__launcher-lottie"
      aria-hidden
    />
  );
}
