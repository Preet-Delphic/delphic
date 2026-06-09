import { type FormEvent, useState } from 'react';
import { submitContactForm } from '../api/contact';
import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';
import './ContactSection.css';

const clientLogos = assets.contact.logos;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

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
    <section className="contact frame" id="contact" data-node-id="1:1178">
      <div className="contact__scene">
        <video
          className="contact__bg-image"
          src="/assets/hero/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
          data-node-id="1:1179"
        />
        <div className="contact__bg-overlay" aria-hidden data-node-id="1:1180" />

        <div className="contact__header-white" aria-hidden data-node-id="1:1181" />

        <div className="contact__inner">
          <div className="contact__intro-row" data-node-id="1:1252">
            <div className="contact__intro" data-node-id="1:1253">
              <p className="contact__label" data-node-id="1:1256">
                Contact US
              </p>
              <h2 className="contact__heading" data-node-id="1:1257">
                <span>Let&apos;s Start </span>
                <span className="contact__heading-line">
                  <span>a </span>
                  <span className="contact__heading-accent">Conversation.</span>
                  <img
                    className="contact__heading-mark"
                    src={assets.expertise.headingAccent}
                    alt=""
                    width={48}
                    height={24}
                  />
                </span>
              </h2>
              <p className="contact__desc" data-node-id="1:1259">
                We&apos;re here to answer your questions, discuss your ideas, and
                help you build what&apos;s next.
              </p>
            </div>

            <div className="contact__decor" data-node-id="1:1260">
              <div className="contact__mark-wrap" data-node-id="1:1261">
                <MissionDelphicMark />
              </div>
              <p className="contact__watermark" aria-hidden data-node-id="1:1266">
                Contact Us
              </p>
            </div>
          </div>

          <div className="contact__card" data-node-id="1:1182">
            <form
              className="contact__form"
              onSubmit={handleSubmit}
              data-node-id="1:1183"
            >
              <h3 className="contact__form-title" data-node-id="1:1186">
                <span className="contact__form-title-white">Discuss Your Project</span>
                <span> With Us,</span>
              </h3>

              <div className="contact__fields" data-node-id="1:1187">
                <div className="contact__row" data-node-id="1:1188">
                  <label className="contact__field" data-node-id="1:1189">
                    <input type="text" name="name" placeholder="Full Name *" required />
                  </label>
                  <label className="contact__field" data-node-id="1:1192">
                    <input
                      type="text"
                      name="company"
                      placeholder="Company Name *"
                      required
                    />
                  </label>
                </div>

                <div className="contact__row" data-node-id="1:1195">
                  <label className="contact__field contact__field--phone" data-node-id="1:1196">
                    <span className="contact__phone-prefix" aria-hidden>
                      <span className="contact__flag" />
                      <img
                        className="contact__flag-chevron"
                        src={assets.contact.flagChevron}
                        alt=""
                      />
                    </span>
                    <input type="tel" name="phone" placeholder="+91" />
                  </label>
                  <label className="contact__field" data-node-id="1:1204">
                    <input type="email" name="email" placeholder="Email *" required />
                  </label>
                </div>

                <label className="contact__field contact__field--textarea" data-node-id="1:1207">
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="About Your Project *"
                    required
                  />
                </label>
              </div>

              {feedback ? (
                <p
                  className={`contact__feedback contact__feedback--${status}`}
                  role={status === 'error' ? 'alert' : 'status'}
                >
                  {feedback}
                </p>
              ) : null}

              <div className="contact__submit-row" data-node-id="1:1210">
                <p className="contact__privacy" data-node-id="1:1212">
                  By sending this form, I confirm that I have read &amp; accept the{' '}
                  <a href="#privacy">privacy policy.</a>
                </p>
                <button
                  type="submit"
                  className="contact__submit"
                  disabled={status === 'submitting'}
                  data-node-id="1:1213"
                >
                  <span>{status === 'submitting' ? 'Sending…' : 'Send A Message'}</span>
                  <img src={assets.contact.arrow} alt="" width={20} height={20} />
                </button>
              </div>
            </form>

            <aside className="contact__trust" data-node-id="1:1219">
              <h3 data-node-id="1:1222">
                <span>Driven by Trust, Backed by</span>
                <span>Results</span>
              </h3>
              <p data-node-id="1:1225">
                Our work speaks through the trust placed in us by top names across
                the globe.
              </p>
              <div className="contact__logos" data-node-id="1:1226">
                {clientLogos.map((logo) => (
                  <div key={logo} className="contact__logo-tile">
                    <img src={logo} alt="" />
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
