import { motion } from 'framer-motion';
import { assets } from '../assets';
import { HorizontalScroll } from './HorizontalScroll';
import { fadeUp, staggerContainerCards, viewportOnce } from './animations';

const CASE_STUDIES = [
  {
    category: 'FINTECH',
    title: 'A Unified Patient Platform for Better Care',
    desc: 'We built a HIPAA-compliant patient platform that streamlined appointments, digital records, and telehealth, improving patient satisfaction.',
    image: assets.caseStudies.patientPlatform,
    stats: [
      { value: '60%', label: 'Faster time to market' },
      { value: '50%', label: 'Increase in active users' },
      { value: '40%', label: 'Improvement in system performance' },
    ],
  },
  {
    category: 'FINTECH',
    title: 'Digital Banking, Reimagined',
    desc: 'We helped a fintech company modernize their core banking platform with cloud-native architecture and enhanced security.',
    image: assets.caseStudies.patientPlatform,
    stats: [
      { value: '60%', label: 'Faster time to market' },
      { value: '50%', label: 'Increase in active users' },
      { value: '40%', label: 'Improvement in system performance' },
    ],
  },
  {
    category: 'RETAIL',
    title: 'An Omnichannel Platform That Delivers',
    desc: 'We developed a scalable omnichannel commerce platform that unified online and offline experiences and boosted conversions.',
    image: assets.caseStudies.omnichannelPlatform,
    stats: [
      { value: '35%', label: 'Increase in online revenue' },
      { value: '25%', label: 'Higher customer retention' },
      { value: '2.5x', label: 'Growth in order conversion rate' },
    ],
  },
] as const;

export function CaseStudiesSection() {
  return (
    <section className="frame relative box-border w-full overflow-hidden bg-white p-0 before:absolute before:top-0 before:left-0 before:bottom-[35px] before:z-0 before:w-[28px] before:bg-primary before:content-[''] max-[1024px]:overflow-visible max-[640px]:before:w-4 max-[640px]:before:bottom-6">
      <div className="relative z-[1] m-0 box-border w-full max-w-none px-15 max-[1024px]:px-4">
        <motion.div
          className="relative box-border pt-6 pb-0 min-[1025px]:min-h-[333px] min-[1025px]:pt-[65px] min-[1025px]:pb-2"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div className="w-[448px] max-[1024px]:w-full" variants={fadeUp}>
            <p className="section-label align-middle font-industrial text-base leading-4 font-normal tracking-normal">
              CASE STUDIES
            </p>
            <h2 className="display-heading my-2 align-middle text-[79px] leading-[73px] tracking-[-2px] max-[1024px]:my-2 max-[1024px]:text-[clamp(28px,7.5vw,48px)] max-[1024px]:leading-[1.02]">
              <span className="block">REAL CHALLENGES.</span>
              <span className="block">
                REAL <span className="!inline text-primary">IMPACT.</span>
              </span>
            </h2>
            <p className="body-text mt-2 max-w-[448px] align-middle leading-snug tracking-normal max-[1024px]:max-w-none max-[1024px]:text-[15px]">
              We partner with forward-thinking organizations to build solutions
              that drive measurable results and long-term value.
            </p>
          </motion.div>

          <img
            className="absolute top-[49px] left-[690px] block h-[309px] w-[428px] pointer-events-none select-none max-[1200px]:left-[52%] max-[1200px]:h-auto max-[1200px]:w-[320px] max-[1024px]:hidden"
            src={assets.caseStudies.watermark}
            alt=""
            aria-hidden
          />
        </motion.div>

        <HorizontalScroll className="m-0 box-border mt-4 flex w-full gap-2 p-0 min-[1025px]:mt-[70px] min-[1025px]:flex-row">
          {CASE_STUDIES.map((item) => (
            <motion.article
              key={item.title}
              className="group relative box-border w-full overflow-hidden rounded border border-white/10 bg-[#080808] p-0.5 text-white min-[1025px]:h-[444px] min-[1025px]:min-w-0 min-[1025px]:flex-1 min-[1025px]:transition-[flex] min-[1025px]:duration-[0.55s] min-[1025px]:ease-[cubic-bezier(0.4,0,0.2,1)] min-[1025px]:hover:flex-[1_0_calc(100%-344px)] min-[1025px]:focus-within:flex-[1_0_calc(100%-344px)] max-[1024px]:h-[300px] max-[1024px]:w-[min(85vw,320px)] max-[1024px]:shrink-0 max-[1024px]:snap-start max-[1024px]:flex-none"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <img
                className="absolute inset-0.5 block h-[calc(100%-4px)] w-[calc(100%-4px)] object-cover object-center grayscale"
                src={item.image}
                alt=""
              />
              <div
                className="absolute inset-0.5 bg-[linear-gradient(90deg,#080808_0%,#080808_52%,rgba(8,8,8,0.82)_68%,rgba(8,8,8,0.2)_100%),rgba(0,0,0,0.2)] pointer-events-none group-hover:bg-[linear-gradient(90deg,#080808_0%,#080808_402px,rgba(8,8,8,0.16)_402px,rgba(8,8,8,0.08)_calc(100%-292px),#080808_calc(100%-292px),#080808_100%),rgba(0,0,0,0.05)] group-focus-within:bg-[linear-gradient(90deg,#080808_0%,#080808_402px,rgba(8,8,8,0.16)_402px,rgba(8,8,8,0.08)_calc(100%-292px),#080808_calc(100%-292px),#080808_100%),rgba(0,0,0,0.05)]"
                aria-hidden
              />
              <div className="relative z-[3] box-border h-[440px] w-[min(402.59px,90%)] max-w-[402.59px] border-r border-white/10 bg-transparent pt-[73px] pr-[49px] pb-12 pl-12 max-[1200px]:h-full max-[1200px]:w-full max-[1200px]:max-w-none max-[1200px]:border-r-0 max-[1200px]:pt-12 max-[1200px]:pr-6 max-[1200px]:pb-10 max-[1200px]:pl-6 max-[640px]:pt-10 max-[640px]:pb-8">
                <p className="mt-0 mr-0 mb-4 ml-0 font-nav text-xs leading-4 font-bold tracking-normal text-primary uppercase max-[640px]:mb-3">
                  {item.category}
                </p>
                <h3 className="m-0 font-clash text-[30px] leading-[37.5px] font-bold max-[640px]:text-[22px] max-[640px]:leading-[1.2]">
                  {item.title}
                </h3>
                <p className="mt-2 mr-0 mb-0 ml-0 font-clash text-sm leading-[22.75px] font-normal text-white/60 max-[640px]:text-[13px] max-[640px]:leading-5">
                  {item.desc}
                </p>
                <motion.a
                  href="#contact"
                  className="absolute bottom-[58px] left-12 inline-flex items-center gap-4 font-nav text-xs leading-4 font-bold tracking-normal text-white no-underline uppercase max-[640px]:bottom-8 max-[640px]:left-6"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Case Study</span>
                  <img
                    className="h-4 w-4"
                    src={assets.caseStudies.arrow}
                    alt=""
                  />
                </motion.a>
              </div>
              <div
                className="absolute top-0.5 right-0.5 z-[3] box-border flex h-[calc(100%-4px)] w-[292px] flex-col justify-center bg-primary px-[46px] py-11 text-white opacity-0 pointer-events-none translate-x-6 [transition:opacity_0.35s_cubic-bezier(0.4,0,0.2,1),transform_0.55s_cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 max-[1024px]:hidden"
                aria-hidden
              >
                {item.stats.map((stat) => (
                  <div
                    className="mb-[31px] border-b border-white/24 pb-[31px] last:mb-0 last:border-b-0 last:pb-0"
                    key={stat.value}
                  >
                    <strong className="block font-clash text-[54px] leading-none font-bold tracking-normal text-white uppercase">
                      {stat.value}
                    </strong>
                    <span className="mt-2 block font-clash text-base leading-[1.1] font-medium tracking-normal text-white">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </HorizontalScroll>
      </div>
      <div className="relative m-0 h-[35px] w-full bg-primary" aria-hidden />
    </section>
  );
}
