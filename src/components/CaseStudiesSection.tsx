import { motion } from 'framer-motion';
import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  fadeInLeft,
  fadeInRight,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from './animations';
import './CaseStudiesSection.css';

const CASE_STUDIES = [
  {
    category: 'FINTECH',
    title: 'A Unified Patient Platform for Better Care',
    desc: 'We built a HIPAA-compliant patient platform that streamlined appointments, digital records, and telehealth, improving patient satisfaction.',
    image: assets.caseStudies.patientPlatform,
    stats: [
      { value: '60%', label: 'Faster time to market' },
      { value: '50%', label: 'Increase in active users' },
      { value: '40%', label: 'Improvement in system performance' },
    ],
  },
  {
    category: 'FINTECH',
    title: 'Digital Banking, Reimagined',
    desc: 'We helped a fintech company modernize their core banking platform with cloud-native architecture and enhanced security.',
    image: assets.caseStudies.patientPlatform,
    stats: [
      { value: '60%', label: 'Faster time to market' },
      { value: '50%', label: 'Increase in active users' },
      { value: '40%', label: 'Improvement in system performance' },
    ],
  },
  {
    category: 'RETAIL',
    title: 'An Omnichannel Platform That Delivers',
    desc: 'We developed a scalable omnichannel commerce platform that unified online and offline experiences and boosted conversions.',
    image: assets.caseStudies.omnichannelPlatform,
    stats: [
      { value: '35%', label: 'Increase in online revenue' },
      { value: '25%', label: 'Higher customer retention' },
      { value: '2.5x', label: 'Growth in order conversion rate' },
    ],
  },
] as const;

export function CaseStudiesSection() {
  return (
    <section className="case-studies frame">
      <div className="case-studies__inner">
        <motion.div
          className="case-studies__header"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div className="case-studies__intro" variants={fadeUp}>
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
          </motion.div>

          <img
            className="case-studies__watermark"
            src={assets.caseStudies.watermark}
            alt=""
            aria-hidden
          />

          <div className="case-studies__mark" aria-hidden>
            <PeopleWhiteMark />
          </div>
        </motion.div>

        <motion.div
          className="case-studies__projects"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          {CASE_STUDIES.map((item) => (
            <motion.article
              key={item.title}
              className="case-studies__project"
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <img className="case-studies__project-img" src={item.image} alt="" />
              <div className="case-studies__project-shade" aria-hidden />
              <div className="case-studies__project-content">
                <p className="case-studies__project-kicker">{item.category}</p>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <motion.a
                  href="#contact"
                  className="case-studies__project-link"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Case Study</span>
                  <img
                    className="case-studies__project-arrow"
                    src={assets.caseStudies.arrow}
                    alt=""
                  />
                </motion.a>
              </div>
              <div className="case-studies__project-stats" aria-hidden>
                {item.stats.map((stat) => (
                  <div className="case-studies__project-stat" key={stat.value}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <div className="case-studies__bottom-bar" aria-hidden />
    </section>
  );
}
