import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, scaleIn, viewportOnce } from './animations';
import { MissionDelphicMark } from './MissionDelphicMark';

export function MissionSection() {
  return (
    <section
      className="frame mx-15 w-auto min-h-[777px] border-b border-ink/60 pt-32 pb-[129px] max-[1024px]:min-h-0 max-[1024px]:py-12 max-[1024px]:pb-8 max-[768px]:mx-6 max-[640px]:py-10 max-[400px]:mx-4"
      id="about"
      data-node-id="1:572"
    >
        <div
          className="grid min-h-[520px] max-w-none grid-cols-12 gap-x-12 m-0 max-[1024px]:grid-cols-1 max-[1024px]:gap-y-12 max-[1024px]:px-6 max-[640px]:px-0 max-[640px]:gap-y-10"
        data-node-id="1:573"
      >
        <div
          className="col-span-4 max-w-[416px] pt-[41px] max-[1024px]:col-span-full max-[1024px]:max-w-none max-[1024px]:p-0"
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
            className="m-0 mb-3 font-industrial text-[64px] leading-[60px] font-normal tracking-[-2px] text-[#101010] uppercase max-[640px]:text-[42px] max-[640px]:leading-[1.1] max-[400px]:text-[34px]"
            data-node-id="1:580"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInRight}
          >
            <span className="block">DELIVERING</span>
            <span className="block">INNOVATION.</span>
            <span className="block">BUILDING TRUST.</span>
            <span className="block">
              CREATING <span className="!inline text-[#0048a0]">VALUE.</span>
            </span>
          </motion.h2>

          <motion.p
            className="m-0 max-w-[384px] pr-8 font-clash text-base leading-[22.75px] font-medium text-[rgba(16,16,16,0.7)] max-[640px]:max-w-none max-[640px]:pr-0"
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
          className="col-span-4 col-start-5 flex items-center justify-center max-[1024px]:col-span-full max-[1024px]:col-start-auto max-[1024px]:max-w-none max-[1024px]:p-0"
          data-node-id="1:583"
        >
          <motion.div
            className="relative w-full max-w-[416px] aspect-[4/5] overflow-hidden border border-[#0048a0] bg-[#d4d7d8] shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
            role="img"
            aria-label="Global technology illustration"
            data-node-id="1:585"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={scaleIn}
          >
            <div className="absolute inset-0 z-[1] flex items-center justify-center overflow-hidden" aria-hidden>
              <img
                className="block h-[88%] w-[88%] max-w-none origin-center object-contain will-change-transform animate-mission-globe-rotate motion-reduce:animate-none"
                src="/assets/mission/mission-globe.png"
                alt=""
                width={416}
                height={520}
              />
            </div>
            <div className="absolute inset-0 z-[2] bg-white/20 pointer-events-none" aria-hidden />
            <div className="absolute inset-0 z-[3] bg-white [mix-blend-mode:saturation] pointer-events-none" aria-hidden />
          </motion.div>
        </div>

        <div
          className="relative col-span-4 col-start-9 flex min-h-[520px] flex-col items-end pt-12 pb-[376px] max-[1024px]:col-span-full max-[1024px]:col-start-auto max-[1024px]:min-h-[280px] max-[1024px]:max-w-none max-[1024px]:items-center max-[1024px]:p-0 max-[640px]:min-h-[220px]"
          data-node-id="1:586"
        >
          <MissionDelphicMark className="absolute top-[0.5px] right-[296px] max-[1200px]:right-[120px] max-[1024px]:relative max-[1024px]:top-auto max-[1024px]:right-auto max-[1024px]:mb-6 max-[768px]:hidden" />
          <div
            className="absolute right-[-16px] bottom-[-53.5px] m-0 flex w-[445px] flex-col items-end gap-6 pointer-events-none select-none max-[1200px]:w-[min(445px,100%)] max-[1024px]:relative max-[1024px]:right-auto max-[1024px]:bottom-auto max-[1024px]:items-center max-[768px]:hidden"
            data-node-id="1:587"
          >
            <span
              className="w-[215px] font-industrial text-[180px] leading-[144px] font-normal whitespace-nowrap text-transparent text-right uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_#0048a0] [paint-order:stroke_fill] max-[1200px]:text-[120px] max-[1200px]:leading-[0.8] max-[1024px]:w-auto max-[640px]:text-[72px] max-[400px]:text-[56px]"
              data-node-id="1:588"
            >
              OUR
            </span>
            <span
              className="w-full font-industrial text-[180px] leading-[144px] font-normal whitespace-nowrap text-transparent text-right uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_#0048a0] [paint-order:stroke_fill] max-[1200px]:text-[120px] max-[1200px]:leading-[0.8] max-[640px]:text-[72px] max-[400px]:text-[56px]"
              data-node-id="1:589"
            >
              MISSION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
