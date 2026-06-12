import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { fadeUp, staggerContainerCards, viewportOnce, ease } from './animations';

const STATS = [
  {
    value: '850+',
    numericValue: 850,
    label: 'Satisficed Customer',
    icon: '/assets/stats/icon-ribbon.svg',
    nodeId: '1:672',
  },
  {
    value: '5.0',
    numericValue: 5,
    label: 'Average Ratings',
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
  isLast?: boolean;
}

function StatItem({ stat, isLast = false }: StatItemProps) {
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
      const easeValue = progress;
      const currentValue = stat.numericValue * easeValue;

      if (stat.isDecimal) {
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
  }, [isInView, stat.numericValue, stat.isDecimal]);

  const suffix = stat.value.match(/[+%.]/)?.[0] || '';

  return (
    <motion.div
      ref={ref}
      className="box-border flex w-[303px] flex-[0_0_303px] flex-col items-center justify-center gap-[13px] pb-[42px] max-[1320px]:w-auto max-[1320px]:max-w-[303px] max-[1320px]:min-w-[260px] max-[1320px]:flex-[1_1_260px] max-[700px]:max-w-[303px] max-[700px]:flex-[1_1_100%] max-[700px]:pb-0"
      data-node-id={stat.nodeId}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      <div className="h-[72px] w-[72px] shrink-0">
        <img
          className="block h-[72px] w-[72px]"
          src={stat.icon}
          alt=""
          width={72}
          height={72}
          decoding="async"
        />
      </div>
      <div className="flex w-[207px] flex-col items-center justify-center gap-1 text-center">
        <p className="m-0 font-clash text-[42px] leading-none font-semibold text-black whitespace-nowrap">
          {displayValue}
          {suffix}
        </p>
        <p
          className={`m-0 font-clash text-base leading-none font-semibold text-black ${
            isLast ? 'max-w-[170px] whitespace-normal' : ''
          }`}
        >
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section
      className="frame box-border min-h-[369px] border-t-[36px] border-b-[36px] border-[#0048a0] bg-white max-[700px]:min-h-0 max-[700px]:border-t-[24px] max-[700px]:border-b-[24px]"
      data-node-id="1:671"
    >
      <motion.div
        className="m-0 box-border flex flex-wrap items-center justify-center gap-[30px] px-[69px] py-[110px] max-[1320px]:px-0 max-[700px]:gap-10 max-[700px]:px-6 max-[700px]:py-16"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainerCards}
      >
        {STATS.map((stat, index) => (
          <StatItem key={stat.label} stat={stat} isLast={index === STATS.length - 1} />
        ))}
      </motion.div>
    </section>
  );
}
