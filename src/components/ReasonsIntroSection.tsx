import { MissionDelphicMark } from './MissionDelphicMark';

export function ReasonsIntroSection() {
  return (
    <section className="frame mx-0 box-border max-w-none bg-white">
      <div className="relative z-[1] m-0 box-border w-full max-w-none px-15 max-[768px]:px-6 max-[640px]:px-4">
        <div className="box-border grid min-h-[333px] grid-cols-[448px_1fr] gap-x-12 pt-[65px] pb-12 max-[1200px]:grid-cols-2 max-[768px]:min-h-0 max-[768px]:grid-cols-1 max-[768px]:gap-y-6 max-[768px]:pb-6 max-[768px]:pt-10">
          <div className="w-[448px] max-w-full min-[769px]:max-[1366px]:-ml-6 min-[769px]:max-[1366px]:w-[360px]">
            <p className="section-label">CASE STUDIES</p>
            <h2 className="mx-0 mt-6 mb-0 max-w-[448px] font-industrial text-[79px] leading-[73px] font-normal tracking-[-2px] text-[#101010] uppercase max-[768px]:text-[clamp(40px,10vw,79px)] max-[768px]:leading-[1.05] min-[769px]:max-[1366px]:mt-[18px] min-[769px]:max-[1366px]:max-w-[360px] min-[769px]:max-[1366px]:text-[64px] min-[769px]:max-[1366px]:leading-[59px] min-[769px]:max-[1366px]:tracking-[1.6px]">
              <span className="block">REASONS TO</span>
              <span className="flex flex-row items-baseline gap-3">
                <span>WORK WITH </span>
                <span className="text-primary">US.</span>
              </span>
            </h2>
            <p className="mx-0 mt-6 mb-0 max-w-[448px] font-clash text-base leading-[22.75px] font-medium tracking-[1px] text-ink/70 min-[769px]:max-[1366px]:mt-5 min-[769px]:max-[1366px]:max-w-[360px] min-[769px]:max-[1366px]:text-[15px] min-[769px]:max-[1366px]:leading-[18px]">
              At Delphic Global, we combine innovation, expertise and integrity
              to deliver solutions that drive real business impact. Your Success
              is our commitment.
            </p>
          </div>

          <div
            className="relative flex min-h-[280px] flex-col items-end pb-30 max-[768px]:min-h-[220px] max-[768px]:items-center max-[768px]:pb-20"
            aria-hidden
          >
            <MissionDelphicMark
              sizeClassName="h-[92px] w-[92px] max-[1200px]:h-[76px] max-[1200px]:w-[76px] max-[768px]:h-12 max-[768px]:w-12"
              className="absolute top-0 right-0 max-[768px]:relative max-[768px]:top-auto max-[768px]:right-auto max-[768px]:mb-6"
            />
            <p className="absolute right-0 bottom-[70px] m-0 w-max pr-1 font-industrial text-[130px] leading-[110px] font-normal tracking-[2px] text-right whitespace-nowrap pointer-events-none select-none max-[1200px]:text-[clamp(56px,9vw,130px)] max-[1200px]:leading-[0.85] max-[768px]:relative max-[768px]:right-auto max-[768px]:bottom-auto max-[768px]:w-full max-[768px]:text-center max-[768px]:leading-none max-[768px]:whitespace-normal max-[768px]:text-[clamp(32px,8vw,56px)] max-[640px]:text-[clamp(28px,9vw,40px)]">
              <span className="inline text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill]">
                WHY CHOOSE US
              </span>
              <span
                className="ml-[0.08em] inline text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill]"
                aria-hidden
              >
                ?
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
