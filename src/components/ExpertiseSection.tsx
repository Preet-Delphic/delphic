import { assets } from '../assets';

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
      className="frame relative box-border min-h-[569px] overflow-hidden bg-white"
      data-node-id="1:998"
    >
      <div className="absolute inset-0 z-0 pointer-events-none" data-node-id="1:999" aria-hidden>
        <p
          className="m-0 w-[958px] max-w-[calc(100%-474px)] top-[7.75px] left-[474px] absolute font-industrial text-[157px] leading-[157px] tracking-[2px] whitespace-nowrap text-transparent text-left uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill] max-[1200px]:left-[38%] max-[1200px]:text-[clamp(72px,12vw,157px)] max-[1200px]:leading-none max-[768px]:top-3 max-[768px]:left-3 max-[768px]:max-w-[calc(100%-24px)] max-[768px]:text-[clamp(48px,14vw,96px)] max-[768px]:whitespace-normal"
          data-node-id="1:1002"
        >
          expertise WE build
        </p>
      </div>

      <div className="relative z-[1] m-0 box-border grid w-full max-w-none grid-cols-[329px_868px] items-start justify-between gap-16 px-15 pt-[68px] pb-10 max-[1200px]:grid-cols-1 max-[1200px]:justify-stretch max-[768px]:px-6">
        <div
          className="w-[329px] max-w-full min-[1201px]:max-[1366px]:ml-[-24px] min-[1201px]:max-[1366px]:w-[292px]"
          data-node-id="1:1003"
        >
          <p className="section-label" data-node-id="1:1006">
            OUR EXPERTISE
          </p>
          <h2
            className="mx-0 mt-6 mb-0 max-w-[329px] font-industrial text-[79px] leading-[73px] tracking-[-2px] text-[#101010] uppercase max-[768px]:text-[clamp(40px,10vw,79px)] max-[768px]:leading-[1.05] min-[1201px]:max-[1366px]:mt-[18px] min-[1201px]:max-[1366px]:max-w-[292px] min-[1201px]:max-[1366px]:text-[64px] min-[1201px]:max-[1366px]:leading-[59px] min-[1201px]:max-[1366px]:tracking-[1.6px]"
            data-node-id="1:1008"
          >
            <span className="block">EXPERTISE</span>
            <span className="block">THAT BUILDS</span>
            <span className="flex flex-row items-baseline gap-3">
              <span className="shrink-0 text-[#101010]">REAL </span>
              <span className="shrink-0 text-[#0048a0]">IMPACT.</span>

            </span>
          </h2>
          <p
            className="mx-0 mt-6 mb-0 max-w-[329px] font-clash text-base leading-[22.75px] font-medium tracking-[1px] text-[rgba(16,16,16,0.7)] min-[1201px]:max-[1366px]:mt-5 min-[1201px]:max-[1366px]:max-w-[292px] min-[1201px]:max-[1366px]:text-[15px] min-[1201px]:max-[1366px]:leading-[18px] min-[1201px]:max-[1366px]:tracking-[1px]"
            data-node-id="1:1010"
          >
            We combine innovation, technology, and deep domain knowledge to
            deliver intelligent solutions that help businesses scale,
            transform, and grow.
          </p>
        </div>

        <div
          className="w-[868px] max-w-full grid grid-cols-[repeat(2,422px)] gap-x-6 gap-y-3 self-start max-[1200px]:w-full max-[1200px]:grid-cols-1"
          data-node-id="1:1011"
        >
          {expertiseItems.map((item) => (
            <article
              key={item.number}
              className="relative box-border h-[170px] w-[422px] overflow-hidden rounded-2xl border border-white/8 bg-[#080808] p-[33px] max-[1200px]:w-full max-[1200px]:max-w-[422px]"
            >
              <span
                className="absolute top-[51px] right-[17px] font-industrial text-[128px] leading-none tracking-[-2px] text-[rgba(0,72,160,0.15)] pointer-events-none select-none max-[768px]:top-auto max-[768px]:right-3 max-[768px]:bottom-2 max-[768px]:text-[96px]"
                aria-hidden
              >
                {item.number}
              </span>
              <div className="relative z-[1] flex items-start gap-6">
                <img
                  className="mt-1 block h-10 w-10 shrink-0"
                  src={item.icon}
                  alt=""
                  width={40}
                  height={40}
                />
                <div className="min-w-0">
                  <h3 className="m-0 font-clash text-lg leading-7 font-bold tracking-[-0.18px] text-white uppercase">
                    {item.title}
                  </h3>
                  <p className="mx-0 mt-[6.875px] mb-0 max-w-[292px] font-clash text-sm leading-[22.75px] font-medium tracking-[0.5px] text-white/60">
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 z-[2] h-10 w-full bg-[#0048a0] pointer-events-none"
        data-node-id="1:1073"
        aria-hidden
      />
    </section>
  );
}
