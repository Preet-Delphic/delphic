import { assets } from '../assets';
import { PeopleWhiteMark } from '../components/PeopleWhiteMark';
import { PageLayout } from '../layouts/PageLayout';
import './CareerPage.css';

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
      <div className="career frame" data-node-id="1:4015">
        {/* Hero — Figma 1:4017 */}
        <section className="career-hero" data-node-id="1:4017">
          <div className="career-hero__outer">
            <div className="career-hero__bg" aria-hidden>
              <video
                className="career-hero__bg-video"
                src="/assets/hero/hero-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div className="career-hero__card">
              <div className="career-hero__layout">
                <div className="career-hero__copy">
                  <h1 className="career-hero__title">
                    <span className="career-hero__title-line">
                      Join our team and reshape
                    </span>
                    <span className="career-hero__title-line career-hero__title-line--dark">
                      <span>the future.</span>
                      <img
                        className="career-hero__title-mark"
                        src={assets.expertise.headingAccent}
                        alt=""
                        width={48}
                        height={24}
                      />
                    </span>
                  </h1>
                  <div className="career-hero__copy-body">
                    <p className="career-hero__desc">
                      We are a team of innovators, problem solvers, and dreamers
                      building technology solutions that create real impact. Join us
                      and grow your career while shaping the future.
                    </p>
                    <a href="#career-form" className="career-hero__btn">
                      <span>Join Our Team</span>
                      <img src={assets.career.ctaArrow} alt="" width={24} height={24} />
                    </a>
                  </div>
                </div>

                <div className="career-hero__aside">
                  <img
                    className="career-hero__collage"
                    src={assets.career.collagePill}
                    alt=""
                    width={345}
                    height={165}
                  />
                  <div className="career-hero__wordmark">
                    <img src={assets.career.wordmark} alt="" width={248} height={126} />
                    <span>Global</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee + team photo — Figma 1:4040 (full section export) */}
        <section className="career-marquee" data-node-id="1:4040">
          <div className="career-marquee__text" aria-hidden>
            {Array.from({ length: 3 }).map((_, setIndex) => (
              <div className="career-marquee__set" key={setIndex}>
                <div className="career-marquee__row">
                  <span>PASSION</span>
                  <span>FUTURE</span>
                  <span>GROWTH</span>
                  <span>WIN AS ONE</span>
                  <span>INNOVATE</span>
                  <span>PASSION</span>
                  <span>IMPACT</span>
                  <span>WIN AS ONE</span>
                </div>
                <div className="career-marquee__row">
                  <span>PASSION</span>
                  <span>FUTURE</span>
                  <span>GROWTH</span>
                  <span>WIN AS ONE</span>
                  <span>INNOVATE</span>
                  <span>PASSION</span>
                  <span>IMPACT</span>
                  <span>WIN AS ONE</span>
                </div>
                <div className="career-marquee__row">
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
            className="career-marquee__image"
            src={assets.career.marqueeSection}
            alt="Delphic team — passion, growth, future, impact, innovate, art and integrity, win as one"
            width={1440}
            height={400}
          />
        </section>

        {/* Innovation — Figma 1:4072 */}
        <section className="career-innovation" data-node-id="1:4072">
          <div className="career-innovation__panel" data-node-id="1:4073">
            <div className="career-innovation__copy" data-node-id="1:4074">
              <div className="career-innovation__mark" data-node-id="1:4082">
                <PeopleWhiteMark />
              </div>
              <div className="career-innovation__text">
                <h2 className="career-innovation__title" data-node-id="1:4077">
                  <span>Driven by innovation,</span>
                  <span>guided by purpose,</span>
                  <span>
                    committed to <em>growth.</em>
                  </span>
                </h2>
                <p className="career-innovation__desc" data-node-id="1:4079">
                  At Delphic Global, we empower people to think big, take ownership,
                  and create technology solutions that make a difference.
                </p>
              </div>
            </div>
            <div className="career-innovation__media" data-node-id="1:4080">
              <img
                className="career-innovation__photo"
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
        <section className="career-form" id="career-form" data-node-id="1:4087">
          <div className="career-form__scene">
            <video
              className="career-form__bg"
              src="/assets/hero/hero-bg.mp4"
              autoPlay
              loop
              muted
              playsInline
              aria-hidden
              data-node-id="1:4088"
            />
            <div className="career-form__overlay" aria-hidden data-node-id="1:4089" />
            <div className="career-form__header-white" aria-hidden data-node-id="1:4090" />

            <div className="career-form__inner">
              <header className="career-form__hero" data-node-id="1:4177">
                <div className="career-form__hero-copy" data-node-id="1:4178">
                  <p className="career-form__label" data-node-id="1:4181">
                    cAREERS
                  </p>
                  <h2 className="career-form__heading" data-node-id="1:4182">
                    <span>apply aND </span>
                    <span className="career-form__heading-line">
                      build THE{' '}
                      <span className="career-form__heading-accent">FUTURE.</span>
                      <img
                        className="career-form__heading-mark"
                        src={assets.expertise.headingAccent}
                        alt=""
                        width={48}
                        height={24}
                      />
                    </span>
                  </h2>
                  <p className="career-form__hero-desc" data-node-id="1:4184">
                    We&apos;re always looking for curious minds, bold thinkers, and
                    passionate individuals to join our mission.
                  </p>
                </div>
                <div className="career-form__hero-aside" data-node-id="1:4185">
                  <img
                    className="career-form__logo"
                    src={assets.career.form.delphicLogo}
                    alt="Delphic"
                    data-node-id="1:4186"
                  />
                  <p className="career-form__watermark" aria-hidden data-node-id="1:4187">
                    join ouR tEAM
                  </p>
                </div>
              </header>

              <div className="career-form__card" data-node-id="1:4091">
                <form className="career-form__panel" onSubmit={(e) => e.preventDefault()}>
                  <h3 className="career-form__title" data-node-id="1:4095">
                    <span className="career-form__title-white">tell us about</span> yOU.
                  </h3>
                  <div className="career-form__fields">
                    <div className="career-form__row">
                      <label className="career-form__field">
                        <input type="text" name="name" placeholder="Full Name *" required />
                      </label>
                      <label className="career-form__field">
                        <input type="email" name="email" placeholder="Email Address *" required />
                      </label>
                    </div>
                    <div className="career-form__row">
                      <label className="career-form__field career-form__field--phone">
                        <span className="career-form__phone-prefix">
                          <span className="career-form__flag" aria-hidden />
                          <img
                            className="career-form__flag-chevron"
                            src={assets.career.form.flagChevron}
                            alt=""
                            width={14}
                            height={14}
                          />
                        </span>
                        <input type="tel" name="phone" placeholder="+91" />
                      </label>
                      <label className="career-form__field">
                        <input
                          type="url"
                          name="resume"
                          placeholder="Resume / Portfolio Link*"
                        />
                      </label>
                    </div>
                    <label className="career-form__field career-form__field--textarea">
                      <textarea
                        name="about"
                        placeholder="Tell us about yourself*"
                        rows={4}
                        required
                      />
                    </label>
                  </div>
                  <div className="career-form__footer">
                    <p className="career-form__privacy">
                      By Submitting this form, I confirm that I have read &amp; accept
                      the <a href="#">privacy policy.</a>
                    </p>
                    <button type="submit" className="career-form__submit">
                      Send A Message
                      <img src={assets.career.form.arrow} alt="" width={24} height={24} />
                    </button>
                  </div>
                </form>

                <aside className="career-form__aside" data-node-id="1:4127">
                  <h3 data-node-id="1:4130">Working With Us.</h3>
                  <p data-node-id="1:4133">
                    We foster a culture of ownership, collaboration, and continuous
                    learning. A place where diverse perspectives come together to
                    build meaningful solutions.
                  </p>
                  <div className="career-form__values" data-node-id="1:4134">
                    {CAREER_VALUES.map((value) => (
                      <article key={value.title} className="career-form__value-card">
                        <div className="career-form__value-icon">
                          <img src={value.icon} alt="" width={18} height={18} />
                        </div>
                        <h4>{value.title}</h4>
                        <p>{value.desc}</p>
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
