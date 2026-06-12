import { motion } from 'framer-motion';
import { assets } from '../assets';
import { ExpertsOutline } from './ExpertsOutline';
import {
  fadeInLeft,
  fadeInRight,
  cardStagger,
  staggerContainerCards,
  progressBarGrow,
  viewportOnce,
  cardHover,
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
  return (
    <section
      className="section-block frame relative mx-15 w-auto min-h-[707px] overflow-hidden box-border max-[768px]:mx-6 max-[400px]:mx-4"
      id="services"
      data-node-id="1:633"
    >
      <div className="frame-inner relative z-[1] m-0 grid max-w-none grid-cols-12 items-end gap-x-12 max-[1024px]:grid-cols-1">
        <motion.div
          className="col-span-4 pt-9 pb-[11px] max-[1024px]:col-span-full"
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
              className="display-heading m-0 text-[87px] leading-[73px] tracking-[-2px] max-[1024px]:text-[clamp(40px,9vw,87px)] max-[1024px]:leading-[0.95]"
              data-node-id="1:640"
            >
              <span className="block leading-[inherit]">EXPERTS</span>
              <span className="block leading-[inherit]">WHO</span>
              <span className="block leading-[inherit] text-primary">DELIVER</span>
              <span className="block leading-[inherit]">REAL IMPACT.</span>
            </h2>
          </motion.div>

          <motion.p
            className="body-text mt-6 max-w-[423px] text-ink/80"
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
          className="relative col-span-8 col-start-5 min-h-[501px] max-[1024px]:col-span-full max-[1024px]:col-start-auto max-[1024px]:min-h-0"
          data-node-id="1:643"
        >
          <div className="absolute top-[-116px] right-0 left-[-2px] z-0 h-[200px] w-auto overflow-visible max-[1200px]:top-[-64px] max-[1200px]:h-[clamp(120px,16vw,200px)] max-[1024px]:relative max-[1024px]:top-0 max-[1024px]:mb-2 max-[1024px]:h-[clamp(80px,22vw,140px)]">
            <ExpertsOutline />
          </div>

          <motion.div
            className="relative z-[1] grid grid-cols-3 gap-x-6 pt-32 max-[1200px]:pt-24 max-[1024px]:grid-cols-1 max-[1024px]:pt-6"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainerCards}
          >
            {experts.map((item) => (
              <motion.article
                key={item.title}
                variants={cardStagger}
                whileHover="hover"
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="saturation-overlay aspect-square overflow-hidden"
                  variants={cardHover}
                >
                  <img className="h-full w-full object-cover" src={item.image} alt="" />
                </motion.div>
                <h3 className="mx-0 mt-6 mb-1 font-clash text-sm leading-normal font-semibold text-primary uppercase">
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-5 font-normal text-ink/70 ${
                    item.multiline ? 'whitespace-pre-line' : ''
                  }`}
                >
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
