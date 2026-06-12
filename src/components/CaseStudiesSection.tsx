import { motion } from 'framer-motion';
import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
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
    <section className="frame relative box-border overflow-hidden bg-white p-0 before:absolute before:top-0 before:left-0 before:bottom-[35px] before:z-0 before:w-[28px] before:bg-primary before:content-['']">
      <div className="relative z-[1] m-0 box-border w-full max-w-none px-15 max-[768px]:px-6">
        <motion.div
          className="relative box-border min-h-[333.425px] pt-[65px] max-[1200px]:min-h-[280px] max-[768px]:min-h-0 max-[768px]:pb-8"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div className="w-[448px] max-[768px]:w-full" variants={fadeUp}>
            <p className="section-label align-middle font-industrial text-base leading-4 font-normal tracking-[1.2px]">
              CASE STUDIES
            </p>
            <h2 className="display-heading my-[22.9px] align-middle text-[79px] leading-[73px] tracking-[-2px] max-[768px]:text-[52px] max-[768px]:leading-[48px]">
              <span className="block">REAL CHALLENGES.</span>
              <span className="block">
                REAL <span className="!inline text-primary">IMPACT.</span>
              </span>
            </h2>
            <p className="body-text mt-8 max-w-[448px] align-middle leading-[100%] tracking-[1px]">
              We partner with forward-thinking organizations to build solutions
              that drive measurable results and long-term value.
            </p>
          </motion.div>

          <img
            className="absolute top-[49px] left-[690px] block h-[309px] w-[428px] pointer-events-none select-none max-[1200px]:left-[52%] max-[1200px]:h-auto max-[1200px]:w-[320px] max-[768px]:hidden"
            src={assets.caseStudies.watermark}
            alt=""
            aria-hidden
          />

          <div className="absolute top-[49px] right-4 max-[768px]:hidden" aria-hidden>
            <PeopleWhiteMark
              sizeClassName="box-border flex h-16 w-full max-w-none shrink-0 gap-1 p-0"
              className="mx-auto mt-12"
            />
          </div>
        </motion.div>

        <motion.div
          className="m-0 box-border mt-[70px] flex w-full gap-2 p-0 max-[1200px]:overflow-x-auto max-[768px]:max-w-none max-[768px]:flex-col max-[768px]:overflow-visible"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          {CASE_STUDIES.map((item) => (
            <motion.article
              key={item.title}
              className="group relative box-border h-[444px] min-w-0 flex-1 overflow-hidden rounded border border-white/10 bg-[#080808] p-0.5 text-white transition-[flex] duration-[0.55s] ease-[cubic-bezier(0.4,0,0.2,1)] hover:flex-[1_0_calc(100%-344px)] focus-within:flex-[1_0_calc(100%-344px)] max-[1200px]:flex-[0_0_420px] max-[1200px]:hover:flex-[0_0_420px] max-[1200px]:focus-within:flex-[0_0_420px] max-[768px]:h-[420px] max-[768px]:w-full max-[768px]:flex-none"
              variants={fadeUp}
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
              <div className="relative z-[3] box-border h-[440px] w-[min(402.59px,90%)] max-w-[402.59px] border-r border-white/10 bg-transparent pt-[73px] pr-[49px] pb-12 pl-12 max-[768px]:h-[416px] max-[768px]:w-[min(402.59px,78%)] max-[768px]:max-w-none max-[768px]:pt-16 max-[768px]:pr-8 max-[768px]:pb-10 max-[768px]:pl-8">
                <p className="mt-0 mr-0 mb-6 ml-0 font-nav text-xs leading-4 font-bold tracking-[1.2px] text-primary uppercase">
                  {item.category}
                </p>
                <h3 className="m-0 font-clash text-[30px] leading-[37.5px] font-bold">
                  {item.title}
                </h3>
                <p className="mt-2 mr-0 mb-0 ml-0 font-clash text-sm leading-[22.75px] font-normal text-white/60">
                  {item.desc}
                </p>
                <motion.a
                  href="#contact"
                  className="absolute bottom-[58px] left-12 inline-flex items-center gap-4 font-nav text-xs leading-4 font-bold tracking-[1.2px] text-white no-underline uppercase"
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
                className="absolute top-0.5 right-0.5 z-[3] box-border flex h-[calc(100%-4px)] w-[292px] flex-col justify-center bg-primary px-[46px] py-11 text-white opacity-0 pointer-events-none translate-x-6 [transition:opacity_0.35s_cubic-bezier(0.4,0,0.2,1),transform_0.55s_cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 max-[768px]:hidden"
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
        </motion.div>
      </div>
      <div className="relative m-0 h-[35px] w-full bg-primary" aria-hidden />
    </section>
  );
}
