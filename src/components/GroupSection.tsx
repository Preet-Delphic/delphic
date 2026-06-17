import { motion } from 'framer-motion';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  fadeInLeft,
  fadeInRight,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from './animations';

export function GroupSection() {
  return (
    <section
      className="frame mx-0 box-border h-[710px] max-w-none overflow-hidden bg-white max-[1024px]:h-auto max-[1024px]:min-h-0 max-[1024px]:pb-6 max-[768px]:overflow-visible"
      data-node-id="1:1482"
    >
      <div className="relative z-[1] h-full w-full" data-node-id="1:1484">
        {/* Background video */}
        <video
          className="absolute top-1/2 left-[100px] z-0 h-auto w-[710px] origin-center -translate-y-1/2 rotate-90 pointer-events-none opacity-10 max-[768px]:hidden"
          src="/assets/hero/hero2-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
        />
        {/* Light overlay so content stays readable */}
        <div className="hidden" aria-hidden />

        <motion.div
          className="absolute top-[80.27px] left-15 z-[2] h-[508px] w-[min(1182px,calc(100%-288px))] max-[1280px]:w-[calc(100%-288px)] max-[1024px]:relative max-[1024px]:top-auto max-[1024px]:left-auto max-[1024px]:mx-4 max-[1024px]:mt-8 max-[1024px]:mb-6 max-[1024px]:h-auto max-[1024px]:w-auto max-[1024px]:box-border max-[1024px]:pt-0 max-[640px]:mx-4"
          data-node-id="1:1486"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div
            className="absolute top-0 left-0 z-[2] w-[306px] max-w-full min-[1025px]:max-[1366px]:left-[-44px] min-[1025px]:max-[1366px]:w-[286px] max-[1024px]:relative max-[1024px]:mb-4 max-[1024px]:w-full"
            data-node-id="1:1493"
            variants={fadeUp}
          >
            <motion.p className="section-label" data-node-id="1:1495" variants={fadeInLeft}>
              Part Of Gulati Groups
            </motion.p>
            <motion.h2
              className="mt-3 mr-0 mb-0 ml-0 font-industrial text-[79px] leading-[73px] font-normal tracking-[-2px] text-[#101010] uppercase max-[1280px]:text-[clamp(48px,5.5vw,79px)] max-[1280px]:leading-[1.02] min-[1025px]:max-[1366px]:mt-[18px] min-[1025px]:max-[1366px]:text-[60px] min-[1025px]:max-[1366px]:leading-[56px] min-[1025px]:max-[1366px]:tracking-[1.6px] max-[1024px]:mt-2 max-[1024px]:text-[clamp(32px,8vw,48px)] max-[1024px]:leading-[1.02] max-[600px]:text-[36px]"
              data-node-id="1:1496"
              variants={fadeInRight}
            >
              <span className="block">ONE GROUP</span>
              <span className="block">MANY</span>
              <span className="relative block text-primary">STRENGTH.</span>
            </motion.h2>
            <motion.p
              className="mt-3 mr-0 mb-0 ml-0 max-w-[306px] font-clash text-base leading-snug font-medium text-ink/70 max-[1024px]:mt-2 max-[1024px]:max-w-none min-[1025px]:max-[1366px]:mt-[18px] min-[1025px]:max-[1366px]:max-w-[286px] min-[1025px]:max-[1366px]:text-[15px] min-[1025px]:max-[1366px]:leading-4 min-[1025px]:max-[1366px]:tracking-[1px]"
              data-node-id="1:1499"
              variants={fadeInLeft}
            >
              United by a shared vision and driven by excellence, our group
              companies work together to create lasting impact.
            </motion.p>
          </motion.div>

          <motion.div
            className="absolute top-1/2 left-[380px] z-[2] flex h-auto w-[720px] -translate-y-1/2 items-center justify-center max-[1280px]:left-[320px] max-[1280px]:w-[calc(100%-380px)] max-[1024px]:relative max-[1024px]:top-auto max-[1024px]:left-auto max-[1024px]:w-full max-[1024px]:translate-y-0"
            data-node-id="1:1500"
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="/assets/hero/Container.png"
              alt="Group Network"
              className="block h-auto w-full max-w-[min(100%,520px)] object-contain ml-[250px] max-[1024px]:ml-0 max-[1024px]:mx-auto max-[640px]:max-w-full"
            />
          </motion.div>
        </motion.div>

        <div
          className="absolute top-[508px] left-15 z-[4] pointer-events-none min-[1025px]:max-[1366px]:top-[506px] min-[1025px]:max-[1366px]:left-4 max-[1024px]:relative max-[1024px]:top-auto max-[1024px]:left-auto max-[1024px]:mt-8"
          data-node-id="1:1610"
        >
          <PeopleWhiteMark
            sizeClassName="grid h-[120px] w-[120px] shrink-0 grid-cols-2 grid-rows-2 gap-[5px]"
            quadClassName="bg-primary rounded-bl-full"
          />
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 z-[3] h-10 w-full bg-primary pointer-events-none"
          aria-hidden
          data-node-id="1:1617"
        />
      </div>

      <div
        className="absolute top-0 right-0 bottom-0 z-[5] flex h-auto w-[168px] items-center justify-center overflow-hidden bg-primary pointer-events-none max-[600px]:hidden"
        data-node-id="1:1483"
      >
        <p
          className="absolute inset-0 m-0 flex items-center justify-center pointer-events-none max-[1024px]:hidden"
          aria-hidden
          data-node-id="1:1616"
        >
          <span className="inline-block -rotate-90 font-industrial text-[112px] leading-[0.82] font-normal tracking-[2px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.5px_#ffffff] [paint-order:stroke_fill] max-[1280px]:text-[80px]">
            Group Network
          </span>
        </p>
      </div>
    </section>
  );
}
