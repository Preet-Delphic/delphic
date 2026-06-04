import { Link } from 'react-router-dom';
import { PageLayout } from '../layouts/PageLayout';
import './CareerPage.css';

const MARQUEE_WORDS = [
  'passion',
  'fUTURE',
  'growth',
  'win as one',
  'innovate',
  'passion',
  'iMPACT',
  'win as one',
];

const VALUES = [
  {
    title: 'Collaboration',
    desc: 'We believe the best results come from strong teamwork and shared success.',
  },
  {
    title: 'Growth',
    desc: 'We invest in your growth through learning opportunities, mentorship, and challenging work.',
  },
  {
    title: 'Impact',
    desc: 'We solve complex problems that drive measurable value and create a positive impact at scale.',
  },
  {
    title: 'Innovation',
    desc: 'We encourage bold thinking and creative solutions that push boundaries.',
  },
];

export function CareerPage() {
  return (
    <PageLayout>
      <div className="career frame" data-node-id="1:4015">
        {/* Hero */}
        <section className="career-hero">
          <div className="career-hero__inner frame-inner">
            <div className="career-hero__copy">
              <h1 className="career-hero__title">
                Join our team and{' '}
                <span className="career-hero__accent">reshape </span>
                <span className="career-hero__dark">the future.</span>
              </h1>
              <p className="career-hero__desc">
                We are a team of innovators, problem solvers, and dreamers
                building technology solutions that create real impact. Join us
                and grow your career while shaping the future.
              </p>
              <a href="#career-form" className="career-hero__btn">
                Join Our Team
                <img src="/assets/header/cta-arrow.svg" alt="" width={24} height={24} />
              </a>
            </div>
            <div className="career-hero__aside">
              <div className="career-hero__mark delphic-mark" aria-hidden>
                <div className="delphic-mark__cell" />
                <div className="delphic-mark__cell" />
                <div className="delphic-mark__cell" />
                <div className="delphic-mark__cell" />
              </div>
              <div className="career-hero__wordmark">
                <img src="/assets/global-wordmark.png" alt="" width={248} height={126} />
                <span>Global</span>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee + team photo */}
        <section className="career-marquee">
          <div className="career-marquee__words" aria-hidden>
            {[0, 1, 2].map((row) => (
              <div key={row} className="career-marquee__row">
                {MARQUEE_WORDS.map((word, i) => (
                  <span key={`${row}-${i}`}>{word}</span>
                ))}
              </div>
            ))}
          </div>
          <div className="career-marquee__bar career-marquee__bar--top" aria-hidden />
          <div className="career-marquee__bar career-marquee__bar--bottom" aria-hidden />
          <div className="career-marquee__photo">
            <img src="/assets/career/team-banner.png" alt="Delphic team" />
          </div>
        </section>

        {/* Innovation */}
        <section className="career-innovation frame-inner">
          <div className="career-innovation__copy">
            <h2 className="career-innovation__title">
              <span>Driven by innovation,</span>
              <span>guided by purpose,</span>
              <span>
                committed to <em>growth.</em>
              </span>
            </h2>
            <p className="career-innovation__desc">
              At Delphic Global, we empower people to think big, take ownership,
              and create technology solutions that make a difference.
            </p>
          </div>
          <div className="career-innovation__img">
            <img src="/assets/career/innovation.jpg" alt="" />
          </div>
        </section>

        {/* Application form */}
        <section className="career-form" id="career-form">
          <div className="career-form__inner frame-inner">
            <form className="career-form__panel" onSubmit={(e) => e.preventDefault()}>
              <h2 className="career-form__title">
                <span className="career-form__title-white">tell us about</span> yOU.
              </h2>
              <div className="career-form__grid">
                <input type="text" placeholder="Full Name *" required />
                <input type="email" placeholder="Email Address *" required />
                <input type="tel" placeholder="+91 Phone" />
                <input type="url" placeholder="Resume / Portfolio Link*" />
              </div>
              <textarea placeholder="Tell us about yourself*" rows={5} required />
              <div className="career-form__footer">
                <p>
                  By Submitting this form, I confirm that I have read &amp; accept
                  the <a href="#">privacy policy.</a>
                </p>
                <button type="submit" className="career-form__submit">
                  Send A Message
                  <img src="/assets/icons/arrow-dark.svg" alt="" width={24} height={24} />
                </button>
              </div>
            </form>
            <aside className="career-form__aside">
              <h3>Working With Us.</h3>
              <p>
                We foster a culture of ownership, collaboration, and continuous
                learning. A place where diverse perspectives come together to
                build meaningful solutions.
              </p>
              <div className="career-form__values">
                {VALUES.map((v) => (
                  <article key={v.title} className="career-form__value-card">
                    <h4>{v.title}</h4>
                    <p>{v.desc}</p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* Join CTA */}
        <section className="career-join">
          <p className="career-join__label">cAREERS</p>
          <h2 className="career-join__outline" aria-hidden>
            join ouR tEAM
          </h2>
          <p className="career-join__text">
            Ready to make an impact? Explore opportunities and become part of
            our growing team.
          </p>
          <Link to="/team" className="career-join__btn">
            Meet Our Team
          </Link>
        </section>
      </div>
    </PageLayout>
  );
}
