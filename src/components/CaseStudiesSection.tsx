import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import './CaseStudiesSection.css';

const CASE_STUDIES = [
  {
    category: 'FINTECH',
    title: 'A Unified Patient Platform for Better Care',
    desc: 'We built a HIPAA-compliant patient platform that streamlined appointments, digital records, and telehealth, improving patient satisfaction.',
    image: assets.caseStudies.patientPlatform,
  },
  {
    category: 'FINTECH',
    title: 'Digital Banking, Reimagined',
    desc: 'We helped a fintech company modernize their core banking platform with cloud-native architecture and enhanced security.',
    image: assets.caseStudies.patientPlatform,
  },
  {
    category: 'RETAIL',
    title: 'An Omnichannel Platform That Delivers',
    desc: 'We developed a scalable omnichannel commerce platform that unified online and offline experiences and boosted conversions.',
    image: assets.caseStudies.omnichannelPlatform,
  },
] as const;

export function CaseStudiesSection() {
  return (
    <section className="case-studies frame">
      <div className="case-studies__inner">
        <div className="case-studies__header">
          <div className="case-studies__intro">
            <p className="section-label section-label--sm">CASE STUDIES</p>
            <h2 className="display-heading case-studies__heading">
              <span>REAL CHALLENGES.</span>
              <span>
                REAL <span className="case-studies__heading-accent">IMPACT.</span>
              </span>
            </h2>
            <p className="body-text case-studies__desc">
              We partner with forward-thinking organizations to build solutions
              that drive measurable results and long-term value.
            </p>
          </div>

          <p className="outline-text case-studies__watermark" aria-hidden>
            <span>CASE</span>
            <span>STUDIES</span>
          </p>

          <div className="case-studies__mark" aria-hidden>
            <PeopleWhiteMark />
          </div>
        </div>

        <div className="case-studies__projects">
          {CASE_STUDIES.map((item) => (
            <article key={item.title} className="case-studies__project">
              <img className="case-studies__project-img" src={item.image} alt="" />
              <div className="case-studies__project-shade" aria-hidden />
              <div className="case-studies__project-content">
                <p className="case-studies__project-kicker">{item.category}</p>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="#contact" className="case-studies__project-link">
                  <span>View Case Study</span>
                  <img className="case-studies__project-arrow" src={assets.caseStudies.arrow} alt="" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="case-studies__bottom-bar" aria-hidden />
    </section>
  );
}
