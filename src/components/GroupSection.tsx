import { motion } from 'framer-motion';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  fadeInLeft,
  fadeInRight,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from './animations';
import './GroupSection.css';

export function GroupSection() {
  return (
    <section className="group frame" data-node-id="1:1482">
      <div className="group__bg" data-node-id="1:1484">
        {/* Background video */}
        <video
          className="group__video-bg"
          src="/assets/hero/hero2-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
        />
        {/* Light overlay so content stays readable */}
        <div className="group__video-overlay" aria-hidden />

        <motion.div
          className="group__container"
          data-node-id="1:1486"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <motion.div className="group__copy" data-node-id="1:1493" variants={fadeUp}>
            <motion.p className="section-label" data-node-id="1:1495" variants={fadeInLeft}>
              Part Of Gulati Groups
            </motion.p>
            <motion.h2 className="group__heading" data-node-id="1:1496" variants={fadeInRight}>
              <span>ONE GROUP</span>
              <span>MANY</span>
              <span className="group__heading-accent">
                STRENGTH.
                {/* <span className="group__heading-rule" aria-hidden /> */}
              </span>
            </motion.h2>
            <motion.p className="group__body" data-node-id="1:1499" variants={fadeInLeft}>
              United by a shared vision and driven by excellence, our group
              companies work together to create lasting impact.
            </motion.p>
          </motion.div>

          <motion.div
            className="group__network"
            data-node-id="1:1500"
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="/assets/hero/Container.png"
              alt="Group Network"
              className="group__container-img"
            />
          </motion.div>
        </motion.div>

        <div className="group__mark-wrap" data-node-id="1:1610">
          <PeopleWhiteMark />
        </div>

        <div className="group__bottom-bar" aria-hidden data-node-id="1:1617" />
      </div>

      <div className="group__sidebar" data-node-id="1:1483">
        <p className="group__vertical-label" aria-hidden data-node-id="1:1616">
          <span>Group Network</span>
        </p>
      </div>
    </section>
  );
}
