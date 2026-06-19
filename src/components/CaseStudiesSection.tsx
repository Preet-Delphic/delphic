import { motion } from 'framer-motion';
import { assets } from '../assets';
import { HorizontalScroll } from './HorizontalScroll';
import { fadeUp, staggerContainerCards, viewportOnce, barSlideFromLeft, barSlideFromRight, revealOverlayDown, syncContainer, DesktopBigHeading, useCanHover } from './animations';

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
  const canHover = useCanHover();
  return (
    <motion.section
      className="frame relative box-border w-full overflow-hidden bg-white p-0 max-[640px]:overflow-visible"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={syncContainer}
    >
      {/* Left vertical blue accent — animates bottom to top */}
      <motion.div
        className="absolute top-0 left-0 bottom-[35px] z-0 w-[28px] bg-primary max-[640px]:bottom-6 max-[640px]:w-4"
        aria-hidden
        variants={revealOverlayDown}
      />

      <div className="relative z-[1] m-0 box-border w-full max-w-none px-15 max-[640px]:pr-4 max-[640px]:pl-11 max-[640px]:pl-7">
        {/* Top horizontal blue accent — animates left to right (mobile) */}
        <motion.div
          className="mb-4 hidden h-14 w-[calc(50%+2.75rem)] origin-left bg-primary max-[640px]:-ml-11 max-[640px]:block min-[641px]:hidden max-[640px]:-ml-7 max-[640px]:w-[calc(50%+1.75rem)]"
          aria-hidden
          variants={barSlideFromLeft}
        />

        <motion.div
          className="relative box-border pt-6 pb-0 max-[640px]:pt-8 min-[641px]:min-h-[333px] min-[641px]:pt-[65px] min-[641px]:pb-2"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div className="w-[448px] max-[640px]:w-full" variants={fadeUp}>
            <p className="section-label align-middle">CASE STUDIES</p>
            <h2 className="display-heading home-section-heading my-2 align-middle text-[clamp(48px,5.5vw,79px)] leading-[0.92] tracking-[-2px] max-[640px]:my-2 max-[640px]:text-[clamp(34px,8.8vw,56px)]">
              <span className="block leading-[inherit]">REAL CHALLENGES.</span>
              <span className="block leading-[inherit]">
                REAL <span className="!inline text-primary">IMPACT.</span>
              </span>
            </h2>
            <p className="body-text mt-2 max-w-[448px] align-middle max-[640px]:max-w-none">
              We partner with forward-thinking organizations to build solutions
              that drive measurable results and long-term value.
            </p>
          </motion.div>

          <DesktopBigHeading className="absolute top-[49px] left-[690px] block h-[309px] w-[428px] pointer-events-none select-none max-[1200px]:left-[52%] max-[1200px]:h-auto max-[1200px]:w-[320px] max-[640px]:hidden">
            <img
              className="block h-full w-full"
              src={assets.caseStudies.watermark}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
            />
          </DesktopBigHeading>
        </motion.div>

        <HorizontalScroll className="m-0 box-border mt-4 flex w-full gap-2 p-0 min-[641px]:mt-[70px] min-[641px]:flex-row">
          {CASE_STUDIES.map((item) => (
            <motion.article
              key={item.title}
              className="group relative box-border w-full overflow-hidden rounded border border-white/10 bg-[#080808] p-0.5 text-white min-[641px]:h-[444px] min-[641px]:min-w-0 min-[641px]:flex-1 min-[641px]:transition-[flex] min-[641px]:duration-[0.55s] min-[641px]:ease-[cubic-bezier(0.4,0,0.2,1)] min-[641px]:hover:flex-[1_0_calc(100%-344px)] min-[641px]:focus-within:flex-[1_0_calc(100%-344px)] max-[640px]:h-[300px] max-[640px]:w-[min(85vw,320px)] max-[640px]:shrink-0 max-[640px]:snap-start max-[640px]:flex-none"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              whileHover={canHover ? { y: -8 } : undefined}
              transition={{ duration: 0.3 }}
            >
              <img
                className="absolute inset-0.5 block h-[calc(100%-4px)] w-[calc(100%-4px)] object-cover object-center grayscale"
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0.5 pointer-events-none max-[640px]:bg-[linear-gradient(180deg,rgba(8,8,8,0.15)_0%,rgba(8,8,8,0.62)_48%,rgba(8,8,8,0.92)_100%)] min-[641px]:bg-[linear-gradient(90deg,#080808_0%,#080808_52%,rgba(8,8,8,0.82)_68%,rgba(8,8,8,0.2)_100%),rgba(0,0,0,0.2)] min-[641px]:group-hover:bg-[linear-gradient(90deg,#080808_0%,#080808_402px,rgba(8,8,8,0.16)_402px,rgba(8,8,8,0.08)_calc(100%-292px),#080808_calc(100%-292px),#080808_100%),rgba(0,0,0,0.05)] min-[641px]:group-focus-within:bg-[linear-gradient(90deg,#080808_0%,#080808_402px,rgba(8,8,8,0.16)_402px,rgba(8,8,8,0.08)_calc(100%-292px),#080808_calc(100%-292px),#080808_100%),rgba(0,0,0,0.05)]"
                aria-hidden
              />
              <div className="relative z-[3] box-border h-[440px] w-[min(402.59px,90%)] max-w-[402.59px] border-r border-white/10 bg-transparent pt-[73px] pr-[49px] pb-12 pl-12 max-[1200px]:h-full max-[1200px]:w-full max-[1200px]:max-w-none max-[1200px]:border-r-0 max-[1200px]:pt-12 max-[1200px]:pr-6 max-[1200px]:pb-10 max-[1200px]:pl-6 max-[640px]:flex max-[640px]:h-full max-[640px]:flex-col max-[640px]:justify-end max-[640px]:pt-0 max-[640px]:pb-6 max-[640px]:px-5 max-[640px]:pb-5">
                <p className="mt-0 mr-0 mb-4 ml-0 font-nav text-xs leading-4 font-bold tracking-normal text-primary uppercase max-[640px]:mb-2">
                  {item.category}
                </p>
                <h3 className="m-0 font-clash text-[30px] leading-[37.5px] font-bold text-white max-[640px]:drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] max-[640px]:text-[22px] max-[640px]:leading-[1.25]">
                  {item.title}
                </h3>
                <p className="mt-2 mr-0 mb-0 ml-0 font-clash text-sm leading-[22.75px] font-normal text-white/60 max-[640px]:text-white/90 max-[640px]:drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] max-[640px]:mt-1.5 max-[640px]:text-[13px] max-[640px]:leading-5">
                  {item.desc}
                </p>
                <motion.a
                  href="#contact"
                  className="absolute bottom-[58px] left-12 inline-flex items-center gap-4 font-nav text-xs leading-4 font-bold tracking-normal text-white no-underline uppercase max-[640px]:static max-[640px]:mt-4 max-[640px]:drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] max-[640px]:left-6"
                  whileHover={canHover ? { scale: 1.05 } : undefined}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Case Study</span>
                  <img
                    className="h-4 w-4"
                    src={assets.caseStudies.arrow}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </motion.a>
              </div>
              <div
                className="absolute top-0.5 right-0.5 z-[3] box-border flex h-[calc(100%-4px)] w-[292px] flex-col justify-center bg-primary px-[46px] py-11 text-white opacity-0 pointer-events-none translate-x-6 [transition:opacity_0.35s_cubic-bezier(0.4,0,0.2,1),transform_0.55s_cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 max-[640px]:hidden"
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
      {/* Bottom horizontal blue accent — animates right to left */}
      <motion.div
        className="relative m-0 h-[35px] w-full origin-right bg-primary max-[640px]:h-6"
        aria-hidden
        variants={barSlideFromRight}
      />
    </motion.section>
  );
}
