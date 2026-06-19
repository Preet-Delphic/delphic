import { motion } from 'framer-motion';
import { Header } from './Header';
import { HeroSideScroll } from './HeroSideScroll';

export function Hero() {
  return (
    <section
      className="frame relative overflow-hidden border-b border-ink/60 bg-white h-[777px] min-[641px]:h-[100svh] min-[641px]:max-h-[100svh] max-[640px]:flex max-[640px]:h-[100dvh] max-[640px]:min-h-[100dvh] max-[640px]:flex-col max-[640px]:pb-4"
      id="home"
      data-node-id="1:529"
    >
      <Header variant="hero" />

      <HeroSideScroll />

      <div className="hidden" aria-hidden data-node-id="1:530" />

      <div
        className="absolute top-0 right-0 left-auto z-10 flex h-full w-[min(38vw,440px)] items-center justify-center pointer-events-none min-[1440px]:w-[min(40vw,580px)] max-[640px]:hidden"
        data-node-id="1:548"
      >
        <div className="h-full w-full flex-none scale-y-[-1] rotate-180">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                src="/assets/hero/building-source.png"
                alt=""
                width={578}
                height={899}
                className="absolute top-[-0.06%] left-[-56.65%] h-[115.96%] w-[300.29%] max-w-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute z-[5] flex flex-col items-center min-[641px]:top-[88px] min-[641px]:bottom-0 min-[641px]:left-[clamp(5.5rem,12vw,8.5rem)] min-[641px]:right-[min(40vw,460px)] min-[641px]:items-center min-[641px]:justify-start min-[641px]:pt-[clamp(1.25rem,4vh,3rem)] min-[641px]:w-auto min-[641px]:max-w-none min-[641px]:translate-x-[clamp(1.25rem,3.5vw,2.75rem)] min-[1440px]:left-[clamp(8rem,11vw,11rem)] min-[1440px]:right-[min(42vw,620px)] min-[1440px]:pt-[clamp(3rem,7vh,5rem)] min-[1440px]:translate-x-0 max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:mx-auto max-[640px]:flex max-[640px]:flex-1 max-[640px]:w-[calc(100%-24px)] max-[640px]:max-w-[756px] max-[640px]:translate-none max-[640px]:justify-center max-[640px]:pt-[4.5rem] max-[640px]:pb-2"
        data-node-id="1:531"
      >
        <div
          className="relative flex w-full max-w-[756px] shrink-0 items-center justify-center min-[641px]:max-w-full min-[641px]:h-auto min-[641px]:flex-nowrap min-[641px]:justify-center min-[641px]:gap-x-1.5 min-[641px]:gap-y-0 min-[641px]:overflow-visible min-[1440px]:gap-x-2 max-[640px]:h-auto max-[640px]:w-full max-[640px]:flex-col max-[640px]:items-center"
          data-node-id="1:532"
        >
          <div
            className="relative aspect-[496/251] h-auto w-[min(496px,100%)] shrink-0 min-[641px]:w-[min(420px,48vw)] min-[1440px]:w-[496px]"
            data-node-id="1:533"
          >
            <img
              src="/assets/hero/wordmark.png"
              alt="Delphic"
              width={496}
              height={251}
              className="absolute inset-0 h-full w-full max-w-none object-contain object-center pointer-events-none"
            />
          </div>

          <div
            className="relative z-[13] flex h-20 w-auto shrink-0 items-center justify-start px-8 translate-y-6.5 pointer-events-none before:content-[''] before:absolute before:top-0 before:left-0 before:-z-[1] before:h-full before:w-[min(800px,50vw)] before:rounded-[88px] before:border-[1.5px] before:border-[rgba(0,72,160,0.4)] before:bg-[rgba(235,243,255,0.5)] before:pointer-events-none min-[641px]:z-[9] min-[641px]:h-[75px] min-[641px]:translate-y-6.5 min-[641px]:px-4 min-[641px]:py-0 min-[641px]:before:top-0 min-[641px]:before:left-0 min-[641px]:before:h-[75px] min-[641px]:before:w-[min(320px,40vw)] min-[641px]:before:rounded-[88px] min-[641px]:before:border-[1px] min-[1440px]:px-8 min-[1440px]:before:w-[min(739px,48vw)] min-[1440px]:before:h-[75px] max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:mt-2 max-[640px]:h-auto max-[640px]:w-auto max-[640px]:translate-none max-[640px]:items-center max-[640px]:pl-0 max-[640px]:px-4 max-[640px]:before:w-full"
            data-node-id="1:534"
          >
            <p className="m-0 p-0 font-global text-[clamp(32px,4vh,60px)] leading-none font-semibold whitespace-nowrap text-[rgba(16,16,16,0.7)] [font-feature-settings:'ss01'_1] [font-synthesis:none] min-[641px]:text-[clamp(38px,5vh,60px)] min-[641px]:leading-none max-[640px]:text-center max-[640px]:text-[40px]">
              Global
            </p>
          </div>
        </div>

        <div
          className="flex w-full max-w-[542px] shrink-0 flex-col items-center gap-[clamp(1rem,2.5vh,3.5rem)] min-[1440px]:max-w-[600px] max-[640px]:gap-8"
          data-node-id="1:535"
        >
          <div
            className="flex w-full flex-col items-center gap-[clamp(0.75rem,2vh,2.25rem)]"
            data-node-id="1:536"
          >
            <div
              className="flex w-full flex-col items-center justify-center py-0 max-[640px]:h-auto"
              data-node-id="1:537"
            >
              <p
                className="m-0 w-full font-clash text-[clamp(16px,1.6vh,24px)] leading-[1.35] font-normal text-[rgba(0,72,160,0.7)] text-center min-[641px]:text-[clamp(18px,2.1vh,26px)] min-[641px]:leading-[1.4] min-[1440px]:text-[24px] min-[1440px]:leading-[32px] max-[640px]:text-[20px] max-[640px]:leading-7"
                data-node-id="1:538"
              >
                <span className="hidden min-[641px]:block">
                  Technology partners for forward-thinking
                  <br />
                  businesses. We build solutions that drive growth
                  <br />
                  and create lasting impact.
                </span>
                <span className="min-[641px]:hidden">
                  Technology partners for forward-thinking businesses. We build
                  solutions that drive growth and create lasting impact.
                </span>
              </p>
            </div>

            <motion.a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#0048A0] py-3 pr-10 pl-12 no-underline cursor-pointer hover:bg-[#003a85] active:scale-[0.98] active:bg-[#002f6e] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#0048A0] min-[1440px]:gap-4 min-[1440px]:py-3.5 min-[1440px]:pr-[39px] min-[1440px]:pl-[55px] max-[640px]:px-6 max-[640px]:py-2.5"
              data-node-id="1:539"
              whileTap={{ scale: 0.98 }}
            >
              <span
                className="font-clash text-sm leading-6 font-medium text-white text-center whitespace-nowrap min-[1440px]:text-base max-[640px]:text-[15px]"
                data-node-id="1:541"
              >
                Get In Touch
              </span>
              <span
                className="flex h-8 w-8 items-center justify-center min-[1440px]:h-9 min-[1440px]:w-9"
                data-node-id="1:542"
              >
                <img
                  src="/assets/hero/arrow-white.svg"
                  alt=""
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  className="block h-5 w-5 shrink-0 min-[1440px]:h-6 min-[1440px]:w-6 [transition:transform_0.5s_cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45"
                />
              </span>
            </motion.a>

            
          </div>

          <motion.div
            className="h-[clamp(32px,5vh,55px)] w-[clamp(22px,3.3vh,37px)] shrink-0 max-[640px]:h-11 max-[640px]:w-7"
            data-node-id="1:545"
            animate={{ y: [0, 10, 0], opacity: [1, 0.6, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/assets/hero/scroll.svg"
              alt=""
              width={37}
              height={55}
              loading="lazy"
              decoding="async"
              className="block h-full w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
