import { motion } from 'framer-motion';
import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';
import {
  fadeInLeft,
  fadeInRight,
  cardStagger,
  staggerContainerCards,
  progressBarGrow,
  viewportOnce,
  cardHover,
} from './animations';
import './IndustriesSection.css';

const industries = [
  {
    key: 'healthcare',
    image: assets.industries.healthcare,
    title: 'HEALTHCARE',
    desc: 'Improving patient outcomes with intelligent, secure, and scalable solutions.',
  },
  {
    key: 'fintech',
    image: assets.industries.fintech,
    title: 'FINTECH',
    desc: 'Building secure, compliant, and innovative financial experiences.',
  },
  {
    key: 'retail',
    image: assets.industries.retail,
    title: 'RETAIL',
    desc: 'Creating connected retail experiences that drive loyalty and growth.',
  },
  {
    key: 'education',
    image: assets.industries.education,
    title: 'EDUCATION',
    desc: 'Empowering learning with digital platforms built for the future.',
  },
  {
    key: 'logistics',
    image: assets.industries.logistics,
    title: 'LOGISTICS',
    desc: 'Optimizing operations and supply chains with real-time visibility and automation.',
  },
  {
    key: 'realEstate',
    image: assets.industries.realEstate,
    title: 'REAL ESTATE',
    desc: 'Digitizing property management and enhancing customer experiences.',
  },
  {
    key: 'manufacturing',
    image: assets.industries.manufacturing,
    title: 'MANUFACTURING',
    desc: 'Driving efficiency and innovation across modern manufacturing.',
  },
  {
    key: 'travel',
    image: assets.industries.travel,
    title: 'TRAVEL & HOSPITALITY',
    desc: 'Delivering seamless travel experiences through smart technology.',
  },
];

export function IndustriesSection() {
  return (
    <section className="industries frame">
      <p className="outline-text industries__bg" aria-hidden>
        Industries
      </p>
      <div className="industries__accent" aria-hidden />

      <div className="container industries__layout">
        <motion.div
          className="industries__intro"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.p
            className="section-label section-label--xs"
            variants={fadeInLeft}
          >
            INDUSTRIES WE SERVE
          </motion.p>

          <motion.div variants={fadeInRight}>
            <h2 className="display-heading industries__heading">
              <span>SOLUTIONS</span>
              <span>BUILT FOR</span>
              <span className="accent">EVERY INDUSTRY.</span>
            </h2>
          </motion.div>

          <motion.p className="body-text industries__desc" variants={fadeInLeft}>
            We combine domain expertise with technology innovation to deliver
            industry specific solutions that drive growth, efficiency, and
            impact.
          </motion.p>

          {/* Progress bar indicator */}
          <motion.div
            className="industries__progress-bar"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={progressBarGrow}
            style={{
              height: '2px',
              background: '#0048A0',
              marginTop: '16px',
              borderRadius: '1px',
            }}
          />

          <div className="industries__mark" aria-hidden>
            <MissionDelphicMark />
          </div>
        </motion.div>

        <motion.div
          className="industries__grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          {industries.map((item) => (
            <motion.article
              key={item.key}
              className="industries__card"
              variants={cardStagger}
              whileHover="hover"
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="industries__img saturation-overlay"
                variants={cardHover}
              >
                <img src={item.image} alt="" />
              </motion.div>
              <div className="industries__card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
