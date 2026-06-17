import { assets } from '../assets';
import { PeopleWhiteMark } from '../components/PeopleWhiteMark';
import { PageLayout } from '../layouts/PageLayout';

const CAREER_VALUES = [
  {
    title: 'Collaboration',
    desc: 'We believe the best results come from strong teamwork and shared success.',
    icon: assets.career.form.iconCollaboration,
  },
  {
    title: 'Growth',
    desc: 'We invest in your growth through learning opportunities, mentorship, and challenging work.',
    icon: assets.career.form.iconGrowth,
  },
  {
    title: 'Impact',
    desc: 'We solve complex problems that drive measurable value and create a positive impact at scale.',
    icon: assets.career.form.iconImpact,
  },
  {
    title: 'Excellence',
    desc: 'We hold ourselves to the highest standards and are passionate about delivering quality in everything we do.',
    icon: assets.career.form.iconExcellence,
  },
] as const;

export function CareerPage() {
  return (
    <PageLayout>
      <div className="frame overflow-hidden max-[768px]:overflow-visible" data-node-id="1:4015">
        {/* Hero — Figma 1:4017 */}
        <section className="relative box-border w-screen max-w-[100vw] mx-[calc(50%-50vw)] pb-10" data-node-id="1:4017">
          <div className="relative box-border w-full overflow-hidden isolate p-12 max-[768px]:p-6">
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
            <div className="relative z-[1] box-border bg-white pt-7 px-9 pb-4 max-[768px]:pt-6 max-[768px]:px-5 max-[768px]:pb-4">
              <div className="flex items-start justify-between gap-[84px] w-full mx-auto mb-10 max-[1024px]:flex-col max-[1024px]:items-stretch">
                <div className="flex-1 min-w-0 max-w-[534px] flex flex-col gap-3">
                  <h1 className="m-0 font-industrial text-[clamp(48px,6vw,87px)] font-normal leading-none tracking-[1px] uppercase text-primary">
                    <span className="block leading-[73px] tracking-[-2px]">
                      Join our team and reshape
                    </span>
                    <span className="flex flex-row items-baseline gap-3 leading-[73px] tracking-[-2px] text-[#101010] max-[768px]:flex-wrap">
                      <span>the future.</span>
                    </span>
                  </h1>
                  <div className="flex flex-col gap-6 items-start w-full max-w-[534px]">
                    <p className="m-0 font-clash text-base font-medium leading-[24.38px] text-black max-w-[480px]">
                      We are a team of innovators, problem solvers, and dreamers
                      building technology solutions that create real impact. Join us
                      and grow your career while shaping the future.
                    </p>
                    <a
                      href="#career-form"
                      className="relative inline-flex items-center gap-2 rounded-full border-0 bg-primary p-4 font-clash text-[17px] font-medium leading-5 tracking-[-0.1px] text-white no-underline cursor-pointer shadow-[0_0_2px_rgba(0,0,0,0.1),0_1px_8px_rgba(0,0,0,0.1),inset_3px_3px_0.5px_-3.5px_#ffffff,inset_2px_2px_0.5px_-2px_#262626,inset_-2px_-2px_0.5px_-2px_#262626,inset_0_0_0_1px_#a6a6a6,inset_0_0_8px_#f2f2f2]"
                    >
                      <span>Join Our Team</span>
                      <img className="block h-6 w-6" src={assets.career.ctaArrow} alt="" width={24} height={24} />
                    </a>
                  </div>
                </div>

                <div className="flex-[0_0_345px] w-[345px] max-w-full flex flex-col items-end justify-between self-stretch max-[1024px]:flex-none max-[1024px]:w-full max-[1024px]:max-w-[345px] max-[1024px]:mx-auto">
                  <img
                    className="block w-[345px] max-w-full h-auto flex-none object-contain"
                    src={assets.career.collagePill}
                    alt=""
                    width={345}
                    height={165}
                  />
                  <div className="flex items-end justify-end gap-[13px] w-full">
                    <img className="w-[248px] h-auto max-h-[125.54px] object-contain" src={assets.career.wordmark} alt="" width={248} height={126} />
                    <span className="font-global text-3xl font-semibold leading-normal text-ink/70 mb-2.5">Global</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee + team photo — Figma 1:4040 (full section export) */}
        <section
          className="relative box-border w-screen max-w-[100vw] mx-[calc(50%-50vw)] mb-10 aspect-[1440/400] flex items-center justify-center overflow-hidden isolate bg-[#004fa8] rounded-2xl max-[640px]:aspect-[4/3]"
          data-node-id="1:4040"
        >
          <div
            className="absolute left-0 top-1/2 z-[1] flex w-max min-w-[300%] bg-white pt-3 pb-4 [transform:translate3d(-33.3333%,-50%,0)] animate-[career-marquee-slide_28s_linear_infinite] [will-change:transform]"
            aria-hidden
          >
            {Array.from({ length: 3 }).map((_, setIndex) => (
              <div className="flex-none flex flex-col gap-2.5 pr-[34px]" key={setIndex}>
                <div className="flex items-center gap-7 whitespace-nowrap text-transparent font-industrial text-[clamp(40px,4.25vw,58px)] font-normal leading-[0.9] tracking-[0.5px] uppercase [-webkit-text-stroke:1.3px_#004fa8] [text-stroke:1.3px_#004fa8]">
                  <span>PASSION</span>
                  <span>FUTURE</span>
                  <span>GROWTH</span>
                  <span>WIN AS ONE</span>
                  <span>INNOVATE</span>
                  <span>PASSION</span>
                  <span>IMPACT</span>
                  <span>WIN AS ONE</span>
                </div>
                <div className="flex items-center gap-7 whitespace-nowrap text-transparent font-industrial text-[clamp(40px,4.25vw,58px)] font-normal leading-[0.9] tracking-[0.5px] uppercase [-webkit-text-stroke:1.3px_#004fa8] [text-stroke:1.3px_#004fa8]">
                  <span>PASSION</span>
                  <span>FUTURE</span>
                  <span>GROWTH</span>
                  <span>WIN AS ONE</span>
                  <span>INNOVATE</span>
                  <span>PASSION</span>
                  <span>IMPACT</span>
                  <span>WIN AS ONE</span>
                </div>
                <div className="flex items-center gap-7 whitespace-nowrap text-transparent font-industrial text-[clamp(40px,4.25vw,58px)] font-normal leading-[0.9] tracking-[0.5px] uppercase [-webkit-text-stroke:1.3px_#004fa8] [text-stroke:1.3px_#004fa8]">
                  <span>PASSION</span>
                  <span>FUTURE</span>
                  <span>GROWTH</span>
                  <span>WIN AS ONE</span>
                  <span>INNOVATE</span>
                  <span>PASSION</span>
                  <span>IMPACT</span>
                  <span>WIN AS ONE</span>
                </div>
              </div>
            ))}
          </div>
          <img
            className="relative z-[2] block w-[min(63.55vw,915px)] h-auto max-h-full aspect-[915/400] object-contain object-center"
            src={assets.career.marqueeSection}
            alt="Delphic team — passion, growth, future, impact, innovate, art and integrity, win as one"
            width={1440}
            height={400}
          />
        </section>

        {/* Innovation — Figma 1:4072 */}
        <section
          className="relative box-border w-screen max-w-[100vw] mx-[calc(50%-50vw)] p-16 bg-[#d8d8d8] bg-[url('/assets/career/innovation-section.png')] bg-[length:100%_100%] bg-center bg-no-repeat max-[1024px]:py-12 max-[1024px]:px-6"
          data-node-id="1:4072"
        >
          <div className="relative flex items-center gap-16 w-full bg-primary border border-primary box-border overflow-hidden max-[1024px]:flex-col max-[1024px]:gap-0" data-node-id="1:4073">
            <div className="relative flex-[0_0_624px] w-[624px] max-w-full p-6 box-border max-[1024px]:flex-none max-[1024px]:w-full" data-node-id="1:4074">
              <div className="absolute top-[31px] right-[-38px] z-[2] pointer-events-none max-[1024px]:top-6 max-[1024px]:right-6" data-node-id="1:4082">
                <PeopleWhiteMark sizeClassName="grid h-[77px] w-[77px] shrink-0 grid-cols-2 grid-rows-2 gap-[3.2px]" />
              </div>
              <div className="flex flex-col gap-[13px]">
                <h2 className="m-0 font-industrial text-[34px] font-normal leading-[42.5px] uppercase text-white" data-node-id="1:4077">
                  <span className="block">Driven by innovation,</span>
                  <span className="block">guided by purpose,</span>
                  <span className="block">
                    committed to <em className="not-italic text-[#101010]">growth.</em>
                  </span>
                </h2>
                <p className="m-0 font-clash text-2xl font-medium leading-[30px] text-white/80" data-node-id="1:4079">
                  At Delphic Global, we empower people to think big, take ownership,
                  and create technology solutions that make a difference.
                </p>
              </div>
            </div>
            <div
              className="flex-1 min-w-0 h-[340px] max-[1024px]:w-full max-[1024px]:h-auto max-[1024px]:min-h-[220px]"
              data-node-id="1:4080"
            >
              <img
                className="block w-full h-full object-cover object-center pointer-events-none max-[1024px]:h-auto max-[1024px]:aspect-[624/340]"
                src={assets.career.innovationPhoto}
                alt=""
                width={624}
                height={340}
                data-node-id="1:4081"
              />
            </div>
          </div>
        </section>

        {/* Application form — Figma 1:4087 */}
        <section className="relative w-full max-w-none min-h-[1016px] mb-[120px] overflow-hidden bg-white box-border max-[640px]:min-h-0 max-[640px]:mb-12" id="career-form" data-node-id="1:4087">
          <div className="relative min-h-[1016px] max-[640px]:min-h-0">
            <video
              className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
              src="/assets/hero/hero-bg.mp4"
              autoPlay
              loop
              muted
              playsInline
              aria-hidden
              data-node-id="1:4088"
            />
            <div className="absolute inset-0 bg-black/34 pointer-events-none" aria-hidden data-node-id="1:4089" />
            <div
              className="absolute top-0 left-0 right-0 h-[400px] bg-white z-[1] pointer-events-none max-[1024px]:h-[460px] max-[768px]:h-[520px] max-[640px]:h-[260px]"
              aria-hidden
              data-node-id="1:4090"
            />

            <div className="relative z-[2] w-full max-w-none box-border px-8 pb-[70px] max-[768px]:px-4 max-[768px]:pb-16 max-[640px]:px-3 max-[640px]:pb-10">
              <header
                className="flex items-start justify-between gap-12 min-h-[276px] mb-8 box-border pt-[50px] px-7 pb-[72px] max-[1024px]:flex-col max-[1024px]:min-h-0 max-[1024px]:mb-6 max-[1024px]:pb-14 max-[768px]:pb-12"
                data-node-id="1:4177"
              >
                <div className="w-[467px] max-w-full" data-node-id="1:4178">
                  <p className="mb-6 font-['Industrial_Gothic_Single_Std',var(--font-industrial)] text-base font-normal not-italic leading-4 tracking-[1.4px] text-primary uppercase" data-node-id="1:4181">
                    cAREERS
                  </p>
                  <h2 className="m-0 font-industrial text-[79px] font-normal uppercase text-[#101010] leading-[73px] tracking-[-2px] max-[768px]:text-[clamp(40px,10vw,79px)] max-[768px]:leading-[1.05]" data-node-id="1:4182">
                    <span className="block">apply aND </span>
                    <span className="block">
                      build THE{' '}
                      <span className="text-primary">FUTURE.</span>
                    </span>
                  </h2>
                  <p className="mt-6 mr-0 mb-8 ml-0 max-w-[423px] font-clash text-base font-medium leading-[22.75px] text-ink/80 max-[768px]:mb-10" data-node-id="1:4184">
                    We&apos;re always looking for curious minds, bold thinkers, and
                    passionate individuals to join our mission.
                  </p>
                </div>
                <div className="relative flex flex-col items-end gap-[70px] flex-1 min-w-0 max-[1024px]:items-start max-[1024px]:gap-8" data-node-id="1:4185">
                  <img
                    className="block w-[55px] h-auto object-contain"
                    src={assets.career.form.delphicLogo}
                    alt="Delphic"
                    data-node-id="1:4186"
                  />
                  <p
                    className="m-0 font-industrial text-[160px] font-normal leading-[157px] tracking-[2px] uppercase text-right whitespace-nowrap text-transparent [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill] pointer-events-none max-[1024px]:text-[clamp(64px,12vw,120px)] max-[1024px]:leading-none max-[1024px]:text-left max-[1024px]:whitespace-normal max-[640px]:hidden"
                    aria-hidden
                    data-node-id="1:4187"
                  >
                    join ouR tEAM
                  </p>
                </div>
              </header>

              <div
                className="flex items-stretch gap-16 w-full max-w-[1500px] mt-[43px] mx-auto box-border py-px pl-[49px] border border-[#333] rounded-[48px] bg-white/60 backdrop-blur-[4px] overflow-hidden max-[1024px]:flex-col max-[1024px]:gap-0 max-[1024px]:px-8 max-[1024px]:py-px max-[768px]:overflow-visible max-[640px]:rounded-3xl max-[640px]:px-4 max-[640px]:pl-4"
                data-node-id="1:4091"
              >
                <form className="flex-1 min-w-0 box-border py-12" onSubmit={(e) => e.preventDefault()}>
                  <h3 className="mt-0 mr-0 mb-12 ml-0 font-industrial text-[52px] font-normal leading-10 uppercase text-primary" data-node-id="1:4095">
                    <span className="text-white">tell us about</span> yOU.
                  </h3>
                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-2 gap-6 max-[1024px]:grid-cols-1">
                      <label className="block m-0">
                        <input
                          className="w-full box-border rounded-full border border-primary px-[25px] py-[17px] font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010]"
                          type="text"
                          name="name"
                          placeholder="Full Name *"
                          required
                        />
                      </label>
                      <label className="block m-0">
                        <input
                          className="w-full box-border rounded-full border border-primary px-[25px] py-[17px] font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010]"
                          type="email"
                          name="email"
                          placeholder="Email Address *"
                          required
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-6 max-[1024px]:grid-cols-1">
                      <label className="flex items-center gap-3 border border-primary rounded-full px-[25px] py-[17px] box-border m-0">
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <span className="h-3.5 w-5 rounded bg-[linear-gradient(180deg,#ff8904_0%,#fff_50%,#00a63e_100%)]" aria-hidden />
                          <img
                            className="block h-3.5 w-3.5"
                            src={assets.career.form.flagChevron}
                            alt=""
                            width={14}
                            height={14}
                          />
                        </span>
                        <input
                          className="w-full flex-1 min-w-0 rounded-full border-0 p-0 font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010]"
                          type="tel"
                          name="phone"
                          placeholder="+91"
                        />
                      </label>
                      <label className="block m-0">
                        <input
                          className="w-full box-border rounded-full border border-primary px-[25px] py-[17px] font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010]"
                          type="url"
                          name="resume"
                          placeholder="Resume / Portfolio Link*"
                        />
                      </label>
                    </div>
                    <label className="block m-0">
                      <textarea
                        className="w-full box-border min-h-32 rounded-[32px] border border-primary p-[25px] font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010] resize-y"
                        name="about"
                        placeholder="Tell us about yourself*"
                        rows={4}
                        required
                      />
                    </label>
                  </div>
                  <div className="flex items-center justify-between gap-6 mt-12 flex-wrap">
                    <p className="flex-[1_1_280px] m-0 font-clash text-sm font-normal leading-5 text-black/80">
                      By Submitting this form, I confirm that I have read &amp; accept
                      the <a className="text-primary font-medium no-underline" href="#">privacy policy.</a>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-4 rounded-full border-0 bg-white px-8 py-4 font-clash text-base font-medium leading-6 text-black cursor-pointer shrink-0"
                    >
                      Send A Message
                      <img className="block h-5 w-5" src={assets.career.form.arrow} alt="" width={24} height={24} />
                    </button>
                  </div>
                </form>

                <aside
                  className="flex-[0_0_500px] w-[500px] max-w-full -mt-px -mr-px -mb-px ml-0 box-border py-12 px-6 bg-primary rounded-[0_47px_47px_0] self-stretch max-[1024px]:flex-none max-[1024px]:w-full max-[1024px]:rounded-[0_0_48px_48px] max-[640px]:rounded-3xl max-[640px]:px-4 max-[640px]:py-8"
                  data-node-id="1:4127"
                >
                  <h3 className="mt-0 mr-0 mb-4 ml-0 font-clash text-3xl font-semibold leading-9 text-white" data-node-id="1:4130">Working With Us.</h3>
                  <p className="mt-0 mr-0 mb-8 ml-0 font-clash text-base font-normal leading-[26px] text-white" data-node-id="1:4133">
                    We foster a culture of ownership, collaboration, and continuous
                    learning. A place where diverse perspectives come together to
                    build meaningful solutions.
                  </p>
                  <div className="grid grid-cols-2 gap-3 max-[1024px]:gap-3" data-node-id="1:4134">
                    {CAREER_VALUES.map((value) => (
                      <article key={value.title} className="p-4 bg-white rounded-3xl text-[#111110] box-border">
                        <div className="flex items-center justify-center h-10 w-10 mb-3 rounded-[14px] bg-[#e8e7e1]">
                          <img className="block h-[18px] w-[18px]" src={value.icon} alt="" width={18} height={18} />
                        </div>
                        <h4 className="mt-0 mr-0 mb-2 ml-0 font-clash text-sm font-semibold leading-5 text-[#111110]">{value.title}</h4>
                        <p className="m-0 font-clash text-[10px] font-normal leading-[13px] text-[#7a7970]">{value.desc}</p>
                      </article>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
