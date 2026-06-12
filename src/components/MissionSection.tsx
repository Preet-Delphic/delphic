import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, scaleIn, viewportOnce } from './animations';
import { MissionDelphicMark } from './MissionDelphicMark';
import './MissionSection.css';

export function MissionSection() {
  return (
    <section className="mission frame" id="about" data-node-id="1:572">
      <div className="mission__container" data-node-id="1:573">
        <div className="mission__col mission__col--text" data-node-id="1:574">
          <motion.p
            className="section-label"
            data-node-id="1:577"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInLeft}
          >
            OUR MISSION
          </motion.p>

          <motion.h2
            className="mission__heading"
            data-node-id="1:580"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInRight}
          >
            <span>DELIVERING</span>
            <span>INNOVATION.</span>
            <span>BUILDING TRUST.</span>
            <span>
              CREATING <span className="mission__heading-accent">VALUE.</span>
            </span>
          </motion.h2>

          <motion.p
            className="mission__body"
            data-node-id="1:582"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInLeft}
          >
            At Delphic Global, our mission is simple - empower businesses with
            intelligent technology solutions that solve real problems and unlock
            new opportunities. We combine deep expertise with a client-first
            mindset to deliver excellence at every step.
          </motion.p>
        </div>

        <div className="mission__col mission__col--image" data-node-id="1:583">
          <motion.div
            className="mission__image-wrap"
            role="img"
            aria-label="Global technology illustration"
            data-node-id="1:585"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={scaleIn}
          >
            <div className="mission__globe-stage" aria-hidden>
              <img
                className="mission__globe-img"
                src="/assets/mission/mission-globe.png"
                alt=""
                width={416}
                height={520}
              />
            </div>
            <div className="mission__image-overlay" aria-hidden />
            <div className="mission__image-saturation" aria-hidden />
          </motion.div>
        </div>

        <div className="mission__col mission__col--decor" data-node-id="1:586">
          <MissionDelphicMark />
          <div className="mission__outline" data-node-id="1:587">
            <span className="mission__outline-word mission__outline-word--our" data-node-id="1:588">
              OUR
            </span>
            <span className="mission__outline-word mission__outline-word--mission" data-node-id="1:589">
              MISSION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
