import { MissionDelphicMark } from './MissionDelphicMark';

export function ReasonsIntroSection() {
  return (
    <section className="frame mx-0 box-border max-w-none bg-white">
      <div className="relative z-[1] m-0 box-border w-full max-w-none px-15 max-[640px]:px-4">
        <div className="box-border grid min-h-[333px] grid-cols-[minmax(260px,448px)_minmax(0,1fr)] gap-x-[clamp(1.5rem,4vw,3rem)] pt-[clamp(2.5rem,5vw,4rem)] pb-12 max-[640px]:min-h-0 max-[640px]:grid-cols-1 max-[640px]:gap-y-6 max-[640px]:pb-6 max-[640px]:pt-10">
          <div className="w-[448px] max-w-full min-[769px]:max-[1366px]:-ml-6 min-[769px]:max-[1366px]:w-[360px]">
            <p className="section-label">CASE STUDIES</p>
            <h2 className="display-heading home-section-heading mx-0 mt-6 mb-0 max-w-[448px] text-[clamp(48px,5.5vw,79px)] leading-[0.92] tracking-[-2px] text-[#101010] max-[640px]:mt-3">
              <span className="block leading-[inherit]">REASONS TO</span>
              <span className="flex flex-row items-baseline gap-3">
                <span>WORK WITH </span>
                <span className="text-primary">US.</span>
              </span>
            </h2>
            <p className="body-text mx-0 mt-6 mb-0 max-w-[448px] min-[769px]:max-[1366px]:mt-5 min-[769px]:max-[1366px]:max-w-[360px] min-[769px]:max-[1366px]:text-[15px] min-[769px]:max-[1366px]:leading-[18px]">
              At Delphic Global, we combine innovation, expertise and integrity
              to deliver solutions that drive real business impact. Your Success
              is our commitment.
            </p>
          </div>

          <div
            className="relative flex min-h-[280px] flex-col items-end pb-30 max-[640px]:min-h-[220px] max-[640px]:items-center max-[640px]:pb-20"
            aria-hidden
          >
            <MissionDelphicMark
              sizeClassName="h-[92px] w-[92px] max-[1200px]:h-[76px] max-[1200px]:w-[76px] max-[640px]:h-12 max-[640px]:w-12"
              className="absolute top-0 right-0 max-[640px]:relative max-[640px]:top-auto max-[640px]:right-auto max-[640px]:mb-6"
            />
            <p className="absolute right-0 bottom-[70px] m-0 w-max pr-1 font-industrial text-[clamp(56px,9vw,130px)] leading-[0.85] font-normal tracking-[2px] text-right whitespace-nowrap pointer-events-none select-none max-[640px]:relative max-[640px]:right-auto max-[640px]:bottom-auto max-[640px]:w-full max-[640px]:text-center max-[640px]:leading-none max-[640px]:whitespace-normal max-[640px]:text-[clamp(28px,9vw,40px)]">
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
