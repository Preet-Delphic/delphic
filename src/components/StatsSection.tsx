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

  useEffect(() => {
    if (!isInView) return;

    let animationFrameId: number;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = stat.numericValue * progress;

      if ('isDecimal' in stat && stat.isDecimal) {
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
  }, [isInView, stat.numericValue, 'isDecimal' in stat ? stat.isDecimal : false]);

  const suffix = stat.value.match(/[+%.]/)?.[0] || '';

  return (
    <motion.div
      ref={ref}
      className="box-border flex w-full flex-col items-center justify-center gap-3 py-2 min-[1025px]:w-[303px] min-[1025px]:flex-[0_0_303px] min-[1025px]:gap-[13px] min-[1025px]:pb-[42px]"
      data-node-id={stat.nodeId}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      <div className="h-14 w-14 shrink-0 min-[1025px]:h-[72px] min-[1025px]:w-[72px]">
        <img
          className="block h-full w-full"
          src={stat.icon}
          alt=""
          width={72}
          height={72}
          decoding="async"
        />
      </div>
      <div className="flex w-full max-w-[220px] flex-col items-center justify-center gap-1 text-center min-[1025px]:w-[207px]">
        <p className="m-0 font-clash text-3xl leading-none font-semibold text-black min-[1025px]:text-[42px]">
          {displayValue}
          {suffix}
        </p>
        <p className="m-0 font-clash text-sm leading-snug font-semibold text-black max-[1024px]:tracking-normal">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section
      className="frame box-border w-full border-y-[24px] border-[#0048a0] bg-white min-[1025px]:min-h-[369px] min-[1025px]:border-y-[36px]"
      data-node-id="1:671"
    >
      <div className="m-0 box-border grid w-full grid-cols-2 gap-x-4 gap-y-8 px-4 py-10 min-[1025px]:flex min-[1025px]:flex-wrap min-[1025px]:items-center min-[1025px]:justify-center min-[1025px]:gap-[30px] min-[1025px]:px-[69px] min-[1025px]:py-[110px]">
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
