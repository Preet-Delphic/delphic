import { type FormEvent, useState } from 'react';
import { submitContactForm } from '../api/contact';
import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';

const clientLogos = assets.contact.logos;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const feedbackColors: Record<FormStatus, string> = {
  idle: '',
  submitting: '',
  success: ' text-[#0a5c2e]',
  error: ' text-[#b42318]',
};

const fieldInputClasses =
  'w-full box-border rounded-full border border-primary px-[25px] py-[17px] font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010]';

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await submitContactForm({
        name: String(formData.get('name') ?? '').trim(),
        company: String(formData.get('company') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        phone: String(formData.get('phone') ?? '').trim() || undefined,
        message: String(formData.get('message') ?? '').trim(),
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
    <section className="frame box-border max-w-none min-h-[1016px] mb-[120px] overflow-hidden bg-white" id="contact" data-node-id="1:1178">
      <div className="relative min-h-[1016px]">
        <video
          className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
          src="/assets/hero/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
          data-node-id="1:1179"
        />
        <div className="absolute inset-0 bg-black/34 pointer-events-none" aria-hidden data-node-id="1:1180" />

        <div className="absolute top-0 left-0 right-0 z-[1] h-[380px] bg-white pointer-events-none" aria-hidden data-node-id="1:1181" />

        <div className="relative z-[2] box-border w-full max-w-none px-15 pb-[100px] max-[768px]:px-6">
          <div className="box-border flex min-h-[276px] items-start justify-between gap-12 pt-[50px] pb-12 max-[1200px]:min-h-0 max-[1200px]:flex-col max-[1200px]:pb-6" data-node-id="1:1252">
            <div className="w-[467px] max-w-full" data-node-id="1:1253">
              <p className="section-label" data-node-id="1:1256">
                Contact US
              </p>
              <h2
                className="m-0 font-industrial text-[79px] leading-[73px] font-normal tracking-[-2px] text-[#101010] uppercase max-[768px]:text-[clamp(40px,10vw,79px)] max-[768px]:leading-[1.05]"
                data-node-id="1:1257"
              >
                <span className="block">Let&apos;s Start </span>
                <span className="block">
                  <span>a </span>
                  <span className="text-primary">Conversation.</span>
                </span>
              </h2>
              <p className="mt-6 mr-0 mb-0 ml-0 pb-2 max-w-[423px] font-clash text-base leading-[22.75px] font-medium text-ink/80" data-node-id="1:1259">
                We&apos;re here to answer your questions, discuss your ideas, and
                help you build what&apos;s next.
              </p>
            </div>

            <div className="relative flex min-w-0 flex-1 flex-col items-end gap-[70px] pt-0 max-[1200px]:w-full max-[1200px]:items-start" data-node-id="1:1260">
              <div data-node-id="1:1261">
                <MissionDelphicMark sizeClassName="h-28 w-28" />
              </div>
              <p
                className="m-0 pointer-events-none text-right font-industrial text-[160px] leading-[157px] font-normal tracking-[2px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill] max-[1200px]:text-left max-[1200px]:whitespace-normal max-[1200px]:text-[clamp(72px,14vw,160px)] max-[1200px]:leading-none"
                aria-hidden
                data-node-id="1:1266"
              >
                Contact Us
              </p>
            </div>
          </div>

          <div
            className="box-border mx-auto mt-[43px] flex w-full max-w-[1376px] items-stretch gap-16 overflow-hidden rounded-[48px] border border-[#333] bg-white/60 py-px pl-[49px] backdrop-blur-[4px] max-[1200px]:flex-col max-[1200px]:gap-0 max-[1200px]:px-8 max-[1200px]:py-px max-[768px]:mt-6 max-[768px]:rounded-3xl"
            data-node-id="1:1182"
          >
            <form
              className="box-border min-w-0 flex-1 py-12"
              onSubmit={handleSubmit}
              data-node-id="1:1183"
            >
              <h3
                className="mt-0 mr-0 mb-12 ml-0 font-industrial text-[52px] leading-10 font-normal tracking-normal text-primary uppercase max-[768px]:text-[clamp(32px,8vw,52px)] max-[768px]:leading-[1.1]"
                data-node-id="1:1186"
              >
                <span className="text-white">Discuss Your Project</span>
                <span> With Us,</span>
              </h3>

              <div className="flex flex-col gap-6" data-node-id="1:1187">
                <div className="grid grid-cols-2 gap-6 max-[768px]:grid-cols-1" data-node-id="1:1188">
                  <label className="block m-0" data-node-id="1:1189">
                    <input className={fieldInputClasses} type="text" name="name" placeholder="Full Name *" required />
                  </label>
                  <label className="block m-0" data-node-id="1:1192">
                    <input
                      className={fieldInputClasses}
                      type="text"
                      name="company"
                      placeholder="Company Name *"
                      required
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-6 max-[768px]:grid-cols-1" data-node-id="1:1195">
                  <label className="m-0 box-border flex items-center gap-3 rounded-full border border-primary px-[25px] py-[17px]" data-node-id="1:1196">
                    <span className="inline-flex shrink-0 items-center gap-1" aria-hidden>
                      <span className="h-3.5 w-5 rounded bg-[linear-gradient(180deg,#ff8904_0%,#fff_50%,#00a63e_100%)]" />
                      <img
                        className="block h-3.5 w-3.5"
                        src={assets.contact.flagChevron}
                        alt=""
                      />
                    </span>
                    <input className="w-full flex-1 min-w-0 rounded-full border-0 p-0 font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010]" type="tel" name="phone" placeholder="+91" />
                  </label>
                  <label className="block m-0" data-node-id="1:1204">
                    <input className={fieldInputClasses} type="email" name="email" placeholder="Email *" required />
                  </label>
                </div>

                <label className="block m-0" data-node-id="1:1207">
                  <textarea
                    className="w-full box-border min-h-32 rounded-[32px] border border-primary p-[25px] font-clash text-base leading-6 font-normal text-[#101010] bg-transparent placeholder:text-[#101010] resize-y"
                    name="message"
                    rows={3}
                    placeholder="About Your Project *"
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

              <div className="mt-12 flex flex-wrap items-center justify-between gap-6" data-node-id="1:1210">
                <p className="m-0 flex-[1_1_280px] font-clash text-sm leading-5 font-normal text-black/80" data-node-id="1:1212">
                  By sending this form, I confirm that I have read &amp; accept the{' '}
                  <a className="text-primary font-medium no-underline" href="#privacy">privacy policy.</a>
                </p>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-4 rounded-full border-0 bg-white px-8 py-4 font-clash text-base leading-6 font-medium text-black cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                  disabled={status === 'submitting'}
                  data-node-id="1:1213"
                >
                  <span>{status === 'submitting' ? 'Sending…' : 'Send A Message'}</span>
                  <img className="block h-5 w-5" src={assets.contact.arrow} alt="" width={20} height={20} />
                </button>
              </div>
            </form>

            <aside className="box-border w-[500px] max-w-full flex-[0_0_500px] self-stretch -mt-px -mr-px -mb-px rounded-[0_47px_47px_0] bg-primary py-12 px-6 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:rounded-[0_0_48px_48px]" data-node-id="1:1219">
              <h3 className="mt-0 mr-0 mb-4 ml-0 font-clash text-3xl leading-9 font-semibold text-white" data-node-id="1:1222">
                <span className="block">Driven by Trust, Backed by</span>
                <span className="block">Results</span>
              </h3>
              <p className="mt-0 mr-0 mb-8 ml-0 font-clash text-base leading-[26px] font-normal text-white" data-node-id="1:1225">
                Our work speaks through the trust placed in us by top names across
                the globe.
              </p>
              <div className="grid grid-cols-4 gap-4 max-[768px]:grid-cols-2" data-node-id="1:1226">
                {clientLogos.map((logo) => (
                  <div key={logo} className="box-border flex min-h-24 items-center justify-center rounded-[32px] bg-white px-4 py-2">
                    <img className="block h-auto w-auto max-w-full max-h-14 object-contain" src={logo} alt="" />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
