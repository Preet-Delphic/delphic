import { motion } from 'framer-motion';
import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';
import { HorizontalScroll } from './HorizontalScroll';
import {
  fadeInLeft,
  fadeInRight,
  staggerContainerCards,
  progressBarGrow,
  viewportOnce,
  cardHover,
  useCanHover,
} from './animations';

const industries = [
  {
    key: 'healthcare',
    image: assets.industries.healthcare,
    title: 'HEALTHCARE',
    desc: 'Improving patient outcomes with intelligent, secure, and scalable solutions.',
  },
  {
    key: 'fintech',
    image: assets.industries.fintech,
    title: 'FINTECH',
    desc: 'Building secure, compliant, and innovative financial experiences.',
  },
  {
    key: 'retail',
    image: assets.industries.retail,
    title: 'RETAIL',
    desc: 'Creating connected retail experiences that drive loyalty and growth.',
  },
  {
    key: 'education',
    image: assets.industries.education,
    title: 'EDUCATION',
    desc: 'Empowering learning with digital platforms built for the future.',
  },
  {
    key: 'logistics',
    image: assets.industries.logistics,
    title: 'LOGISTICS',
    desc: 'Optimizing operations and supply chains with real-time visibility and automation.',
  },
  {
    key: 'realEstate',
    image: assets.industries.realEstate,
    title: 'REAL ESTATE',
    desc: 'Digitizing property management and enhancing customer experiences.',
  },
  {
    key: 'manufacturing',
    image: assets.industries.manufacturing,
    title: 'MANUFACTURING',
    desc: 'Driving efficiency and innovation across modern manufacturing.',
  },
  {
    key: 'travel',
    image: assets.industries.travel,
    title: 'TRAVEL & HOSPITALITY',
    desc: 'Delivering seamless travel experiences through smart technology.',
  },
];

export function IndustriesSection() {
  const canHover = useCanHover();
  return (
    <section className="frame relative min-h-[808px] overflow-hidden pt-12 pb-14 max-[640px]:min-h-0 max-[640px]:overflow-visible max-[640px]:pt-8 max-[640px]:pb-10">
      <p
        className="outline-text absolute bottom-[75px] left-[2.36%] z-0 text-[180px] leading-[144px] opacity-[0.12] max-[640px]:hidden"
        aria-hidden
      >
        Industries
      </p>
      <div className="absolute bottom-0 left-0 z-[1] h-14 w-[64.44%] bg-primary max-[640px]:h-10 max-[640px]:w-1/2 max-[640px]:hidden" aria-hidden />

      <div className="relative z-[2] my-5 box-border flex w-full max-w-none items-start gap-16 px-15 max-[640px]:flex-col max-[640px]:gap-6 max-[640px]:px-4 max-[640px]:my-3">
        <motion.div
          className="relative min-h-[712px] flex-[0_0_320px] max-[1200px]:min-h-0 max-[1200px]:flex-none min-[1201px]:max-[1366px]:flex-[0_0_292px] max-[640px]:pb-4"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.p className="section-label align-middle" variants={fadeInLeft}>
            INDUSTRIES WE SERVE
          </motion.p>

          <motion.div variants={fadeInRight}>
            <h2 className="display-heading home-section-heading mb-6 align-middle text-[60px] leading-[70px] tracking-[-2px] min-[1201px]:max-[1366px]:text-[56px] min-[1201px]:max-[1366px]:leading-[54px] max-[640px]:text-[clamp(36px,9vw,60px)]">
              <span className="block leading-[inherit]">SOLUTIONS</span>
              <span className="block leading-[inherit]">BUILT FOR</span>
              <span className="block leading-[inherit] text-primary">EVERY INDUSTRY.</span>
            </h2>
          </motion.div>

          <motion.p
            className="body-text align-middle font-normal text-ink min-[1201px]:max-[1366px]:max-w-[292px]"
            variants={fadeInLeft}
          >
            We combine domain expertise with technology innovation to deliver
            industry specific solutions that drive growth, efficiency, and
            impact.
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

          <div
            className="absolute top-[371px] left-6 min-[1440px]:relative min-[1440px]:top-auto min-[1440px]:left-auto min-[1440px]:mt-8 min-[1201px]:max-[1366px]:top-[354px] min-[1201px]:max-[1366px]:left-7 max-[1200px]:relative max-[1200px]:top-auto max-[1200px]:left-auto max-[1200px]:mt-6 max-[640px]:hidden"
            aria-hidden
          >
            <MissionDelphicMark sizeClassName="h-[158px] w-[158px] max-[640px]:h-[110px] max-[640px]:w-[110px]" />
          </div>
        </motion.div>

        <div className="min-w-0 flex-1 max-[640px]:w-full">
          <HorizontalScroll
            className="grid min-w-0 flex-1 grid-cols-4 grid-rows-[auto_auto] gap-px border border-[rgba(0,72,160,0.63)] bg-[rgba(0,72,160,0.1)] p-px max-[640px]:grid-cols-2 max-[640px]:border-0 max-[640px]:bg-transparent max-[640px]:p-0 max-[640px]:gap-3 max-[640px]:px-0 max-[640px]:snap-none"
          >
            {industries.map((item) => (
              <article
                key={item.key}
                className="flex flex-col overflow-hidden bg-white max-[640px]:min-h-0 max-[640px]:w-[min(78vw,280px)] max-[640px]:shrink-0 max-[640px]:flex-none max-[640px]:border max-[640px]:border-[rgba(0,72,160,0.35)]"
              >
                <motion.div
                  className="saturation-overlay relative h-[160px] shrink-0 overflow-hidden"
                  whileHover={canHover ? 'hover' : undefined}
                  variants={cardHover}
                >
                  <img className="mt-[-5.36%] h-[110.71%] w-full object-cover" src={item.image} alt="" loading="lazy" decoding="async" />
                </motion.div>
                <div className="flex flex-1 flex-col p-6 max-[640px]:p-4">
                  <h3 className="mx-0 mt-4 mb-2 font-clash text-lg leading-7 font-bold tracking-[0.45px] uppercase max-[640px]:text-base max-[640px]:mt-2">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-[19.5px] font-medium text-ink/50">{item.desc}</p>
                </div>
              </article>
            ))}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}
