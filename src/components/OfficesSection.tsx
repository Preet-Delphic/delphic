import { useState } from 'react';
import { assets } from '../assets';
import { DesktopBigHeading } from './animations';

const mapPins = [
  { left: '16.4%', top: '31.6%', city: 'United States' },
  { left: '20.8%', top: '20.2%', city: 'Canada' },
  { left: '39.5%', top: '31.2%', city: 'United Kingdom' },
  { left: '53.6%', top: '49.4%', city: 'Saudi Arabia' },
  { left: '56.6%', top: '50.5%', city: 'UAE' },
  {
    left: '63.8%',
    top: '48.3%',
    city: 'India',
    locations: ['Gurugram, Haryana', 'Ahmedabad, Gujarat', 'Indore, Madhya Pradesh'],
  },
  {
    left: '78.8%',
    top: '63.8%',
    city: 'Singapore',
  },
] as const;

const pinActiveClasses =
  'shadow-[0_0_0_10px_rgba(0,72,160,0.12),0_0_22px_rgba(0,56,255,0.45),0_1px_3px_rgba(0,0,0,0.1)] outline-none';

export function OfficesSection() {
  const [activePin, setActivePin] = useState<number | null>(null);

  return (
    <section
      className="relative box-border flex w-full max-w-none min-h-[716px] flex-col overflow-visible bg-white max-[640px]:min-h-0"
      data-node-id="1:3920"
    >
      <div
        className="absolute top-0 left-0 right-0 z-[3] h-[110px] w-full overflow-visible bg-primary pointer-events-none max-[640px]:h-24"
        aria-hidden
        data-node-id="1:3830"
      >
        {/* Mobile: white outline sitting on blue bar */}
        <DesktopBigHeading
          as="p"
          className="m-0 absolute bottom-0 right-15 font-industrial text-[clamp(72px,10vw,160px)] leading-none font-normal tracking-[2px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(255,255,255,0.85)] [paint-order:stroke_fill] min-[641px]:hidden max-[640px]:right-4 max-[640px]:bottom-1 max-[640px]:block max-[640px]:text-[clamp(36px,10vw,52px)] max-[640px]:leading-[0.95]"
          data-node-id="1:3832"
        >
          Find US
        </DesktopBigHeading>
      </div>

      {/* Desktop: half blue / half white with opposite stroke colors */}
      <div
        className="pointer-events-none absolute top-[110px] right-15 z-[20] hidden -translate-y-1/2 min-[641px]:block min-[1440px]:right-15 max-[640px]:hidden"
        aria-hidden
      >
        <div className="relative inline-block">
          <p className="find-us-straddle find-us-straddle--on-blue m-0 font-industrial text-[clamp(52px,7vw,100px)] leading-none font-normal tracking-[2px] whitespace-nowrap uppercase min-[1440px]:text-[157px]">
            Find US
          </p>
          <p className="find-us-straddle find-us-straddle--on-white m-0 font-industrial text-[clamp(52px,7vw,100px)] leading-none font-normal tracking-[2px] whitespace-nowrap uppercase min-[1440px]:text-[157px]">
            Find US
          </p>
        </div>
      </div>

      <div className="relative z-[10] mt-auto box-border w-full max-w-none px-15 pb-[130px] pt-0 max-[640px]:mt-0 max-[640px]:pt-44 max-[640px]:px-4 max-[640px]:pb-6 max-[640px]:px-4">
        <div className="grid grid-cols-[minmax(0,467px)_minmax(0,1fr)] items-end gap-[clamp(1rem,3vw,2rem)] min-h-0 transition-[grid-template-columns,gap] duration-[420ms] ease-[ease] max-[640px]:grid-cols-[1fr] max-[640px]:gap-4 max-[640px]:items-start">
          <div
            className="box-border max-w-[467px] pt-2 pb-6 animate-offices-fade-up max-[640px]:max-w-none max-[640px]:pt-0 max-[640px]:pb-2"
            data-node-id="1:3834"
          >
            <p className="section-label max-[640px]:mb-2 max-[640px]:tracking-[0.5px]" data-node-id="1:3837">
              Welcome To our space
            </p>

            <h2
              className="display-heading home-section-heading m-0 max-w-[467px] text-[clamp(48px,5.5vw,83px)] leading-[0.88] tracking-[-2px] text-[#101010] max-[640px]:max-w-full max-[640px]:text-[clamp(32px,8vw,56px)] max-[640px]:!tracking-[-0.5px]"
              data-node-id="1:3838"
            >
              <span className="block leading-[inherit] whitespace-nowrap max-[640px]:whitespace-normal">
                <span>OUR OFFICES.</span>
              </span>
              <span className="block leading-[inherit] whitespace-nowrap max-[640px]:whitespace-normal">
                <span>GLOBAL PRESENCE.</span>
              </span>
              <span className="block leading-[inherit] whitespace-nowrap max-[640px]:whitespace-normal">
                <span>LOCAL </span>
                <span className="text-primary">IMPACT.</span>
              </span>
            </h2>

            <p
              className="body-text mt-3 mr-0 mb-0 ml-0 max-w-[423px] max-[640px]:max-w-none min-[1101px]:max-[1366px]:mt-[18px] min-[1101px]:max-[1366px]:max-w-[392px] min-[1101px]:max-[1366px]:text-[15px] min-[1101px]:max-[1366px]:leading-[18px] min-[1101px]:max-[1366px]:tracking-normal"
              data-node-id="1:3840"
            >
              Every corner of our office is designed to spark creativity,
              encourage teamwork, and drive meaningful impact. From open
              collaboration zones to quiet focus areas, we&apos;ve created a
              space where ideas come to life.
            </p>
          </div>

          <div
            className="relative mt-2 w-full max-w-[min(917px,58vw)] aspect-[917/300.667] justify-self-end max-[640px]:mt-0 max-[640px]:max-w-full max-[640px]:justify-self-stretch max-[640px]:hidden"
            data-node-id="1:3841"
          >
            <img
              className="block h-full w-full object-cover"
              src={assets.offices.worldMap}
              alt="Global office locations map"
              loading="lazy"
              decoding="async"
              data-node-id="1:3842"
            />
            {mapPins.map((mapPin, index) => {
              const locations =
                'locations' in mapPin ? mapPin.locations : undefined;
              const isActive = activePin === index;

              return (
                <button
                  key={`${mapPin.left}-${mapPin.top}`}
                  type="button"
                  className={`group absolute z-[2] h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-default rounded-full border border-white bg-white p-0 pointer-events-auto shadow-[0_0_8px_rgba(0,56,255,0.4),0_1px_3px_rgba(0,0,0,0.1)] after:absolute after:top-1/2 after:left-1/2 after:h-2.5 after:w-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-primary after:content-[''] hover:shadow-[0_0_0_10px_rgba(0,72,160,0.12),0_0_22px_rgba(0,56,255,0.45),0_1px_3px_rgba(0,0,0,0.1)] hover:outline-none focus-visible:shadow-[0_0_0_10px_rgba(0,72,160,0.12),0_0_22px_rgba(0,56,255,0.45),0_1px_3px_rgba(0,0,0,0.1)] focus-visible:outline-none${isActive ? ` ${pinActiveClasses}` : ''}`}
                  style={{ left: mapPin.left, top: mapPin.top }}
                  aria-label={
                    locations
                      ? `${mapPin.city}: ${locations.join(', ')}`
                      : mapPin.city
                  }
                  onMouseEnter={() => setActivePin(index)}
                  onMouseLeave={() => setActivePin(null)}
                  onFocus={() => setActivePin(index)}
                  onBlur={() => setActivePin(null)}
                  data-node-id={`1:${3843 + index}`}
                >
                  <span
                    className={`absolute left-1/2 bottom-[calc(100%+12px)] min-w-[132px] -translate-x-1/2 translate-y-1.5 rounded-lg border border-[rgba(0,72,160,0.12)] bg-white px-3 pt-2 pb-[9px] text-left font-clash text-ink opacity-0 shadow-[0_10px_28px_rgba(0,72,160,0.18)] pointer-events-none transition-[opacity,transform] duration-[160ms] ease-[ease] after:absolute after:left-1/2 after:-bottom-1.5 after:h-3 after:w-3 after:-translate-x-1/2 after:rotate-45 after:border-b after:border-r after:border-[rgba(0,72,160,0.12)] after:bg-white after:content-[''] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0${isActive ? ' opacity-100 translate-y-0' : ''}`}
                    role="status"
                  >
                    <strong className="block text-[15px] leading-[1.2] font-semibold text-primary whitespace-nowrap">
                      {mapPin.city}
                    </strong>
                    {locations && (
                      <ul className="mt-1.5 mr-0 mb-0 ml-0 list-none p-0">
                        {locations.map((location) => (
                          <li
                            key={location}
                            className="relative pl-[14px] text-xs leading-[1.6] font-medium text-ink/62 whitespace-nowrap before:absolute before:left-0.5 before:top-[0.55em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-primary before:content-['']"
                          >
                            {location}
                          </li>
                        ))}
                      </ul>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-[110px] w-full bg-primary pointer-events-none max-[640px]:hidden"
        aria-hidden
        data-node-id="1:3831"
      />
    </section>
  );
}
