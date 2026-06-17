import { assets } from '../assets';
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
      className="frame relative box-border w-full overflow-hidden bg-white min-[1025px]:min-h-[569px] max-[1024px]:overflow-visible"
      data-node-id="1:998"
    >
      <div className="absolute inset-0 z-0 pointer-events-none" data-node-id="1:999" aria-hidden>
        <p
          className="m-0 w-[958px] max-w-[calc(100%-474px)] top-[7.75px] left-[474px] absolute font-industrial text-[157px] leading-[157px] tracking-[2px] whitespace-nowrap text-transparent text-left uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill] max-[1200px]:left-[38%] max-[1200px]:text-[clamp(72px,12vw,157px)] max-[1200px]:leading-none max-[1024px]:hidden"
          data-node-id="1:1002"
        >
          expertise WE build
        </p>
      </div>

      <div className="relative z-[1] m-0 box-border grid w-full max-w-none grid-cols-[329px_868px] items-start justify-between gap-16 px-15 pt-[68px] pb-14 max-[1200px]:grid-cols-1 max-[1200px]:justify-stretch max-[1024px]:gap-6 max-[1024px]:px-4 max-[1024px]:pt-8 max-[1024px]:pb-12">
        <div
          className="w-[329px] max-w-full min-[1201px]:max-[1366px]:ml-[-24px] min-[1201px]:max-[1366px]:w-[292px] max-[1024px]:w-full"
          data-node-id="1:1003"
        >
          <p className="section-label" data-node-id="1:1006">
            OUR EXPERTISE
          </p>
          <h2
            className="mx-0 mt-4 mb-0 max-w-[329px] font-industrial text-[79px] leading-[73px] tracking-[-2px] text-[#101010] uppercase max-[1024px]:mt-3 max-[1024px]:max-w-none max-[1024px]:text-[clamp(36px,8vw,56px)] max-[1024px]:leading-[1.05] min-[1201px]:max-[1366px]:mt-[18px] min-[1201px]:max-[1366px]:max-w-[292px] min-[1201px]:max-[1366px]:text-[64px] min-[1201px]:max-[1366px]:leading-[59px] min-[1201px]:max-[1366px]:tracking-[1.6px]"
            data-node-id="1:1008"
          >
            <span className="block">EXPERTISE</span>
            <span className="block">THAT BUILDS</span>
            <span className="flex flex-row flex-wrap items-baseline gap-2">
              <span className="shrink-0 text-[#101010]">REAL </span>
              <span className="shrink-0 text-[#0048a0]">IMPACT.</span>
            </span>
          </h2>
          <p
            className="mx-0 mt-4 mb-0 max-w-[329px] font-clash text-base leading-[22.75px] font-medium text-[rgba(16,16,16,0.7)] max-[1024px]:mt-3 max-[1024px]:max-w-none max-[1024px]:tracking-normal min-[1201px]:max-[1366px]:mt-5 min-[1201px]:max-[1366px]:max-w-[292px] min-[1201px]:max-[1366px]:text-[15px] min-[1201px]:max-[1366px]:leading-[18px]"
            data-node-id="1:1010"
          >
            We combine innovation, technology, and deep domain knowledge to
            deliver intelligent solutions that help businesses scale,
            transform, and grow.
          </p>
        </div>

        <HorizontalScroll
          className="w-[868px] max-w-full grid grid-cols-[repeat(2,422px)] gap-x-6 gap-y-3 self-start max-[1200px]:w-full max-[1200px]:grid-cols-1 min-[1025px]:gap-y-3"
          data-node-id="1:1011"
        >
          {expertiseItems.map((item) => (
            <article
              key={item.number}
              className="relative box-border w-[422px] overflow-hidden rounded-2xl border border-white/8 bg-[#080808] p-6 min-[1025px]:h-[170px] min-[1025px]:p-[33px] max-[1200px]:w-full max-[1200px]:max-w-[422px] max-[1024px]:h-[150px] max-[1024px]:w-[min(82vw,300px)] max-[1024px]:shrink-0 max-[1024px]:snap-start max-[1024px]:flex-none"
            >
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 font-industrial text-[96px] leading-none tracking-normal text-[rgba(0,72,160,0.15)] pointer-events-none select-none min-[1025px]:top-[51px] min-[1025px]:right-[17px] min-[1025px]:translate-y-0 min-[1025px]:text-[128px] min-[1025px]:tracking-[-2px]"
                aria-hidden
              >
                {item.number}
              </span>
              <div className="relative z-[1] flex items-start gap-4 min-[1025px]:gap-6">
                <img
                  className="mt-0.5 block h-9 w-9 shrink-0 min-[1025px]:mt-1 min-[1025px]:h-10 min-[1025px]:w-10"
                  src={item.icon}
                  alt=""
                  width={40}
                  height={40}
                />
                <div className="min-w-0 pr-10 min-[1025px]:pr-0">
                  <h3 className="m-0 font-clash text-base leading-6 font-bold tracking-normal text-white uppercase min-[1025px]:text-lg min-[1025px]:leading-7">
                    {item.title}
                  </h3>
                  <p className="mx-0 mt-2 mb-0 font-clash text-sm leading-5 font-medium tracking-normal text-white/60 min-[1025px]:mt-[6.875px] min-[1025px]:max-w-[292px] min-[1025px]:leading-[22.75px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </HorizontalScroll>
      </div>

      <div
        className="absolute bottom-0 left-0 z-[2] h-10 w-full bg-[#0048a0] pointer-events-none max-[1024px]:relative max-[1024px]:mt-0"
        data-node-id="1:1073"
        aria-hidden
      />
    </section>
  );
}
