import { motion } from 'framer-motion';
import { assets } from '../assets';
import { ExpertsOutline } from './ExpertsOutline';
import { MissionDelphicMark } from './MissionDelphicMark';
import { HorizontalScroll } from './HorizontalScroll';
import {
  DesktopBigHeading,
  fadeInLeft,
  fadeInRight,
  staggerContainerCards,
  progressBarGrow,
  viewportOnce,
  cardHover,
  useCanHover,
} from './animations';

const experts = [
  {
    image: assets.experts.strategic,
    title: 'STRATEGIC THINKERS',
    desc: 'Aligning technology with business goals.',
  },
  {
    image: assets.experts.technology,
    title: 'TECHNOLOGY EXPERTS',
    desc: 'Building robust, scalable and secure solutions.',
    multiline: true,
  },
  {
    image: assets.experts.collaborative,
    title: 'COLLABORATIVE PARTNERS',
    desc: 'Working as one team with our clients.',
  },
];

export function ExpertsSection() {
  const canHover = useCanHover();
  return (
    <section
      className="section-block frame relative box-border w-full min-h-[707px] overflow-hidden min-[641px]:mx-15 min-[641px]:w-auto min-[641px]:overflow-visible max-[640px]:min-h-0 max-[640px]:overflow-visible max-[640px]:mx-0 max-[640px]:!py-6 max-[640px]:px-4 max-[640px]:!pt-4 max-[640px]:border-t-0"
      id="services"
      data-node-id="1:633"
    >
      <div className="frame-inner relative z-[1] m-0 grid max-w-none grid-cols-12 items-end gap-x-8 min-[641px]:px-0 max-[640px]:grid-cols-1 max-[640px]:gap-3">
        <div
          className="pointer-events-none absolute top-0 right-0 z-[2] max-[640px]:block min-[641px]:hidden"
          aria-hidden
        >
          <MissionDelphicMark sizeClassName="h-14 w-14" />
        </div>

        <motion.div
          className="col-span-4 col-start-1 min-w-0 pt-9 pb-[11px] max-[640px]:col-span-full max-[640px]:pt-0 max-[640px]:pb-0 max-[640px]:pr-20"
          data-node-id="1:636"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.p
            className="section-label align-middle"
            data-node-id="1:639"
            variants={fadeInLeft}
          >
            EXPERTS
          </motion.p>

          <motion.div variants={fadeInRight}>
            <h2
              className="display-heading home-section-heading m-0 text-[clamp(52px,6vw,87px)] leading-[0.92] tracking-[-2px] max-[640px]:text-[clamp(36px,8vw,72px)]"
              data-node-id="1:640"
            >
              <span className="block leading-[inherit]">EXPERTS</span>
              <span className="block leading-[inherit]">WHO</span>
              <span className="block leading-[inherit] text-primary">DELIVER</span>
              <span className="block leading-[inherit]">REAL IMPACT.</span>
            </h2>
          </motion.div>

          <motion.p
            className="body-text mt-4 max-w-[423px] text-ink/80 max-[640px]:mt-3"
            data-node-id="1:642"
            variants={fadeInLeft}
          >
            From strategy to execution, our experts bring the right skills and
            experience to solve complex challenges and drive measurable results
            across industries.
          </motion.p>

          {/* Progress bar indicator */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={progressBarGrow}
            style={{
              height: '2px',
              background: '#0048A0',
              marginTop: '16px',
              borderRadius: '1px',
            }}
          />
        </motion.div>

        <motion.div
          className="relative col-span-8 col-start-5 min-h-[501px] min-w-0 max-[640px]:col-span-full max-[640px]:col-start-auto max-[640px]:min-h-0 max-[640px]:w-full"
          data-node-id="1:643"
        >
          <DesktopBigHeading className="absolute top-[clamp(-80px,-7vw,-116px)] right-0 left-[clamp(22%,30%,32%)] z-0 h-[clamp(90px,13vw,200px)] w-auto overflow-visible max-[640px]:hidden">
            <ExpertsOutline />
          </DesktopBigHeading>

          <HorizontalScroll className="relative z-[1] grid min-w-0 grid-cols-3 gap-x-[clamp(0.5rem,1.5vw,1rem)] pt-[clamp(5rem,10vw,8rem)] max-[640px]:flex max-[640px]:gap-3 max-[640px]:px-0 max-[640px]:pt-0 max-[640px]:snap-none">
            {experts.map((item) => (
              <article
                key={item.title}
                className="min-w-0 w-full max-[640px]:w-[min(78vw,280px)] max-[640px]:shrink-0 max-[640px]:flex-none"
              >
                <motion.div
                  className="saturation-overlay aspect-square overflow-hidden"
                  whileHover={canHover ? 'hover' : undefined}
                  variants={cardHover}
                >
                  <img className="h-full w-full object-cover" src={item.image} alt="" loading="lazy" decoding="async" />
                </motion.div>
                <h3 className="mx-0 mt-4 mb-1 font-clash text-sm leading-normal font-semibold text-primary uppercase max-[640px]:mt-3">
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-5 font-normal text-ink/70 ${
                    item.multiline ? 'whitespace-pre-line' : ''
                  }`}
                >
                  {item.desc}
                </p>
              </article>
            ))}
          </HorizontalScroll>
        </motion.div>
      </div>
    </section>
  );
}
