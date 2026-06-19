import { Link } from 'react-router-dom';
import { assets } from '../assets';

const FOOTER_NAV = [
  { label: 'Company', to: '/' },
  { label: 'Careers', to: '/career' },
  { label: 'projects', to: '/#services' },
  { label: 'team', to: '/team' },
] as const;

export function Footer() {
  return (
    <footer className="frame relative box-border h-[579px] max-w-full overflow-x-hidden bg-white max-[640px]:h-auto max-[640px]:min-h-0 max-[640px]:pb-8" data-node-id="1:4408">
      <div
        className="absolute top-0 right-[83px] z-30 w-[393px] max-[1320px]:right-12 max-[640px]:relative max-[640px]:right-auto max-[640px]:left-auto max-[640px]:top-auto max-[640px]:z-30 max-[640px]:mx-auto max-[640px]:mb-[-3.25rem] max-[640px]:w-[min(calc(100%-2rem),360px)] max-[640px]:mb-[-3rem] max-[640px]:w-full max-[640px]:px-4"
        data-node-id="1:4469"
      >
        <img
          className="absolute top-1/2 z-[2] h-[61.5px] w-[66.5px] -translate-y-1/2 left-[-51px] pointer-events-none max-[640px]:left-[-28px] max-[640px]:h-10 max-[640px]:w-11 max-[640px]:left-[-18px] max-[640px]:h-8 max-[640px]:w-9"
          src={assets.footer.tabLeft}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          data-node-id="1:4411"
        />
        <div className="relative box-border w-full rounded-2xl border-[6px] border-[#212121] bg-white px-6 py-5 shadow-[0_4px_24px_rgba(0,0,0,0.08)] max-[640px]:px-4 max-[640px]:py-4">
          <Link
            to="/#contact"
            className="inline-flex box-border w-full min-h-[52px] items-center justify-center gap-1 rounded-lg bg-primary px-8 py-4 font-clash text-lg leading-none font-bold tracking-[-0.18px] text-white uppercase no-underline hover:opacity-[0.92] max-[640px]:text-base"
            data-node-id="1:4470"
          >
            <span data-node-id="1:4471">Contact US</span>
            <img
              className="block h-5 w-5 shrink-0"
              src={assets.footer.arrowUpRight}
              alt=""
              width={20}
              height={20}
              aria-hidden
              loading="lazy"
              decoding="async"
              data-node-id="1:4472"
            />
          </Link>
        </div>
        <img
          className="absolute top-1/2 z-[2] h-[61.5px] w-[66.5px] -translate-y-1/2 right-[-50px] -scale-x-100 pointer-events-none max-[640px]:right-[-28px] max-[640px]:h-10 max-[640px]:w-11 max-[640px]:right-[-18px] max-[640px]:h-8 max-[640px]:w-9"
          src={assets.footer.tabRight}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          data-node-id="1:4430"
        />
      </div>

      <div className="absolute left-0 top-[64.75px] h-[514px] w-full overflow-visible bg-primary max-[640px]:relative max-[640px]:top-0 max-[640px]:mt-0 max-[640px]:box-border max-[640px]:h-auto max-[640px]:min-h-0 max-[640px]:px-4 max-[640px]:pt-16 max-[640px]:px-4 max-[640px]:pt-14" data-node-id="1:4409">
        <div
          className="absolute top-[2.59px] left-[75px] z-0 h-[507.41px] w-[1282px] max-w-[calc(100%-150px)] pointer-events-none bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.07)_0,rgba(255,255,255,0.07)_1px,transparent_1px,transparent_71.22px)] max-[640px]:top-0 max-[640px]:left-12 max-[640px]:h-full max-[640px]:w-[calc(100%-96px)] max-[640px]:left-4 max-[640px]:w-[calc(100%-32px)]"
          aria-hidden
          data-node-id="1:4432"
        />

        <div
          className="absolute top-[-55px] left-[75px] z-[1] w-[850px] max-w-[calc(100%-460px)] font-industrial text-[60px] leading-[1.2] font-normal tracking-[1.2px] uppercase max-[1320px]:max-w-[calc(100%-420px)] max-[1320px]:text-[clamp(36px,4.5vw,60px)] max-[640px]:relative max-[640px]:top-0 max-[640px]:left-0 max-[640px]:max-w-full max-[640px]:mb-8 max-[640px]:text-[clamp(28px,7vw,40px)] max-[640px]:mb-6"
          data-node-id="1:4410"
        >
          <p className="m-0 text-[#212121] tracking-[-1px] leading-[73px] max-[640px]:leading-[1.05]">
            Reach out to discuss
          </p>
          <p className="m-0 text-white">
            IT solutions, strategic partnerships,
          </p>
          <p className="m-0">
            <span className="text-white">and career </span>
            <span className="text-[#212121] tracking-[-1px] leading-[73px] max-[640px]:leading-[1.05]">opportunities.</span>
          </p>
        </div>

        <div className="absolute top-[199.4px] left-[75px] z-[1] w-[311px] max-w-[calc(50%-48px)] max-[640px]:relative max-[640px]:top-0 max-[640px]:left-0 max-[640px]:max-w-full max-[640px]:mb-8" data-node-id="1:4452">
          <p className="m-0 font-industrial text-5xl leading-[1.2] font-normal tracking-[-1.92px] text-white/80 uppercase whitespace-nowrap max-[480px]:text-4xl max-[360px]:text-3xl" data-node-id="1:4453">
            dELPHIC Global
          </p>
          <ul className="mt-[3px] mr-0 mb-0 ml-0 flex flex-col gap-3 list-none p-0" data-node-id="1:4454">
            <li className="flex items-start gap-[22px]" data-node-id="1:4455">
              <img
                className="block h-6 w-6 shrink-0"
                src={assets.footer.iconPhone}
                alt=""
                width={24}
                height={24}
                aria-hidden
                loading="lazy"
                decoding="async"
              />
              <a className="font-clash text-base leading-[1.4] font-normal tracking-[-0.32px] text-white/90 no-underline max-w-[265px] hover:underline" href="tel:+917088618909">+91-70886 18909</a>
            </li>
            <li className="flex items-start gap-[22px]" data-node-id="1:4459">
              <img
                className="block h-6 w-6 shrink-0"
                src={assets.footer.iconMail}
                alt=""
                width={24}
                height={24}
                aria-hidden
                loading="lazy"
                decoding="async"
              />
              <a className="font-clash text-base leading-[1.4] font-normal tracking-[-0.32px] text-white/90 no-underline max-w-[265px] hover:underline" href="mailto:info@delphic.in">info@delphic.in</a>
            </li>
            <li className="flex items-start gap-[22px]" data-node-id="1:4465">
              <img
                className="block h-6 w-6 shrink-0"
                src={assets.footer.iconLocation}
                alt=""
                width={24}
                height={24}
                aria-hidden
                loading="lazy"
                decoding="async"
              />
              <address className="font-clash text-base leading-[1.4] font-normal tracking-[-0.32px] text-white/90 max-w-[265px]">
                Ahmedabad | Gurugram | Indore
              </address>
            </li>
          </ul>
        </div>

        <nav
          className="absolute top-[274px] left-[645px] z-[2] flex items-center gap-12 max-[1320px]:left-[48%] max-[640px]:relative max-[640px]:top-0 max-[640px]:left-0 max-[640px]:flex-wrap max-[640px]:gap-x-8 max-[640px]:gap-y-6 max-[640px]:mb-12"
          aria-label="Footer"
          data-node-id="1:4425"
        >
          {FOOTER_NAV.map((item) =>
            item.to.startsWith('/#') ? (
              <a
                key={item.label}
                href={item.to}
                className="font-clash text-lg leading-normal font-normal tracking-[-0.54px] text-white uppercase no-underline whitespace-nowrap hover:opacity-85"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="font-clash text-lg leading-normal font-normal tracking-[-0.54px] text-white uppercase no-underline whitespace-nowrap hover:opacity-85"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="absolute bottom-0 left-[75px] right-[75px] z-[2] max-[640px]:relative max-[640px]:left-0 max-[640px]:right-0 max-[640px]:mt-8" data-node-id="1:4412">
          <img
            className="block h-7 w-full pointer-events-none"
            src={assets.footer.bottomCurve}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
          />
          <div className="box-border grid grid-cols-[1fr_auto_1fr] items-center pt-[10px] px-[71px] pb-7 max-[640px]:grid-cols-1 max-[640px]:gap-4 max-[640px]:pt-4 max-[640px]:pr-0 max-[640px]:pb-6 max-[640px]:pl-0">
            <p className="m-0 justify-self-start font-clash text-sm leading-[1.8] font-normal tracking-[-0.14px] text-white/80 uppercase whitespace-nowrap max-[640px]:justify-self-start max-[480px]:whitespace-normal" data-node-id="1:4413">
              Copyrights <strong className="mx-3" style={{margin : "5px 5px"}}> Delphic</strong> All right Reserved.
            </p>
            <nav className="flex items-center gap-8 justify-self-center max-[640px]:justify-self-start max-[640px]:flex-wrap max-[640px]:gap-3" aria-label="Legal" data-node-id="1:4414">
              <a className="font-clash text-sm leading-[1.8] font-normal tracking-[-0.14px] text-white/80 uppercase no-underline whitespace-nowrap hover:underline" href="#">Privacy Policy</a>
              <a className="font-clash text-sm leading-[1.8] font-normal tracking-[-0.14px] text-white/80 uppercase no-underline whitespace-nowrap hover:underline" href="#">Terms &amp; Conditions</a>
            </nav>
            <div className="flex items-center gap-2 justify-self-end max-[640px]:justify-self-start" data-node-id="1:4417">
              <a className="block leading-[0] hover:opacity-85" href="#" aria-label="Twitter">
                <img className="block h-[26px] w-[26px]" src={assets.footer.socialTwitter} alt="" width={26} height={26} loading="lazy" decoding="async" />
              </a>
              <a className="block leading-[0] hover:opacity-85" href="#" aria-label="Instagram">
                <img className="block h-[26px] w-[26px]" src={assets.footer.socialInstagram} alt="" width={26} height={26} loading="lazy" decoding="async" />
              </a>
              <a className="block leading-[0] hover:opacity-85" href="#" aria-label="Facebook">
                <img className="block h-[26px] w-7" src={assets.footer.socialFacebook} alt="" width={26} height={26} loading="lazy" decoding="async" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
