import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { submitCareerForm } from '../api/career';
import { assets } from '../assets';
import { MissionDelphicMark } from '../components/MissionDelphicMark';
import { PeopleWhiteMark } from '../components/PeopleWhiteMark';
import {
  cardStagger,
  fadeInLeft,
  fadeInRight,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from '../components/animations';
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

const fieldInputClasses =
  'w-full box-border rounded-full border border-primary px-5 py-3.5 font-clash text-base leading-6 font-normal text-[#101010] bg-white/90 placeholder:text-[#101010]/70 max-[640px]:text-[15px] max-[640px]:py-3';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const feedbackColors: Record<FormStatus, string> = {
  idle: '',
  submitting: '',
  success: ' text-[#0a5c2e]',
  error: ' text-[#b42318]',
};

export function CareerPage() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await submitCareerForm({
        name: String(formData.get('name') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        phone: String(formData.get('phone') ?? '').trim() || undefined,
        resume: String(formData.get('resume') ?? '').trim(),
        about: String(formData.get('about') ?? '').trim(),
      });

      setStatus('success');
      setFeedback(response.message);
      form.reset();
    } catch (error) {
      setStatus('error');
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      );
    }
  }

  return (
    <PageLayout>
      <div className="page" data-node-id="1:4015">
        {/* Hero */}
        <section className="relative box-border w-full overflow-hidden pb-10 max-[640px]:pb-6" data-node-id="1:4017">
          <div className="relative box-border w-full overflow-hidden isolate p-12 max-[640px]:p-4 max-[640px]:p-3">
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
            <div className="relative z-[1] box-border bg-white pt-7 px-9 pb-4 max-[640px]:px-5 max-[640px]:pt-5 max-[640px]:pb-4 max-[640px]:px-4">
              <div className="flex items-start justify-between gap-[84px] w-full mx-auto mb-10 max-[640px]:flex-col max-[640px]:gap-6 max-[640px]:mb-6">
                <motion.div
                  className="flex-1 min-w-0 max-w-[534px] flex flex-col gap-3 max-[640px]:max-w-none"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInLeft}
                >
                  <h1 className="display-heading home-section-heading m-0 text-[clamp(52px,6vw,87px)] font-normal leading-[0.92] tracking-[-2px] max-[640px]:text-[clamp(36px,8vw,72px)]">
                    <span className="block leading-[inherit] text-primary">
                      Join our team and reshape
                    </span>
                    <span className="block leading-[inherit] text-[#101010]">
                      the future.
                    </span>
                  </h1>
                  <div className="flex flex-col gap-6 items-start w-full max-w-[534px] max-[640px]:gap-4 max-[640px]:max-w-none">
                    <p className="body-text m-0 max-w-[480px] text-black max-[640px]:max-w-none">
                      We are a team of innovators, problem solvers, and dreamers
                      building technology solutions that create real impact. Join us
                      and grow your career while shaping the future.
                    </p>
                    <a
                      href="#career-form"
                      className="relative inline-flex items-center gap-2 rounded-full border-0 bg-primary px-6 py-3.5 font-clash text-[17px] font-medium leading-5 tracking-[-0.1px] text-white no-underline cursor-pointer shadow-[0_0_2px_rgba(0,0,0,0.1),0_1px_8px_rgba(0,0,0,0.1),inset_3px_3px_0.5px_-3.5px_#ffffff,inset_2px_2px_0.5px_-2px_#262626,inset_-2px_-2px_0.5px_-2px_#262626,inset_0_0_0_1px_#a6a6a6,inset_0_0_8px_#f2f2f2] max-[640px]:w-full max-[640px]:justify-center"
                    >
                      <span>Join Our Team</span>
                      <img className="block h-6 w-6" src={assets.career.ctaArrow} alt="" width={24} height={24} loading="lazy" decoding="async" />
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  className="flex-[0_0_345px] w-[345px] max-w-full flex flex-col items-end justify-between self-stretch gap-6 max-[640px]:flex-none max-[640px]:w-full max-[640px]:items-center max-[640px]:gap-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInRight}
                >
                  <img
                    className="block w-[345px] max-w-full h-auto flex-none object-contain max-[640px]:w-[min(100%,280px)]"
                    src={assets.career.collagePill}
                    alt=""
                    width={345}
                    height={165}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="flex items-end justify-end gap-[13px] w-full max-[640px]:justify-center">
                    <img
                      className="w-[248px] h-auto max-h-[125.54px] object-contain max-[640px]:w-[min(60vw,200px)]"
                      src={assets.career.wordmark}
                      alt=""
                      width={248}
                      height={126}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="font-global text-3xl font-semibold leading-normal text-ink/70 mb-2.5 max-[640px]:text-2xl max-[640px]:mb-1">
                      Global
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee + team photo */}
        <section
          className="relative box-border w-full mb-10 aspect-[1440/400] flex items-center justify-center overflow-hidden isolate bg-[#004fa8] rounded-2xl max-[640px]:mb-6 max-[640px]:aspect-[16/10] max-[640px]:aspect-[4/3] max-[640px]:rounded-xl"
          data-node-id="1:4040"
        >
          <div
            className="absolute left-0 top-1/2 z-[1] flex w-max min-w-[300%] bg-white pt-3 pb-4 [transform:translate3d(-33.3333%,-50%,0)] animate-[career-marquee-slide_28s_linear_infinite] [will-change:transform] max-[640px]:pt-2 max-[640px]:pb-3"
            aria-hidden
          >
            {Array.from({ length: 3 }).map((_, setIndex) => (
              <div className="flex-none flex flex-col gap-2.5 pr-[34px] max-[640px]:gap-2 max-[640px]:pr-6" key={setIndex}>
                {Array.from({ length: 3 }).map((__, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex items-center gap-7 whitespace-nowrap text-transparent font-industrial text-[clamp(40px,4.25vw,58px)] font-normal leading-[0.9] tracking-[0.5px] uppercase [-webkit-text-stroke:1.3px_#004fa8] [text-stroke:1.3px_#004fa8] max-[640px]:gap-4 max-[640px]:text-[clamp(28px,7vw,40px)]"
                  >
                    <span>PASSION</span>
                    <span>FUTURE</span>
                    <span>GROWTH</span>
                    <span>WIN AS ONE</span>
                    <span>INNOVATE</span>
                    <span>PASSION</span>
                    <span>IMPACT</span>
                    <span>WIN AS ONE</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <motion.img
            className="relative z-[2] block w-[min(63.55vw,915px)] h-auto max-h-full aspect-[915/400] object-contain object-center max-[640px]:w-[min(92vw,640px)] max-[640px]:w-[94vw]"
            src={assets.career.teamPhoto}
            alt="Delphic team — passion, growth, future, impact, innovate, art and integrity, win as one"
            width={915}
            height={400}
            loading="lazy"
            decoding="async"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
          />
        </section>

        {/* Innovation */}
        <section
          className="relative box-border w-full p-16 bg-[#d8d8d8] bg-[url('/assets/career/innovation-section.png')] bg-[length:100%_100%] bg-center bg-no-repeat max-[640px]:px-4 max-[640px]:py-8 max-[640px]:px-3 max-[640px]:py-6"
          data-node-id="1:4072"
        >
          <motion.div
            className="relative flex items-center gap-16 w-full bg-primary border border-primary box-border overflow-hidden max-[640px]:flex-col max-[640px]:gap-0"
            data-node-id="1:4073"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainerCards}
          >
            <motion.div
              className="relative flex-[0_0_624px] w-[624px] max-w-full p-6 box-border max-[640px]:flex-none max-[640px]:w-full max-[640px]:px-5 max-[640px]:py-6 max-[640px]:pr-16"
              data-node-id="1:4074"
              variants={fadeInLeft}
            >
              <div
                className="absolute top-[31px] right-[-38px] z-[2] pointer-events-none max-[640px]:top-5 max-[640px]:right-4"
                data-node-id="1:4082"
              >
                <PeopleWhiteMark sizeClassName="grid h-[77px] w-[77px] shrink-0 grid-cols-2 grid-rows-2 gap-[3.2px] max-[640px]:h-14 max-[640px]:w-14 max-[640px]:gap-[2.5px]" />
              </div>
              <div className="flex flex-col gap-[13px] max-[640px]:gap-3">
                <h2
                  className="display-heading home-section-heading m-0 text-[34px] leading-[42.5px] tracking-[-2px] text-white max-[640px]:text-[clamp(36px,8vw,72px)] min-[641px]:text-[34px] min-[641px]:leading-[42.5px]"
                  data-node-id="1:4077"
                >
                  <span className="block leading-[inherit]">Driven by innovation,</span>
                  <span className="block leading-[inherit]">guided by purpose,</span>
                  <span className="block leading-[inherit]">
                    committed to <em className="not-italic text-[#101010]">growth.</em>
                  </span>
                </h2>
                <p
                  className="body-text m-0 text-white/80"
                  data-node-id="1:4079"
                >
                  At Delphic Global, we empower people to think big, take ownership,
                  and create technology solutions that make a difference.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex-1 min-w-0 h-[340px] max-[640px]:w-full max-[640px]:h-auto max-[640px]:min-h-[200px]"
              data-node-id="1:4080"
              variants={fadeInRight}
            >
              <img
                className="block w-full h-full object-cover object-center pointer-events-none max-[640px]:h-auto max-[640px]:aspect-[16/10] max-[640px]:aspect-[4/3]"
                src={assets.career.innovationPhoto}
                alt=""
                width={624}
                height={340}
                loading="lazy"
                decoding="async"
                data-node-id="1:4081"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Application form */}
        <section
          className="relative w-full max-w-none min-h-[1016px] mb-[120px] overflow-hidden bg-white box-border max-[640px]:min-h-0 max-[640px]:mb-8"
          id="career-form"
          data-node-id="1:4087"
        >
          <div className="relative min-[641px]:min-h-[1016px]">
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
              className="absolute top-0 left-0 right-0 h-[400px] bg-white z-[1] pointer-events-none max-[640px]:hidden"
              aria-hidden
              data-node-id="1:4090"
            />

            <div className="relative z-[2] w-full max-w-none box-border px-15 pb-16 max-[640px]:px-4 max-[640px]:pb-6 min-[641px]:pb-[70px]">
              <header
                className="flex items-start justify-between gap-12 min-h-[276px] mb-8 box-border pt-[50px] max-[640px]:relative max-[640px]:mx-[-1rem] max-[640px]:flex-col max-[640px]:min-h-0 max-[640px]:gap-0 max-[640px]:bg-white max-[640px]:mb-3 max-[640px]:px-4 max-[640px]:pt-4 max-[640px]:pb-4"
                data-node-id="1:4177"
              >
                <motion.div
                  className="w-[467px] max-w-full"
                  data-node-id="1:4178"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInLeft}
                >
                  <p className="section-label" data-node-id="1:4181">
                    Careers
                  </p>
                  <h2
                    className="display-heading home-section-heading m-0 text-[clamp(48px,5.5vw,79px)] font-normal text-[#101010] leading-[0.92] tracking-[-2px] max-[640px]:text-[clamp(28px,7.5vw,48px)]"
                    data-node-id="1:4182"
                  >
                    <span className="block leading-[inherit]">apply aND </span>
                    <span className="block leading-[inherit]">
                      build THE{' '}
                      <span className="text-primary">FUTURE.</span>
                    </span>
                  </h2>
                  <p
                    className="body-text mt-3 mr-0 mb-0 ml-0 max-w-[423px] max-[640px]:mt-2 max-[640px]:max-w-none min-[641px]:mt-6"
                    data-node-id="1:4184"
                  >
                    We&apos;re always looking for curious minds, bold thinkers, and
                    passionate individuals to join our mission.
                  </p>
                </motion.div>
                <motion.div
                  className="relative hidden min-w-0 flex-col items-end gap-[70px] flex-1 min-[641px]:flex"
                  data-node-id="1:4185"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInRight}
                >
                  <div className="max-[640px]:hidden">
                    <MissionDelphicMark sizeClassName="h-28 w-28 max-[640px]:h-20 max-[640px]:w-20" />
                  </div>
                  <p
                    className="m-0 font-industrial text-[160px] font-normal leading-[157px] tracking-[2px] uppercase text-right whitespace-nowrap text-transparent [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill] pointer-events-none max-[1200px]:text-left max-[1200px]:whitespace-normal max-[1200px]:text-[clamp(72px,14vw,160px)] max-[1200px]:leading-none max-[640px]:hidden"
                    aria-hidden
                    data-node-id="1:4187"
                  >
                    join ouR tEAM
                  </p>
                </motion.div>
              </header>

              <motion.div
                className="flex items-stretch gap-16 w-full max-w-[1500px] mt-[43px] mx-auto box-border py-px pl-[49px] border border-[#333] rounded-[48px] bg-white/80 backdrop-blur-[4px] overflow-hidden max-[640px]:flex-col max-[1200px]:gap-0 max-[1200px]:px-8 max-[1200px]:py-px max-[640px]:mt-2 max-[640px]:rounded-3xl max-[640px]:border-[#333]/60 max-[640px]:bg-white/90 max-[640px]:px-0 max-[640px]:pl-0"
                data-node-id="1:4091"
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeUp}
              >
                <form
                  className="flex-1 min-w-0 box-border px-8 py-12 max-[640px]:px-5 max-[640px]:py-6"
                  onSubmit={handleSubmit}
                >
                  <h3
                    className="mt-0 mr-0 mb-8 ml-0 font-industrial text-[52px] font-normal leading-tight tracking-normal uppercase text-primary max-[640px]:mb-6 max-[640px]:text-[clamp(26px,7vw,40px)] max-[640px]:leading-[1.15]"
                    data-node-id="1:4095"
                  >
                    <span className="text-white">tell us about</span> yOU.
                  </h3>
                  <div className="flex flex-col gap-4 max-[640px]:gap-3.5">
                    <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1 max-[640px]:gap-3">
                      <label className="block m-0">
                        <input
                          className={fieldInputClasses}
                          type="text"
                          name="name"
                          placeholder="Full Name *"
                          required
                        />
                      </label>
                      <label className="block m-0">
                        <input
                          className={fieldInputClasses}
                          type="email"
                          name="email"
                          placeholder="Email Address *"
                          required
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1 max-[640px]:gap-3">
                      <label className="flex items-center gap-3 border border-primary rounded-full px-5 py-3.5 box-border m-0 bg-white/90 max-[640px]:py-3">
                        <span className="inline-flex items-center gap-1 shrink-0" aria-hidden>
                          <span className="h-3.5 w-5 rounded bg-[linear-gradient(180deg,#ff8904_0%,#fff_50%,#00a63e_100%)]" />
                          <img
                            className="block h-3.5 w-3.5"
                            src={assets.career.form.flagChevron}
                            alt=""
                            width={14}
                            height={14}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <input
                          className="w-full flex-1 min-w-0 rounded-full border-0 p-0 font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010] max-[640px]:text-[15px]"
                          type="tel"
                          name="phone"
                          placeholder="+91"
                        />
                      </label>
                      <label className="block m-0">
                        <input
                          className={fieldInputClasses}
                          type="url"
                          name="resume"
                          placeholder="Resume / Portfolio Link*"
                          required
                        />
                      </label>
                    </div>
                    <label className="block m-0">
                      <textarea
                        className="w-full box-border min-h-28 rounded-3xl border border-primary p-4 font-clash text-base leading-6 font-normal text-[#101010] bg-white/90 placeholder:text-[#101010]/70 resize-y max-[640px]:min-h-24 max-[640px]:text-[15px]"
                        name="about"
                        placeholder="Tell us about yourself*"
                        rows={3}
                        required
                      />
                    </label>
                  </div>

                  {feedback ? (
                    <p
                      className={`mt-0 mr-0 mb-6 ml-0 font-clash text-sm leading-5 font-medium${feedbackColors[status]}`}
                      role={status === 'error' ? 'alert' : 'status'}
                    >
                      {feedback}
                    </p>
                  ) : null}

                  <div className="flex flex-col items-stretch gap-4 mt-8 max-[640px]:mt-6">
                    <p className="m-0 font-clash text-xs leading-5 font-normal text-black/75 max-[640px]:text-[13px]">
                      By Submitting this form, I confirm that I have read &amp; accept
                      the <a className="text-primary font-medium no-underline" href="#">privacy policy.</a>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-primary/20 bg-white px-6 py-3.5 font-clash text-base leading-6 font-medium text-black cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 min-[641px]:w-auto min-[641px]:self-end min-[641px]:px-8 min-[641px]:py-4"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? 'Sending…' : 'Send A Message'}
                      <img className="block h-5 w-5" src={assets.career.form.arrow} alt="" width={24} height={24} loading="lazy" decoding="async" />
                    </button>
                  </div>
                </form>

                <aside
                  className="flex-[0_0_500px] w-[500px] max-w-full -mt-px -mr-px -mb-px ml-0 box-border py-12 px-6 bg-primary rounded-[0_47px_47px_0] self-stretch max-[640px]:flex-none max-[640px]:w-full max-[640px]:rounded-[0_0_24px_24px] max-[640px]:px-5 max-[640px]:py-6"
                  data-node-id="1:4127"
                >
                  <h3 className="mt-0 mr-0 mb-3 ml-0 font-clash text-2xl font-semibold leading-8 text-white max-[640px]:text-xl" data-node-id="1:4130">
                    Working With Us.
                  </h3>
                  <p className="mt-0 mr-0 mb-6 ml-0 font-clash text-sm leading-6 font-normal text-white/90 max-[640px]:mb-4" data-node-id="1:4133">
                    We foster a culture of ownership, collaboration, and continuous
                    learning. A place where diverse perspectives come together to
                    build meaningful solutions.
                  </p>
                  <motion.div
                    className="grid grid-cols-2 gap-3 max-[480px]:grid-cols-1"
                    data-node-id="1:4134"
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={staggerContainerCards}
                  >
                    {CAREER_VALUES.map((value) => (
                      <motion.article
                        key={value.title}
                        className="p-4 bg-white rounded-3xl text-[#111110] box-border max-[640px]:p-3.5"
                        variants={cardStagger}
                      >
                        <div className="flex items-center justify-center h-10 w-10 mb-3 rounded-[14px] bg-[#e8e7e1]">
                          <img className="block h-[18px] w-[18px]" src={value.icon} alt="" width={18} height={18} loading="lazy" decoding="async" />
                        </div>
                        <h4 className="mt-0 mr-0 mb-2 ml-0 font-clash text-sm font-semibold leading-5 text-[#111110]">{value.title}</h4>
                        <p className="m-0 font-clash text-[10px] font-normal leading-[13px] text-[#7a7970] max-[640px]:text-[11px] max-[640px]:leading-4">{value.desc}</p>
                      </motion.article>
                    ))}
                  </motion.div>
                </aside>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
