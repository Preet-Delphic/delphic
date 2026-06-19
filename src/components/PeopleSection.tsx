import { motion } from 'framer-motion';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  headingLineDown,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
  useCanHover,
} from './animations';

/** Figma 1:605 — portrait slots with exact crops; color on hover */
const TEAM_PHOTOS = [
  {
    src: '/assets/people/photo-0.jpg',
    colorSrc: '/assets/people/photo-0-color.jpg',
    bordered: true,
    crop: { width: '456.58%', height: '263.87%', left: '-176.12%', top: '-2.93%' },
  },
  {
    src: '/assets/people/photo-1.jpg',
    colorSrc: '/assets/people/photo-1-color.jpg',
    bordered: false,
    crop: { width: '396.71%', height: '237.95%', left: '-155.3%', top: '0%' },
  },
  {
    src: '/assets/people/photo-2.jpg',
    colorSrc: '/assets/people/photo-2-color.jpg',
    bordered: true,
    crop: { width: '360%', height: '236%', left: '-142%', top: '0%' },
  },
  {
    src: '/assets/people/photo-3.jpg',
    colorSrc: '/assets/people/photo-3-color.jpg',
    bordered: true,
    crop: { width: '398.77%', height: '236.25%', left: '-146.84%', top: '-2.42%' },
  },
  {
    src: '/assets/people/photo-4.jpg',
    colorSrc: '/assets/people/photo-4-color.jpg',
    bordered: true,
    crop: { width: '396%', height: '228%', left: '-145%', top: '0%' },
  },
  {
    src: '/assets/people/photo-5.jpg',
    colorSrc: '/assets/people/photo-5-color.jpg',
    bordered: true,
    crop: { width: '292.52%', height: '190.79%', left: '-93.62%', top: '0%' },
  },
] as const;

export function PeopleSection() {
  const canHover = useCanHover();
  return (
    <section
      className="frame mx-0 box-border h-[clamp(640px,64vw,818px)] max-w-none overflow-hidden border-b border-white/20 bg-white max-[640px]:h-auto max-[640px]:min-h-0 max-[640px]:overflow-visible max-[640px]:-mt-px"
      data-node-id="1:595"
    >
      <div
        className="absolute top-[-10.5px] left-0 z-[1] h-[242px] w-full bg-primary pointer-events-none max-[640px]:h-[clamp(112px,29.6vw,242px)]"
        aria-hidden
        data-node-id="1:597"
      />
      <div
        className="absolute top-[705px] left-0 z-[1] h-[161px] w-full bg-primary pointer-events-none max-[1200px]:hidden"
        aria-hidden
        data-node-id="1:596"
      />
      <div
        className="absolute top-[835.5px] left-[-71px] z-0 h-[1582px] w-[77px] origin-center rotate-90 rounded-br-[999px] bg-[rgba(0,72,160,0.4)] blur-[50px] pointer-events-none max-[640px]:hidden"
        aria-hidden
        data-node-id="1:598"
      />

      <div className="absolute top-[15.5px] right-[26px] z-10 pointer-events-none max-[640px]:top-3 max-[640px]:right-4">
        <PeopleWhiteMark />
      </div>

      <div
        className="absolute top-[81px] left-15 z-[2] box-border flex h-[624px] w-[min(1344px,calc(100%-clamp(3rem,8vw,5rem)))] flex-col pr-[clamp(1.5rem,4vw,3rem)] max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:right-auto max-[640px]:m-0 max-[640px]:h-auto max-[640px]:min-h-0 max-[640px]:w-full max-[640px]:max-w-none max-[640px]:px-4 max-[640px]:pr-4 max-[640px]:pt-[clamp(24px,6vw,81px)] max-[640px]:pb-5"
        data-node-id="1:599"
      >
        <motion.div
          className="h-[234px] w-full max-w-[408px] flex-[0_0_234px] max-[640px]:!h-auto max-[640px]:!min-h-0 max-[640px]:max-w-[min(408px,95vw)] max-[640px]:!flex-none"
          data-node-id="1:601"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <h2
            className="m-0 font-industrial text-[clamp(52px,7vw,87px)] leading-[0.9] font-normal tracking-normal uppercase max-[640px]:text-[clamp(32px,11vw,87px)] max-[640px]:leading-[clamp(28px,10vw,78px)]"
            data-node-id="1:602"
          >
            <motion.span
              className="flex flex-row items-baseline gap-3 whitespace-nowrap text-white"
              variants={headingLineDown}
            >
              <span className="shrink-0">PEOPLE.</span>
            </motion.span>
            <motion.span
              className="flex flex-row items-baseline gap-3 whitespace-nowrap text-white"
              variants={headingLineDown}
            >
              <span className="shrink-0">PASSION.</span>
            </motion.span>
            <motion.span
              className="block whitespace-nowrap bg-[linear-gradient(180deg,#101010_0%,#101010_38%,rgba(16,16,16,0.4)_68%,rgba(16,16,16,0)_100%)] bg-clip-text text-[#101010] [-webkit-text-fill-color:transparent]"
              variants={headingLineDown}
            >
              POSSIBILITIES.
            </motion.span>
          </h2>
        </motion.div>

        <div
          className="flex h-[clamp(300px,38vw,390px)] flex-[0_0_auto] flex-row items-start gap-[clamp(1rem,3vw,4rem)] max-[640px]:flex-col max-[640px]:h-auto max-[640px]:w-full max-[640px]:gap-4"
          data-node-id="1:604"
        >
          <div className="relative flex h-[clamp(300px,38vw,390px)] w-[clamp(480px,62vw,792px)] flex-[0_0_auto] items-stretch gap-[clamp(2px,0.4vw,8px)] max-[640px]:h-auto max-[640px]:w-full max-[640px]:max-w-none max-[640px]:flex-none">
            {TEAM_PHOTOS.map((photo, index) => (
              <motion.div
                key={photo.src}
                className={`group relative h-[clamp(300px,38vw,390px)] w-[clamp(72px,9.5vw,126px)] flex-[0_0_clamp(72px,9.5vw,126px)] cursor-pointer overflow-hidden max-[640px]:aspect-[126/500] max-[640px]:h-auto max-[640px]:min-w-0 max-[640px]:flex-1 max-[640px]:w-auto ${
                  photo.bordered ? 'box-border border-r border-ink/10 pr-px' : ''
                }`}
                data-node-id={`1:${606 + index}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    className="absolute max-w-none object-cover grayscale brightness-[0.85] transition-none group-hover:grayscale-0 group-hover:brightness-100 group-focus-within:grayscale-0 group-focus-within:brightness-100"
                    src={photo.colorSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: photo.crop.width,
                      height: photo.crop.height,
                      left: photo.crop.left,
                      top: photo.crop.top,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="box-border flex h-[clamp(300px,38vw,390px)] min-w-0 flex-[0_1_488px] flex-col items-stretch pt-6 pr-[clamp(0.5rem,2vw,2rem)] max-[640px]:!h-auto max-[640px]:!min-w-0 max-[640px]:w-full max-[640px]:max-w-none max-[640px]:flex-none max-[640px]:pt-0 max-[640px]:pr-0"
            data-node-id="1:625"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
          >
            <p className="m-0 w-full font-clash text-2xl leading-[30px] font-medium text-black max-[640px]:text-lg max-[640px]:leading-7" data-node-id="1:626">
              We believe great technology starts with great people. Our team of
              thinkers, builders, and problem solvers bring together diverse
              perspectives and deep expertise to create solutions that make a
              difference. Together, we turn ideas into impact.
            </p>
            <motion.a
              href="#contact"
              className="mt-4 inline-flex self-start items-center justify-center gap-3 rounded-[18px] border border-primary bg-transparent px-4 py-2 font-clash text-lg leading-none font-medium text-primary no-underline whitespace-nowrap transition-colors duration-[0.45s] ease-in-out hover:bg-primary hover:text-white max-[640px]:mt-3"
              data-node-id="1:627"
              whileHover={canHover ? { scale: 1.05 } : undefined}
              whileTap={{ scale: 0.98 }}
            >
              Know More
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
