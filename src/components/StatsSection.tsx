import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { fadeUp, staggerContainerCards, viewportOnce, ease } from './animations';
import './StatsSection.css';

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
      className="stats__item"
      data-node-id={stat.nodeId}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      <div className="stats__icon-wrap">
        <img
          className="stats__icon"
          src={stat.icon}
          alt=""
          width={72}
          height={72}
          decoding="async"
        />
      </div>
      <div className="stats__copy">
        <p className="stats__value">
          {displayValue}
          {suffix}
        </p>
        <p className="stats__label">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="stats frame" data-node-id="1:671">
      <motion.div
        className="stats__inner"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainerCards}
      >
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </motion.div>
    </section>
  );
}
