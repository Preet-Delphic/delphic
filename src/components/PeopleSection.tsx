import { motion } from 'framer-motion';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import { HorizontalScroll } from './HorizontalScroll';
import {
  headingLineDown,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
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
  return (
    <section
      className="frame mx-0 box-border h-[818px] max-w-none overflow-hidden border-b border-white/20 bg-white max-[1024px]:h-auto max-[1024px]:min-h-0 max-[1024px]:overflow-visible"
      data-node-id="1:595"
    >
      <div
        className="absolute top-[-10.5px] left-0 z-[1] h-[242px] w-full bg-primary pointer-events-none max-[1024px]:h-28"
        aria-hidden
        data-node-id="1:597"
      />
      <div
        className="absolute top-[705px] left-0 z-[1] h-[161px] w-full bg-primary pointer-events-none max-[1200px]:hidden"
        aria-hidden
        data-node-id="1:596"
      />
      <div
        className="absolute top-[835.5px] left-[-71px] z-0 h-[1582px] w-[77px] origin-center rotate-90 rounded-br-[999px] bg-[rgba(0,72,160,0.4)] blur-[50px] pointer-events-none max-[768px]:hidden"
        aria-hidden
        data-node-id="1:598"
      />

      <div className="absolute top-[15.5px] right-[26px] z-10 pointer-events-none max-[900px]:top-3 max-[900px]:right-4">
        <PeopleWhiteMark />
      </div>

      <div
        className="absolute top-[81px] left-15 z-[2] box-border flex h-[624px] w-[min(1344px,calc(100%-50px))] flex-col max-[1200px]:relative max-[1200px]:top-auto max-[1200px]:left-auto max-[1200px]:right-auto max-[1200px]:m-0 max-[1200px]:h-auto max-[1200px]:min-h-0 max-[1200px]:w-full max-[1200px]:max-w-none max-[1200px]:px-[25px] max-[1200px]:pt-[81px] max-[1200px]:pb-[113px] max-[1024px]:gap-4 max-[1024px]:px-4 max-[1024px]:pt-10 max-[1024px]:pb-6"
        data-node-id="1:599"
      >
        <motion.div
          className="h-[234px] w-full max-w-[408px] flex-[0_0_234px] max-[1024px]:h-auto max-[1024px]:min-h-0 max-[1024px]:max-w-none max-[1024px]:flex-none"
          data-node-id="1:601"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <h2
            className="m-0 font-industrial text-[87px] leading-[78px] font-normal tracking-normal uppercase max-[1024px]:text-[clamp(40px,9vw,64px)] max-[1024px]:leading-[0.95]"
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
          className="flex h-[390px] flex-[0_0_390px] flex-row items-start gap-16 max-[1344px]:gap-12 max-[1200px]:h-auto max-[1200px]:flex-none max-[1024px]:flex-col max-[1024px]:gap-5"
          data-node-id="1:604"
        >
          <HorizontalScroll className="relative flex h-[390px] w-[792px] flex-[0_0_792px] items-stretch gap-2 max-[1344px]:w-auto max-[1344px]:min-w-0 max-[1344px]:max-w-[792px] max-[1344px]:flex-[1_1_auto] max-[1200px]:w-full max-[1200px]:max-w-[792px] max-[1024px]:h-[260px] max-[1024px]:w-full max-[1024px]:flex-[0_0_auto]">
            {TEAM_PHOTOS.map((photo, index) => (
              <motion.div
                key={photo.src}
                className={`group relative h-[390px] w-[126px] flex-[0_0_126px] cursor-pointer overflow-hidden max-[1024px]:h-[260px] max-[1024px]:w-[100px] max-[1024px]:flex-[0_0_100px] max-[1024px]:shrink-0 max-[1024px]:snap-start ${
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
          </HorizontalScroll>

          <motion.div
            className="box-border flex h-[390px] w-[488px] flex-[0_0_488px] flex-col items-stretch pt-6 max-[1344px]:w-auto max-[1344px]:min-w-[280px] max-[1344px]:flex-[1_1_488px] max-[1200px]:h-auto max-[1200px]:min-h-0 max-[1200px]:w-full max-[1200px]:max-w-[488px] max-[1024px]:pt-0"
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
              className="mt-4 inline-flex self-start items-center justify-center gap-3 rounded-[18px] border border-primary bg-transparent px-4 py-2 font-clash text-lg leading-none font-medium text-primary no-underline whitespace-nowrap transition-colors duration-[0.45s] ease-in-out hover:bg-primary hover:text-white max-[1024px]:mt-3"
              data-node-id="1:627"
              whileHover={{ scale: 1.05 }}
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
