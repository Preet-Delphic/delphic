import { motion } from 'framer-motion';
import { Header } from './Header';
import { HeroSideScroll } from './HeroSideScroll';

export function Hero() {
  return (
    <section
      className="frame relative h-[777px] overflow-hidden border-b border-ink/60 bg-white max-[1100px]:h-auto max-[1100px]:min-h-[720px] max-[1100px]:pb-12 max-[640px]:min-h-0 max-[640px]:pb-10"
      id="home"
      data-node-id="1:529"
    >
      <Header variant="hero" />

      <HeroSideScroll />

      {/* Pill at hero root — z-index 4, building is z-index 10, so building covers right half */}
      <div className="hidden" aria-hidden data-node-id="1:530" />

      <div
        className="absolute top-[-64px] left-[977px] z-10 flex h-[899px] w-[578px] items-center justify-center pointer-events-none max-[1439px]:left-auto max-[1439px]:right-0 max-[1100px]:hidden"
        data-node-id="1:548"
      >
        <div className="h-[899px] w-[578px] flex-none scale-y-[-1] rotate-180">
          <div className="relative h-[899px] w-[578px]">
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
        className="absolute top-[calc(50%+11.5px)] left-[calc(50%-145px)] z-[5] flex w-[756px] -translate-x-1/2 -translate-y-1/2 flex-col items-center max-[1100px]:relative max-[1100px]:top-auto max-[1100px]:left-auto max-[1100px]:mx-auto max-[1100px]:mt-24 max-[1100px]:w-[calc(100%-48px)] max-[1100px]:max-w-[756px] max-[1100px]:translate-none max-[640px]:mt-18 max-[640px]:w-[calc(100%-24px)]"
        data-node-id="1:531"
      >
        <div
          className="relative flex h-[251px] w-[756px] shrink-0 items-center max-[1100px]:h-auto max-[1100px]:w-full max-[1100px]:flex-col max-[1100px]:items-center"
          data-node-id="1:532"
        >
          <div
            className="relative h-[251px] w-[496px] shrink-0 max-[1100px]:aspect-[496/251] max-[1100px]:h-auto max-[1100px]:w-[min(496px,100%)]"
            data-node-id="1:533"
          >
            <img
              src="/assets/hero/wordmark.png"
              alt="Delphic"
              width={496}
              height={251}
              className="absolute inset-0 h-full w-full max-w-none object-contain pointer-events-none"
            />
          </div>

          {/* Pill border behind Global text */}

          <div
            className="relative z-[13] flex h-20 w-auto items-center justify-start px-8 -translate-y-1/2 pointer-events-none before:content-[''] before:absolute before:top-0 before:left-0 before:-z-[1] before:h-full before:w-[800px] before:rounded-[88px] before:border-[1.5px] before:border-[rgba(0,72,160,0.4)] before:bg-[rgba(235,243,255,0.5)] before:pointer-events-none max-[1100px]:relative max-[1100px]:top-auto max-[1100px]:left-auto max-[1100px]:mt-2 max-[1100px]:h-auto max-[1100px]:w-auto max-[1100px]:translate-none max-[1100px]:items-center max-[1100px]:pl-0 max-[640px]:px-4 max-[640px]:before:w-full"
            data-node-id="1:534"
          >
            <p className="m-0 p-0 font-global text-[60px] leading-none font-semibold whitespace-nowrap text-[rgba(16,16,16,0.7)] [font-feature-settings:'ss01'_1] [font-synthesis:none] max-[1100px]:text-center max-[640px]:text-[40px]">
              Global
            </p>
          </div>
        </div>

        <div
          className="flex w-[542px] shrink-0 flex-col items-center gap-14 max-[1100px]:w-full max-[640px]:gap-10"
          data-node-id="1:535"
        >
          <div
            className="flex w-[542px] flex-col items-center gap-9 max-[1100px]:w-full"
            data-node-id="1:536"
          >
            <div
              className="flex h-[104px] w-full flex-col items-center justify-center py-1 max-[640px]:h-auto"
              data-node-id="1:537"
            >
              <p
                className="m-0 w-full font-clash text-2xl leading-8 font-normal text-[rgba(0,72,160,0.7)] text-center max-[640px]:text-[20px] max-[640px]:leading-7"
                data-node-id="1:538"
              >
                Technology partners for forward-thinking businesses. We build
                solutions that drive growth and create lasting impact.
              </p>
            </div>

            <motion.a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-[#0048a0] py-3 pr-[39px] pl-[55px] no-underline cursor-pointer hover:bg-[#003a85] hover:shadow-[0_4px_16px_rgba(0,72,160,0.35)] active:scale-[0.98] active:bg-[#002f6e] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#0048a0] max-[640px]:px-6"
              data-node-id="1:539"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span
                className="font-clash text-base leading-6 font-medium text-white text-center whitespace-nowrap max-[640px]:text-[15px]"
                data-node-id="1:541"
              >
                Get In Touch
              </span>
              <motion.span
                className="flex h-9 w-9 items-center justify-center self-stretch rounded-full transition-colors duration-[450ms] ease-in-out group-hover:bg-white/20"
                data-node-id="1:542"
                animate={{ x: [0, 8, 0], opacity: [1, 0.8, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src="/assets/hero/arrow-white.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="block h-6 w-[23.781px] shrink-0 [transition:transform_0.15s_cubic-bezier(0.34,1.56,0.64,1),opacity_0.45s_ease-in-out] group-hover:scale-[1.15] group-hover:rotate-45 group-hover:opacity-100"
                />
              </motion.span>
            </motion.a>
          </div>

          <motion.div
            className="h-[55px] w-[36.667px] shrink-0 max-[640px]:h-11 max-[640px]:w-7"
            data-node-id="1:545"
            animate={{ y: [0, 10, 0], opacity: [1, 0.6, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/assets/hero/scroll.svg"
              alt=""
              width={37}
              height={55}
              className="block h-full w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
