import { useState } from 'react';
import { assets } from '../assets';

const reasons = [
  {
    title: 'Loyalty',
    desc: 'Customer service that is not just the best, but legendary.',
  },
  {
    title: 'Reliability',
    desc: 'Clients believe in us, not just believe us.',
  },
  {
    title: 'Efficiency',
    desc: 'We Follow industry best practices and deliver solutions of the highest quality.',
  },
  {
    title: 'Commitment',
    desc: 'With our committed team, anything is possible.',
  },
] as const;

const reasonNodeIds = ['1:1097', '1:1099', '1:1101', '1:1106'] as const;

export function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section
      className="relative min-h-[566px] overflow-hidden p-0 text-white max-[900px]:min-h-0"
      data-node-id="1:1074"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <video
          className="h-full w-full object-cover object-center"
          src="/assets/hero/hero1-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
      <div className="absolute inset-0 bg-black/34 pointer-events-none" aria-hidden data-node-id="1:1076" />

      <div className="relative z-[1] m-0 box-border w-full max-w-none px-15 pt-[13px] pb-6 max-[900px]:px-6 max-[900px]:pt-2 max-[900px]:pb-8 max-[640px]:px-4">
        <ul className="m-0 flex list-none flex-col gap-0 p-0">
          {reasons.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <li
                key={item.title}
                className={`relative flex w-fit max-w-full min-h-[100px] cursor-default items-center gap-[105.833px] py-2 px-[42.333px] transition-[min-height] duration-[0.45s] ease-in-out max-[1200px]:gap-12 max-[900px]:w-full max-[900px]:min-h-0 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4 max-[900px]:py-4 max-[900px]:px-6 max-[768px]:cursor-pointer ${
                  isActive ? 'w-[min(1270px,100%)] min-h-[160px] max-[900px]:min-h-0' : 'max-[768px]:opacity-70'
                }`}
                data-node-id={reasonNodeIds[index]}
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <div
                  className={`absolute inset-0 w-full pointer-events-none bg-white/15 backdrop-blur-[17.639px] transition-opacity duration-[0.45s] ease-in-out motion-reduce:transition-none ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden
                />
                <h3
                  className={`relative z-[1] m-0 flex-none font-["Monument_Extended",var(--font-industrial)] leading-[140%] font-normal transition-[color,font-size] duration-[0.45s] ease-in-out motion-reduce:transition-none ${
                    isActive
                      ? 'text-[90px] text-[#faf7ef] max-[1200px]:text-[clamp(64px,8vw,90px)] max-[480px]:text-[clamp(40px,12vw,64px)]'
                      : 'text-[76px] text-white/60 max-[1200px]:text-[clamp(32px,5vw,60px)] max-[768px]:text-[clamp(28px,7vw,40px)]'
                  }`}
                >
                  {item.title}
                </h3>
                <div
                  className={`relative z-[1] flex min-w-0 flex-1 translate-x-0 items-center gap-[28.222px] transition-[opacity,visibility] duration-[0.45s] ease-in-out motion-reduce:transition-none max-[900px]:w-full max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4 max-[900px]:-translate-y-1.5 ${
                    isActive
                      ? 'opacity-100 visible max-[900px]:translate-y-0'
                      : 'opacity-0 invisible'
                  }`}
                >
                  <img
                    className="h-[50px] w-px shrink-0 object-fill max-[900px]:h-px max-[900px]:w-full"
                    src={assets.whyChoose.itemSeparator}
                    alt=""
                    aria-hidden
                  />
                  <p className="m-0 max-w-[528.278px] font-nav text-[17.639px] leading-[1.4] font-normal text-white max-[640px]:max-w-none max-[640px]:text-base">
                    {item.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
