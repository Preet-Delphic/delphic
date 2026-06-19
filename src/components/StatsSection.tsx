import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { fadeUp, viewportOnce } from './animations';

const STATS = [
  {
    value: '850+',
    numericValue: 850,
    label: 'Satisfied Customers',
    icon: '/assets/stats/icon-ribbon.svg',
    nodeId: '1:672',
  },
  {
    value: '5.0',
    numericValue: 5,
    label: 'Average Rating',
    icon: '/assets/stats/icon-star.svg',
    nodeId: '1:679',
    isDecimal: true,
  },
  {
    value: '7',
    numericValue: 7,
    label: 'Countries Served',
    icon: '/assets/stats/icon-world.svg',
    nodeId: '1:686',
  },
  {
    value: '8+',
    numericValue: 8,
    label: 'Years of Experience',
    icon: '/assets/stats/icon-calendar.svg',
    nodeId: '1:693',
  },
] as const;

interface StatItemProps {
  stat: (typeof STATS)[number];
}

function StatItem({ stat }: StatItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  const isDecimal = 'isDecimal' in stat ? stat.isDecimal : false;

  useEffect(() => {
    if (!isInView) return;

    let animationFrameId: number;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = stat.numericValue * progress;

      if (isDecimal) {
        setDisplayValue(parseFloat(currentValue.toFixed(1)));
      } else {
        setDisplayValue(Math.floor(currentValue));
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, stat.numericValue, isDecimal]);

  const suffix = stat.value.match(/[+%.]/)?.[0] || '';

  return (
    <motion.div
      ref={ref}
      className="box-border flex w-full flex-col items-center justify-center gap-3 py-2 min-[641px]:flex-[1_1_0] min-[641px]:min-w-0 min-[641px]:max-w-[min(240px,22vw)] min-[641px]:gap-[clamp(8px,1.5vw,13px)] min-[641px]:pb-[clamp(24px,4vw,42px)]"
      data-node-id={stat.nodeId}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      <div className="h-14 w-14 shrink-0 min-[641px]:h-[clamp(48px,5vw,72px)] min-[641px]:w-[clamp(48px,5vw,72px)]">
        <img
          className="block h-full w-full"
          src={stat.icon}
          alt=""
          width={72}
          height={72}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex w-full max-w-[220px] flex-col items-center justify-center gap-1 text-center min-[641px]:w-[207px]">
        <p className="m-0 font-clash text-3xl leading-none font-semibold text-black min-[641px]:text-[clamp(28px,3.2vw,42px)]">
          {displayValue}
          {suffix}
        </p>
        <p className="m-0 font-clash text-sm leading-snug font-semibold text-black max-[640px]:tracking-normal">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section
      className="frame box-border w-full border-y-[24px] border-[#0048a0] bg-white min-[641px]:min-h-[369px] min-[641px]:border-y-[36px]"
      data-node-id="1:671"
    >
      <div className="m-0 box-border grid w-full grid-cols-2 gap-x-4 gap-y-8 px-4 py-10 min-[641px]:flex min-[641px]:flex-nowrap min-[641px]:items-center min-[641px]:justify-between min-[641px]:gap-[clamp(8px,2vw,30px)] min-[641px]:px-[clamp(1rem,4vw,69px)] min-[641px]:py-[clamp(3rem,8vw,110px)]">
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
