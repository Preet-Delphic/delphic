import { type FormEvent, useState } from 'react';
import { submitContactForm } from '../api/contact';
import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';
import { LogoMarquee } from './LogoMarquee';

const clientLogos = assets.contact.logos;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const feedbackColors: Record<FormStatus, string> = {
  idle: '',
  submitting: '',
  success: ' text-[#0a5c2e]',
  error: ' text-[#b42318]',
};

const fieldInputClasses =
  'w-full box-border rounded-full border border-primary px-5 py-3.5 font-clash text-base leading-6 font-normal text-[#101010] bg-white/90 placeholder:text-[#101010]/70 max-[1024px]:text-[15px] max-[1024px]:py-3';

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
    <section className="frame box-border max-w-none overflow-hidden bg-white max-[1024px]:mb-0 min-[1025px]:min-h-[1016px] min-[1025px]:mb-[120px]" id="contact" data-node-id="1:1178">
      <div className="relative min-[1025px]:min-h-[1016px]">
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

        <div className="absolute top-0 left-0 right-0 z-[1] h-[380px] bg-white pointer-events-none max-[1024px]:h-[200px] max-[640px]:h-[180px]" aria-hidden data-node-id="1:1181" />

        <div className="relative z-[2] box-border w-full max-w-none px-15 pb-16 max-[1024px]:px-4 max-[1024px]:pb-6 min-[1025px]:pb-[100px]">
          <div className="box-border flex min-h-0 items-start justify-between gap-8 pt-8 pb-4 max-[1200px]:flex-col max-[1024px]:gap-4 max-[1024px]:pt-4 max-[1024px]:pb-2 min-[1025px]:min-h-[276px] min-[1025px]:gap-12 min-[1025px]:pt-[50px] min-[1025px]:pb-12" data-node-id="1:1252">
            <div className="w-[467px] max-w-full" data-node-id="1:1253">
              <p className="section-label" data-node-id="1:1256">
                Contact US
              </p>
              <h2
                className="m-0 font-industrial text-[79px] leading-[73px] font-normal tracking-[-2px] text-[#101010] uppercase max-[1024px]:text-[clamp(28px,7.5vw,48px)] max-[1024px]:leading-[1.02]"
                data-node-id="1:1257"
              >
                <span className="block">Let&apos;s Start </span>
                <span className="block">
                  <span>a </span>
                  <span className="text-primary">Conversation.</span>
                </span>
              </h2>
              <p className="mt-3 mr-0 mb-0 ml-0 max-w-[423px] font-clash text-[15px] leading-snug font-medium text-ink/80 max-[1024px]:max-w-none min-[1025px]:mt-6 min-[1025px]:text-base min-[1025px]:leading-[22.75px] min-[1025px]:pb-2" data-node-id="1:1259">
                We&apos;re here to answer your questions, discuss your ideas, and
                help you build what&apos;s next.
              </p>
            </div>

            <div className="relative flex min-w-0 flex-1 flex-col items-end gap-[70px] pt-0 max-[1200px]:w-full max-[1200px]:items-start max-[640px]:gap-8" data-node-id="1:1260">
              <div className="max-[640px]:hidden" data-node-id="1:1261">
                <MissionDelphicMark sizeClassName="h-28 w-28" />
              </div>
              <p
                className="m-0 pointer-events-none text-right font-industrial text-[160px] leading-[157px] font-normal tracking-[2px] whitespace-nowrap text-transparent uppercase [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(0,72,160,0.35)] [paint-order:stroke_fill] max-[1200px]:text-left max-[1200px]:whitespace-normal max-[1200px]:text-[clamp(72px,14vw,160px)] max-[1200px]:leading-none max-[640px]:hidden"
                aria-hidden
                data-node-id="1:1266"
              >
                Contact Us
              </p>
            </div>
          </div>

          <div
            className="box-border mx-auto mt-[43px] flex w-full max-w-[1376px] items-stretch gap-16 overflow-hidden rounded-[48px] border border-[#333] bg-white/80 py-px pl-[49px] backdrop-blur-[4px] max-[1200px]:flex-col max-[1200px]:gap-0 max-[1200px]:px-8 max-[1200px]:py-px max-[1024px]:mt-4 max-[1024px]:overflow-visible max-[1024px]:rounded-3xl max-[1024px]:border-[#333]/60 max-[1024px]:bg-white/90 max-[1024px]:px-0 max-[1024px]:pl-0"
            data-node-id="1:1182"
          >
            <form
              className="box-border min-w-0 flex-1 px-8 py-12 max-[1024px]:px-5 max-[1024px]:py-6"
              onSubmit={handleSubmit}
              data-node-id="1:1183"
            >
              <h3
                className="mt-0 mr-0 mb-8 ml-0 font-industrial text-[52px] leading-tight font-normal tracking-normal text-primary uppercase max-[1024px]:mb-6 max-[1024px]:text-[clamp(26px,7vw,40px)] max-[1024px]:leading-[1.15]"
                data-node-id="1:1186"
              >
                <span className="text-white">Discuss Your Project</span>
                <span> With Us,</span>
              </h3>

              <div className="flex flex-col gap-4 max-[1024px]:gap-3.5" data-node-id="1:1187">
                <div className="grid grid-cols-2 gap-4 max-[1024px]:grid-cols-1 max-[1024px]:gap-3" data-node-id="1:1188">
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

                <div className="grid grid-cols-2 gap-4 max-[1024px]:grid-cols-1 max-[1024px]:gap-3" data-node-id="1:1195">
                  <label className="m-0 box-border flex items-center gap-3 rounded-full border border-primary bg-white/90 px-5 py-3.5 max-[1024px]:py-3" data-node-id="1:1196">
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
                    className="w-full box-border min-h-28 rounded-3xl border border-primary bg-white/90 p-4 font-clash text-base leading-6 font-normal text-[#101010] placeholder:text-[#101010]/70 resize-y max-[1024px]:min-h-24 max-[1024px]:text-[15px]"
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

              <div className="mt-8 flex flex-col items-stretch gap-4 max-[1024px]:mt-6" data-node-id="1:1210">
                <p className="m-0 font-clash text-xs leading-5 font-normal text-black/75 max-[1024px]:text-[13px]" data-node-id="1:1212">
                  By sending this form, I confirm that I have read &amp; accept the{' '}
                  <a className="text-primary font-medium no-underline" href="#privacy">privacy policy.</a>
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-primary/20 bg-white px-6 py-3.5 font-clash text-base leading-6 font-medium text-black cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 min-[1025px]:w-auto min-[1025px]:self-end min-[1025px]:px-8 min-[1025px]:py-4"
                  disabled={status === 'submitting'}
                  data-node-id="1:1213"
                >
                  <span>{status === 'submitting' ? 'Sending…' : 'Send A Message'}</span>
                  <img className="block h-5 w-5" src={assets.contact.arrow} alt="" width={20} height={20} />
                </button>
              </div>
            </form>

            <aside className="box-border w-[500px] max-w-full flex-[0_0_500px] self-stretch -mt-px -mr-px -mb-px rounded-[0_47px_47px_0] bg-primary py-12 px-6 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:rounded-[0_0_48px_48px] max-[1024px]:px-5 max-[1024px]:py-6 max-[640px]:rounded-[0_0_24px_24px]" data-node-id="1:1219">
              <h3 className="mt-0 mr-0 mb-3 ml-0 font-clash text-2xl leading-8 font-semibold text-white max-[1024px]:text-xl" data-node-id="1:1222">
                <span className="block">Driven by Trust, Backed by</span>
                <span className="block">Results</span>
              </h3>
              <p className="mt-0 mr-0 mb-6 ml-0 font-clash text-sm leading-6 font-normal text-white/90 max-[1024px]:mb-4" data-node-id="1:1225">
                Our work speaks through the trust placed in us by top names across
                the globe.
              </p>
              <div className="max-[1024px]:block min-[1025px]:hidden">
                <LogoMarquee logos={clientLogos} />
              </div>
              <div className="hidden min-[1025px]:grid grid-cols-4 gap-4" data-node-id="1:1226">
                {clientLogos.map((logo) => (
                  <div key={logo} className="box-border flex min-h-24 items-center justify-center rounded-[32px] bg-white px-4 py-2">
                    <img className="block h-auto w-auto max-h-14 max-w-full object-contain" src={logo} alt="" />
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
