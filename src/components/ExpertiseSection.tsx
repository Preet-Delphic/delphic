import { assets } from '../assets';
import { DesktopBigHeading } from './animations';
import { HorizontalScroll } from './HorizontalScroll';

const expertiseItems = [
  {
    number: '01',
    title: 'CRM & ERP',
    desc: 'Streamlined business systems that improve operations, customer relationships, and decision-making.',
    icon: assets.expertise.crmErp,
  },
  {
    number: '02',
    title: 'FULL STACK DEVELOPMENT',
    desc: 'Scalable web and mobile solutions built with secure, high performance technologies.',
    icon: assets.expertise.fullStack,
  },
  {
    number: '03',
    title: 'BLOCKCHAIN',
    desc: 'Transparent and secure decentralized solutions designed for trust, automation, and efficiency.',
    icon: assets.expertise.blockchain,
  },
  {
    number: '04',
    title: 'ARTIFICIAL INTELLIGENCE',
    desc: 'Smart AI-powered systems that automate workflows, generate insights, and support faster decisions.',
    icon: assets.expertise.ai,
  },
] as const;

export function ExpertiseSection() {
  return (
    <section
      className="frame relative box-border w-full min-[641px]:overflow-visible bg-white min-[641px]:min-h-[569px] min-[1440px]:overflow-x-clip max-[640px]:overflow-visible"
      data-node-id="1:998"
    >
      <div className="absolute inset-0 z-0 pointer-events-none" data-node-id="1:999" aria-hidden>
        <DesktopBigHeading
          as="p"
          className="big-heading-outline m-0 absolute top-[clamp(0px,0.5vw,8px)] right-15 left-auto w-auto max-w-[min(52vw,720px)] text-right text-[clamp(52px,7vw,100px)] leading-none whitespace-nowrap min-[1440px]:max-w-none min-[1440px]:text-[clamp(100px,10vw,157px)] max-[640px]:hidden"
          data-node-id="1:1002"
        >
          expertise WE build
        </DesktopBigHeading>
      </div>

      <div className="relative z-[1] m-0 box-border grid w-full max-w-none grid-cols-[minmax(240px,329px)_minmax(0,1fr)] items-start justify-between gap-[clamp(1rem,3vw,4rem)] px-15 pt-[clamp(2rem,5vw,4.25rem)] pb-[clamp(3rem,6vw,3.5rem)] max-[640px]:grid-cols-1 max-[640px]:gap-6 max-[640px]:px-4 max-[640px]:pt-8 max-[640px]:pb-12">
        <div
          className="w-[329px] max-w-full min-[1201px]:max-[1366px]:ml-[-24px] min-[1201px]:max-[1366px]:w-[292px] max-[640px]:w-full"
          data-node-id="1:1003"
        >
          <p className="section-label" data-node-id="1:1006">
            OUR EXPERTISE
          </p>
          <h2
            className="display-heading home-section-heading mx-0 mt-4 mb-0 max-w-[329px] text-[clamp(48px,5.5vw,79px)] leading-[0.92] tracking-[-2px] text-[#101010] max-[640px]:mt-3 max-[640px]:max-w-none max-[640px]:text-[clamp(36px,8vw,56px)]"
            data-node-id="1:1008"
          >
            <span className="block leading-[inherit]">EXPERTISE</span>
            <span className="block leading-[inherit]">THAT BUILDS</span>
            <span className="flex flex-row flex-wrap items-baseline gap-2">
              <span className="shrink-0 text-[#101010]">REAL </span>
              <span className="shrink-0 text-[#0048a0]">IMPACT.</span>
            </span>
          </h2>
          <p
            className="body-text mx-0 mt-4 mb-0 max-w-[329px] max-[640px]:max-w-none min-[1201px]:max-[1366px]:mt-5 min-[1201px]:max-[1366px]:max-w-[292px] min-[1201px]:max-[1366px]:text-[15px] min-[1201px]:max-[1366px]:leading-[18px]"
            data-node-id="1:1010"
          >
            We combine innovation, technology, and deep domain knowledge to
            deliver intelligent solutions that help businesses scale,
            transform, and grow.
          </p>
        </div>

        <HorizontalScroll
          className="w-full max-w-full grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-[clamp(0.75rem,2vw,1.5rem)] gap-y-3 self-start min-[641px]:gap-y-3"
          data-node-id="1:1011"
        >
          {expertiseItems.map((item) => (
            <article
              key={item.number}
              className="relative box-border w-full max-w-[422px] overflow-hidden rounded-2xl border border-white/8 bg-[#080808] p-[clamp(1.25rem,2.5vw,2rem)] min-[641px]:min-h-[170px] min-[641px]:h-auto max-[640px]:h-auto max-[640px]:w-[min(82vw,300px)] max-[640px]:shrink-0 max-[640px]:snap-start max-[640px]:flex-none max-[640px]:p-5"
            >
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 font-industrial text-[96px] leading-none tracking-normal text-[rgba(0,72,160,0.15)] pointer-events-none select-none min-[641px]:top-[51px] min-[641px]:right-[17px] min-[641px]:translate-y-0 min-[641px]:text-[128px] min-[641px]:tracking-[-2px]"
                aria-hidden
              >
                {item.number}
              </span>
              <div className="relative z-[1] flex items-start gap-4 min-[641px]:gap-6">
                <img
                  className="mt-0.5 block h-9 w-9 shrink-0 min-[641px]:mt-1 min-[641px]:h-10 min-[641px]:w-10"
                  src={item.icon}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0 pr-12 min-[641px]:pr-0">
                  <h3 className="m-0 font-clash text-base leading-6 font-bold tracking-normal text-white uppercase min-[641px]:text-lg min-[641px]:leading-7">
                    {item.title}
                  </h3>
                  <p className="mx-0 mt-2 mb-0 font-clash text-sm leading-[1.45] font-medium tracking-normal text-white/60 min-[641px]:mt-[6.875px] min-[641px]:max-w-[292px] min-[641px]:leading-[22.75px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </HorizontalScroll>
      </div>

      <div
        className="absolute bottom-0 left-0 z-[2] h-10 w-full bg-[#0048a0] pointer-events-none max-[640px]:relative max-[640px]:mt-0"
        data-node-id="1:1073"
        aria-hidden
      />
    </section>
  );
}
