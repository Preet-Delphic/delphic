import { PageLayout } from '../layouts/PageLayout';
import { ActivitiesMomentsSection } from '../components/ActivitiesMomentsSection';
import { CultureBandSection } from '../components/CultureBandSection';
import { SocialMediaSection } from '../components/SocialMediaSection';

const HERO_IMAGES = [
  '/assets/activities/culture-1.png',
  '/assets/activities/activity-1.png',
  '/assets/activities/activity-3.png',
] as const;

export function ActivitiesPage() {
  return (
    <PageLayout>
      <div className="frame overflow-hidden max-[768px]:overflow-visible" data-node-id="1:2571">
        {/* Hero — Figma 1:2572 */}
        <section className="relative box-border w-screen max-w-[100vw] mx-[calc(50%-50vw)] pb-[60px]" data-node-id="1:2572">
          <div className="relative box-border w-full overflow-hidden isolate p-12 max-[1024px]:p-8 max-[640px]:p-5" data-node-id="1:2573">
            <div className="absolute inset-0 z-0 overflow-hidden bg-primary pointer-events-none" aria-hidden>
              <video
                className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
                src="/assets/hero/hero-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div className="relative z-[1] box-border bg-white pt-7 px-9 pb-6 max-[640px]:pt-6 max-[640px]:px-5 max-[640px]:pb-4" data-node-id="1:2575">
              <div className="flex items-start justify-between gap-[84px] max-w-[1272px] w-full min-h-[320px] max-[1024px]:flex-col max-[1024px]:gap-12" data-node-id="1:2576">
                <div className="flex-1 max-w-[534px] flex flex-col gap-3" data-node-id="1:2577">
                  <h1 className="m-0 font-industrial text-[87px] font-normal leading-[72px] tracking-[-2px] uppercase max-[1024px]:text-[clamp(48px,8vw,87px)] max-[400px]:text-[clamp(36px,11vw,48px)]" data-node-id="1:2578">
                    <span className="block text-primary">Company Fun &amp;</span>
                    <span className="block text-black">
                      ACTIVITIES.

                    </span>
                  </h1>
                  <p className="mt-7 mr-0 mb-0 ml-0 max-w-[534px] font-clash text-lg font-medium leading-[24.38px] text-black" data-node-id="1:2580">
                    At Delphic, we believe great work happens in a great environment.
                    Here&apos;s a glimpse of how we celebrate, connect, and grow
                    together as a team.
                  </p>
                </div>
                <div className="flex-[0_0_430px] flex flex-col items-end justify-between gap-8 self-stretch min-h-[320px] max-[1024px]:flex-none max-[1024px]:w-full max-[1024px]:max-w-[430px] max-[1024px]:self-end max-[640px]:max-w-none max-[640px]:self-stretch max-[640px]:min-h-0 max-[640px]:gap-4" data-node-id="1:2581">
                  <div className="flex-none w-[330px] h-[140px] grid grid-cols-2 grid-rows-2 gap-[5px] max-[1024px]:w-full max-[640px]:h-[200px]" data-node-id="1:2587">
                    {HERO_IMAGES.map((src, index) => (
                      <div
                        key={src}
                        className={`relative overflow-hidden bg-[#d9d9d9] ${
                          index === 0 ? 'row-span-2 rounded-tl-3xl rounded-bl-3xl' : 'rounded-tr-3xl rounded-br-3xl'
                        }`}
                      >
                        <img className="block h-full w-full object-cover" src={src} alt="" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-1.5 w-full mt-0 -translate-y-8" data-node-id="1:2591">
                    <img className="w-[250px] h-auto max-[640px]:w-[210px] max-[360px]:w-[160px]" src="/assets/global-wordmark.png" alt="" width={248} height={126} />
                    <span className="font-clash text-[28px] font-medium leading-normal text-[#808080] capitalize tracking-[0.5px] mt-[25px] max-[640px]:text-2xl max-[360px]:text-xl">Global</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work hard culture band */}
        <CultureBandSection />

        {/* Social media — Figma 1:2613 */}
        <SocialMediaSection />

        {/* Moments + activity grid — Figma 1:2655 */}
        <ActivitiesMomentsSection />
      </div>
    </PageLayout>
  );
}
