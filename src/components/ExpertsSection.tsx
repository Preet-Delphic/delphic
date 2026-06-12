import { motion } from 'framer-motion';
import { assets } from '../assets';
import { ExpertsOutline } from './ExpertsOutline';
import {
  fadeInLeft,
  fadeInRight,
  cardStagger,
  staggerContainerCards,
  progressBarGrow,
  viewportOnce,
  cardHover,
} from './animations';
import './ExpertsSection.css';

const experts = [
  {
    image: assets.experts.strategic,
    title: 'STRATEGIC THINKERS',
    desc: 'Aligning technology with business goals.',
  },
  {
    image: assets.experts.technology,
    title: 'TECHNOLOGY EXPERTS',
    desc: 'Building robust, scalable and secure solutions.',
    multiline: true,
  },
  {
    image: assets.experts.collaborative,
    title: 'COLLABORATIVE PARTNERS',
    desc: 'Working as one team with our clients.',
  },
];

export function ExpertsSection() {
  return (
    <section className="experts section-block frame" id="services" data-node-id="1:633">
      <div className="experts__grid frame-inner">
        <motion.div
          className="experts__intro"
          data-node-id="1:636"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.p
            className="section-label section-label--sm"
            data-node-id="1:639"
            variants={fadeInLeft}
          >
            EXPERTS
          </motion.p>

          <motion.div variants={fadeInRight}>
            <h2 className="display-heading experts__heading" data-node-id="1:640">
              <span>EXPERTS</span>
              <span>WHO</span>
              <span className="accent">DELIVER</span>
              <span>REAL IMPACT.</span>
            </h2>
          </motion.div>

          <motion.p
            className="body-text experts__desc"
            data-node-id="1:642"
            variants={fadeInLeft}
          >
            From strategy to execution, our experts bring the right skills and
            experience to solve complex challenges and drive measurable results
            across industries.
          </motion.p>

          {/* Progress bar indicator */}
          <motion.div
            className="experts__progress-bar"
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
        </motion.div>

        <motion.div className="experts__right" data-node-id="1:643">
          <div className="experts__outline-wrap">
            <ExpertsOutline />
          </div>

          <motion.div
            className="experts__cards"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainerCards}
          >
            {experts.map((item, index) => (
              <motion.article
                key={item.title}
                className="experts__card"
                variants={cardStagger}
                whileHover="hover"
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="experts__img saturation-overlay"
                  variants={cardHover}
                >
                  <img src={item.image} alt="" />
                </motion.div>
                <h3>{item.title}</h3>
                <p className={item.multiline ? 'experts__desc-multiline' : ''}>
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
