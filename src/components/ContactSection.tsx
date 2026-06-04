import { ArrowIcon } from './ArrowIcon';
import './ContactSection.css';

export function ContactSection() {
  return (
    <section className="contact section" id="contact">
      <div className="contact__hero-bar" aria-hidden />
      <div className="container contact__intro">
        <div>
          <p className="section-label">Contact US</p>
          <h2 className="display-heading contact__heading">
            Let&apos;s Start a Conversation.
          </h2>
          <p className="body-text">
            We&apos;re here to answer your questions, discuss your ideas, and
            help you build what&apos;s next.
          </p>
        </div>
        <p className="outline-text contact__watermark" aria-hidden>
          Contact Us
        </p>
      </div>

      <div className="container contact__form-wrap">
        <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
          <h3>Discuss Your Project With Us,</h3>
          <div className="contact__row">
            <label className="contact__field">
              <span>Full Name *</span>
              <input type="text" name="name" required />
            </label>
            <label className="contact__field">
              <span>Company Name *</span>
              <input type="text" name="company" required />
            </label>
          </div>
          <div className="contact__row">
            <label className="contact__field contact__field--phone">
              <span>+91</span>
              <input type="tel" name="phone" />
            </label>
            <label className="contact__field">
              <span>Email *</span>
              <input type="email" name="email" required />
            </label>
          </div>
          <label className="contact__field contact__field--full">
            <span>About Your Project *</span>
            <textarea name="message" rows={4} required />
          </label>
          <div className="contact__submit-row">
            <p className="contact__privacy">
              By sending this form, I confirm that I have read &amp; accept the
              privacy policy.
            </p>
            <button type="submit" className="btn-primary">
              Send A Message
              <ArrowIcon />
            </button>
          </div>
        </form>

        <div className="contact__trust">
          <h3>Driven by Trust, Backed by Results</h3>
          <p>
            Our work speaks through the trust placed in us by top names across
            the globe.
          </p>
          <div className="contact__logos">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="contact__logo-placeholder" aria-hidden />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
