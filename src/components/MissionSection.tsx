import { motion } from 'framer-motion';
import { DesktopBigHeading, fadeInLeft, fadeInRight, scaleIn, viewportOnce } from './animations';
import { MissionDelphicMark } from './MissionDelphicMark';

export function MissionSection() {
  return (
    <section
      className="frame mx-15 w-auto min-h-[777px] border-b border-ink/60 pt-32 pb-[129px] max-[640px]:min-h-0 max-[640px]:mx-0 max-[640px]:px-4 max-[640px]:py-8 max-[640px]:pb-4 max-[640px]:py-6"
      id="about"
      data-node-id="1:572"
    >
        <div
          className="grid min-h-[520px] max-w-none grid-cols-12 gap-x-12 m-0 max-[640px]:grid-cols-1 max-[640px]:gap-y-6 max-[640px]:min-h-0 max-[640px]:px-0 max-[640px]:gap-y-5"
        data-node-id="1:573"
      >
        <div
          className="col-span-4 max-w-[416px] pt-[41px] max-[640px]:col-span-full max-[640px]:max-w-none max-[640px]:p-0"
          data-node-id="1:574"
        >
          <motion.p
            className="section-label"
            data-node-id="1:577"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInLeft}
          >
            OUR MISSION
          </motion.p>

          <motion.h2
            className="display-heading home-section-heading m-0 mb-3 text-[64px] leading-[60px] tracking-[-2px] text-[#101010] max-[640px]:text-[42px] max-[400px]:text-[34px]"
            data-node-id="1:580"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInRight}
          >
            <span className="block leading-[inherit]">DELIVERING</span>
            <span className="block leading-[inherit]">INNOVATION.</span>
            <span className="block leading-[inherit]">BUILDING TRUST.</span>
            <span className="block leading-[inherit]">
              CREATING <span className="!inline text-[#0048a0]">VALUE.</span>
            </span>
          </motion.h2>

          <motion.p
            className="body-text m-0 max-w-[384px] pr-8 max-[640px]:max-w-none max-[640px]:pr-0"
            data-node-id="1:582"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInLeft}
          >
            At Delphic Global, our mission is simple - empower businesses with
            intelligent technology solutions that solve real problems and unlock
            new opportunities. We combine deep expertise with a client-first
            mindset to deliver excellence at every step.
          </motion.p>
        </div>

        <div
          className="col-span-4 col-start-5 flex w-full items-center justify-center max-[640px]:col-span-full max-[640px]:col-start-auto max-[640px]:max-w-none max-[640px]:p-0"
          data-node-id="1:583"
        >
          <motion.div
            className="relative mx-auto w-full max-w-[416px] aspect-[4/5] overflow-hidden border border-[#0048a0] bg-[#d4d7d8] shadow-[0_4px_4px_rgba(0,0,0,0.25)] max-[640px]:max-w-full max-[640px]:aspect-square max-[640px]:aspect-[5/4] max-[400px]:aspect-[3/2]"
            role="img"
            aria-label="Global technology illustration"
            data-node-id="1:585"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={scaleIn}
          >
            <div className="absolute inset-0 z-[1] flex items-center justify-center overflow-hidden p-[6%] max-[640px]:p-[5%]" aria-hidden>
              <img
                className="block h-full w-full max-h-full max-w-full origin-center object-contain will-change-transform animate-mission-globe-rotate motion-reduce:animate-none"
                src="/assets/mission/mission-globe.png"
                alt=""
                width={416}
                height={520}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute inset-0 z-[2] bg-white/20 pointer-events-none" aria-hidden />
            <div className="absolute inset-0 z-[3] bg-white [mix-blend-mode:saturation] pointer-events-none" aria-hidden />
          </motion.div>
        </div>

        <div
          className="relative col-span-4 col-start-9 flex min-h-[520px] flex-col items-end pt-12 pb-[376px] max-[640px]:hidden"
          data-node-id="1:586"
        >
          <MissionDelphicMark className="absolute top-0 right-0 origin-top-right min-[641px]:max-[1439px]:scale-[0.88] min-[1440px]:right-0" />
          <DesktopBigHeading
            className="absolute right-0 bottom-[-53.5px] m-0 flex w-[445px] flex-col items-end gap-6 pointer-events-none select-none max-[640px]:hidden"
            data-node-id="1:587"
          >
            <span
              className="big-heading-outline w-[215px] whitespace-nowrap text-right text-[157px] leading-[157px] min-[641px]:max-[1439px]:w-auto min-[641px]:max-[1439px]:text-[clamp(52px,7vw,100px)] min-[641px]:max-[1439px]:leading-[0.85] min-[1440px]:text-[157px] min-[1440px]:leading-[157px] max-[640px]:w-auto max-[640px]:text-[72px] max-[400px]:text-[56px]"
              data-node-id="1:588"
            >
              OUR
            </span>
            <span
              className="big-heading-outline w-full whitespace-nowrap text-right text-[157px] leading-[157px] min-[641px]:max-[1439px]:text-[clamp(52px,7vw,100px)] min-[641px]:max-[1439px]:leading-[0.85] min-[1440px]:text-[157px] min-[1440px]:leading-[157px] max-[640px]:text-[72px] max-[400px]:text-[56px]"
              data-node-id="1:589"
            >
              MISSION
            </span>
          </DesktopBigHeading>
        </div>
      </div>
    </section>
  );
}
