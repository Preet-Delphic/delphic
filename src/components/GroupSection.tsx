import { motion } from 'framer-motion';
import { assets } from '../assets';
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
      className="frame mx-0 box-border h-[710px] max-w-none overflow-hidden bg-white max-[640px]:h-auto max-[640px]:min-h-0 max-[640px]:pb-6 max-[640px]:overflow-visible"
      data-node-id="1:1482"
    >
      <div className="relative z-[1] h-full w-full" data-node-id="1:1484">
        {/* Background video */}
        <video
          className="absolute top-1/2 left-[100px] z-0 h-auto w-[710px] origin-center -translate-y-1/2 rotate-90 pointer-events-none opacity-10 max-[640px]:hidden"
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
          className="absolute top-[80.27px] left-15 z-[2] h-[508px] w-[min(1182px,calc(100%-clamp(200px,22vw,300px)))] max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:mx-4 max-[640px]:mt-8 max-[640px]:mb-6 max-[640px]:h-auto max-[640px]:w-auto max-[640px]:box-border max-[640px]:pt-0"
          data-node-id="1:1486"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div
            className="absolute top-0 left-0 z-[2] w-[306px] max-w-full min-[641px]:max-[1366px]:left-[-44px] min-[641px]:max-[1366px]:w-[286px] max-[640px]:relative max-[640px]:mb-4 max-[640px]:w-full"
            data-node-id="1:1493"
            variants={fadeUp}
          >
            <motion.p className="section-label" data-node-id="1:1495" variants={fadeInLeft}>
              Part Of Gulati Groups
            </motion.p>
            <motion.h2
              className="display-heading home-section-heading mt-3 mr-0 mb-0 ml-0 text-[79px] leading-[73px] tracking-[-2px] text-[#101010] max-[1280px]:text-[clamp(48px,5.5vw,79px)] max-[1280px]:leading-[1.02] min-[641px]:max-[1366px]:mt-[18px] min-[641px]:max-[1366px]:text-[60px] min-[641px]:max-[1366px]:leading-[56px] min-[641px]:max-[1366px]:tracking-[1.6px] max-[640px]:mt-2 max-[640px]:text-[clamp(32px,8vw,48px)] max-[600px]:text-[36px]"
              data-node-id="1:1496"
              variants={fadeInRight}
            >
              <span className="block leading-[inherit]">ONE GROUP</span>
              <span className="block leading-[inherit]">MANY</span>
              <span className="relative block leading-[inherit] text-primary">STRENGTH.</span>
            </motion.h2>
            <motion.p
              className="body-text mt-3 mr-0 mb-0 ml-0 max-w-[306px] max-[640px]:max-w-none min-[641px]:max-[1366px]:mt-[18px] min-[641px]:max-[1366px]:max-w-[286px] min-[641px]:max-[1366px]:text-[15px] min-[641px]:max-[1366px]:leading-[18px] min-[641px]:max-[1366px]:tracking-[1px]"
              data-node-id="1:1499"
              variants={fadeInLeft}
            >
              United by a shared vision and driven by excellence, our group
              companies work together to create lasting impact.
            </motion.p>
          </motion.div>

          <motion.div
            className="absolute top-1/2 left-[clamp(240px,30vw,380px)] z-[2] flex h-auto w-[min(780px,calc(100%-clamp(260px,30vw,400px)))] -translate-y-1/2 items-center justify-center min-[1440px]:left-[clamp(300px,28vw,420px)] min-[1440px]:w-[min(860px,calc(100%-clamp(300px,28vw,440px)))] max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:w-full max-[640px]:translate-y-0"
            data-node-id="1:1500"
            variants={fadeUp}
          >
            <div className="relative ml-[clamp(20px,4vw,80px)] w-full max-[640px]:ml-0 max-[640px]:mx-auto">
              {/* Behind half curves */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none max-[640px]:hidden" aria-hidden>
                <svg width="700" height="560" viewBox="0 0 700 560" fill="none" className="w-[clamp(480px,52vw,700px)] h-auto min-[1440px]:w-[760px]">
                  <path d="M350 30 A270 250 0 0 0 350 530" stroke="rgba(10,31,92,0.08)" strokeWidth="1" fill="none" />
                  <path d="M350 70 A230 210 0 0 0 350 490" stroke="rgba(10,31,92,0.055)" strokeWidth="1" fill="none" />
                  <path d="M350 110 A190 170 0 0 0 350 450" stroke="rgba(10,31,92,0.035)" strokeWidth="1" fill="none" />
                  <path d="M350 30 A270 250 0 0 1 350 530" stroke="rgba(10,31,92,0.08)" strokeWidth="1" fill="none" />
                  <path d="M350 70 A230 210 0 0 1 350 490" stroke="rgba(10,31,92,0.055)" strokeWidth="1" fill="none" />
                  <path d="M350 110 A190 170 0 0 1 350 450" stroke="rgba(10,31,92,0.035)" strokeWidth="1" fill="none" />
                </svg>
              </div>

              {/* Desktop layout - horizontal */}
              <div className="relative z-[1] flex items-center justify-center gap-0 max-[640px]:hidden">
                {/* Left side cards */}
                <div className="flex shrink-0 flex-col gap-[16px]">
                  <div className="flex h-[82px] w-[190px] items-center justify-center gap-3 rounded-[12px] border border-[#E0E0D8] bg-white px-4 py-3 shadow-[0_1px_8px_rgba(0,72,160,0.06)] min-[641px]:max-[1439px]:h-[70px] min-[641px]:max-[1439px]:w-[160px]">
                    <img src={assets.group.zklyrera} alt="Zklyrera Spirits" className="h-[52px] w-auto object-contain min-[641px]:max-[1439px]:h-[44px]" loading="lazy" decoding="async" />
                  </div>
                  <div className="flex h-[82px] w-[190px] items-center justify-center gap-3 rounded-[12px] border border-[#E0E0D8] bg-white px-4 py-3 shadow-[0_1px_8px_rgba(0,72,160,0.06)] min-[641px]:max-[1439px]:h-[70px] min-[641px]:max-[1439px]:w-[160px]">
                    <img src={assets.group.ziglaria} alt="Ziglaria International School" className="h-[52px] w-auto object-contain min-[641px]:max-[1439px]:h-[44px]" loading="lazy" decoding="async" />
                  </div>
                </div>

                {/* Left connecting lines + dots */}
                <div className="relative flex h-[180px] w-[clamp(40px,5vw,70px)] shrink-0 flex-col items-center justify-center min-[641px]:max-[1439px]:w-[clamp(28px,4vw,50px)]">
                  <div className="absolute top-[25%] left-0 right-0 h-[2px] bg-[#0A1F5C] opacity-25" />
                  <div className="absolute top-[75%] left-0 right-0 h-[2px] bg-[#0A1F5C] opacity-25" />
                  <div className="absolute top-[25%] right-0 h-[8px] w-[8px] -translate-y-1/2 rounded-full bg-[#0048A0]" />
                  <div className="absolute top-[75%] right-0 h-[8px] w-[8px] -translate-y-1/2 rounded-full bg-[#0048A0]" />
                </div>

                {/* Center card */}
                <div className="flex w-[226px] min-h-[446px] shrink-0 flex-col items-center justify-between rounded-[20px] border border-[#0048A0] bg-white px-[36px] pt-6 pb-6 shadow-[0_4px_20px_rgba(0,72,160,0.08)] min-[641px]:max-[1439px]:w-[190px] min-[641px]:max-[1439px]:min-h-[380px] min-[641px]:max-[1439px]:px-6 min-[641px]:max-[1439px]:pt-5 min-[641px]:max-[1439px]:pb-5">
                  <img src={assets.group.delphicWordmark} alt="Delphic" className="mb-3 h-[36px] w-auto object-contain min-[641px]:max-[1439px]:h-[28px]" loading="lazy" decoding="async" />
                  <img src={assets.group.gulatiUpperFrame} alt="" className="mb-2 h-[50px] w-auto object-contain min-[641px]:max-[1439px]:h-[38px]" loading="lazy" decoding="async" />
                  <img src={assets.group.gulatiBottomFrame} alt="" className="mb-3 h-[50px] w-auto object-contain min-[641px]:max-[1439px]:h-[38px]" loading="lazy" decoding="async" />
                  <img src={assets.group.giFlower} alt="Gulati Industries" className="mb-3 h-[80px] w-auto object-contain min-[641px]:max-[1439px]:h-[60px]" loading="lazy" decoding="async" />
                  <span className="font-[Poppins,sans-serif] text-[26px] font-bold leading-[16px] tracking-[0px] text-[#1C3423] text-center capitalize min-[641px]:max-[1439px]:text-[20px]">
                    Gulati<br/><span className="mt-3 inline-block">Industries</span>
                  </span>
                </div>

                {/* Right connecting lines + dots */}
                <div className="relative flex h-[180px] w-[clamp(40px,5vw,70px)] shrink-0 flex-col items-center justify-center min-[641px]:max-[1439px]:w-[clamp(28px,4vw,50px)]">
                  <div className="absolute top-[25%] left-0 right-0 h-[2px] bg-[#0A1F5C] opacity-25" />
                  <div className="absolute top-[75%] left-0 right-0 h-[2px] bg-[#0A1F5C] opacity-25" />
                  <div className="absolute top-[25%] left-0 h-[8px] w-[8px] -translate-y-1/2 rounded-full bg-[#0048A0]" />
                  <div className="absolute top-[75%] left-0 h-[8px] w-[8px] -translate-y-1/2 rounded-full bg-[#0048A0]" />
                </div>

                {/* Right side cards */}
                <div className="flex shrink-0 flex-col gap-[16px]">
                  <div className="flex h-[82px] w-[190px] items-center justify-center gap-3 rounded-[12px] border border-[#E0E0D8] bg-white px-4 py-3 shadow-[0_1px_8px_rgba(0,72,160,0.06)] min-[641px]:max-[1439px]:h-[70px] min-[641px]:max-[1439px]:w-[160px]">
                    <img src={assets.group.zephyr} alt="Zephyr" className="h-[52px] w-auto object-contain min-[641px]:max-[1439px]:h-[44px]" loading="lazy" decoding="async" />
                  </div>
                  <div className="flex h-[82px] w-[190px] items-center justify-center gap-3 rounded-[12px] border border-[#E0E0D8] bg-white px-4 py-3 shadow-[0_1px_8px_rgba(0,72,160,0.06)] min-[641px]:max-[1439px]:h-[70px] min-[641px]:max-[1439px]:w-[160px]">
                    <img src={assets.group.acconcy} alt="Acconcy" className="h-[52px] w-auto object-contain min-[641px]:max-[1439px]:h-[44px]" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>

              {/* Mobile layout - vertical stack */}
              <div className="relative z-[1] hidden flex-col items-center gap-4 max-[640px]:flex">
                <div className="flex w-[200px] min-h-[320px] flex-col items-center justify-between rounded-[20px] border border-[#0048A0] bg-white px-6 pt-5 pb-5 shadow-[0_4px_20px_rgba(0,72,160,0.08)]">
                  <img src={assets.group.delphicWordmark} alt="Delphic" className="mb-2 h-[24px] w-auto object-contain" loading="lazy" decoding="async" />
                  <img src={assets.group.gulatiUpperFrame} alt="" className="mb-1 h-[32px] w-auto object-contain" loading="lazy" decoding="async" />
                  <img src={assets.group.gulatiBottomFrame} alt="" className="mb-2 h-[32px] w-auto object-contain" loading="lazy" decoding="async" />
                  <img src={assets.group.giFlower} alt="Gulati Industries" className="mb-2 h-[56px] w-auto object-contain" loading="lazy" decoding="async" />
                  <span className="font-[Poppins,sans-serif] text-[18px] font-bold leading-[16px] text-[#1C3423] text-center capitalize">
                    Gulati<br/><span className="mt-2 inline-block">Industries</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 w-full max-w-[320px]">
                  <div className="flex h-[64px] items-center justify-center rounded-[10px] border border-[#E0E0D8] bg-white px-3 py-2 shadow-[0_1px_6px_rgba(0,72,160,0.06)]">
                    <img src={assets.group.zklyrera} alt="Zklyrera Spirits" className="h-[40px] w-auto object-contain" loading="lazy" decoding="async" />
                  </div>
                  <div className="flex h-[64px] items-center justify-center rounded-[10px] border border-[#E0E0D8] bg-white px-3 py-2 shadow-[0_1px_6px_rgba(0,72,160,0.06)]">
                    <img src={assets.group.zephyr} alt="Zephyr" className="h-[40px] w-auto object-contain" loading="lazy" decoding="async" />
                  </div>
                  <div className="flex h-[64px] items-center justify-center rounded-[10px] border border-[#E0E0D8] bg-white px-3 py-2 shadow-[0_1px_6px_rgba(0,72,160,0.06)]">
                    <img src={assets.group.ziglaria} alt="Ziglaria International School" className="h-[40px] w-auto object-contain" loading="lazy" decoding="async" />
                  </div>
                  <div className="flex h-[64px] items-center justify-center rounded-[10px] border border-[#E0E0D8] bg-white px-3 py-2 shadow-[0_1px_6px_rgba(0,72,160,0.06)]">
                    <img src={assets.group.acconcy} alt="Acconcy" className="h-[40px] w-auto object-contain" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div
          className="absolute top-[508px] left-15 z-[4] pointer-events-none min-[641px]:max-[1366px]:top-[506px] min-[641px]:max-[1366px]:left-4 max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:mt-8"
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
        className="absolute top-0 right-0 bottom-0 z-[5] flex h-auto w-[clamp(140px,12vw,168px)] items-center justify-center bg-primary pointer-events-none max-[600px]:hidden"
        data-node-id="1:1483"
      >
        <motion.p
          className="absolute inset-0 m-0 flex items-center justify-center pointer-events-none max-[640px]:hidden"
          aria-hidden
          data-node-id="1:1616"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="inline-block -rotate-90 font-industrial text-[112px] leading-[0.82] font-normal tracking-[2px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.5px_#ffffff] [paint-order:stroke_fill] max-[1280px]:text-[80px]">
            Group Network
          </span>
        </motion.p>
      </div>
    </section>
  );
}
