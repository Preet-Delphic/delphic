import { motion } from 'framer-motion';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  headingLineDown,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from './animations';
import './PeopleSection.css';

/** Figma 1:605 — portrait slots with exact crops; color on hover */
const TEAM_PHOTOS = [
  {
    src: '/assets/people/photo-0.jpg',
    colorSrc: '/assets/people/photo-0-color.jpg',
    bordered: true,
    crop: { width: '456.58%', height: '263.87%', left: '-176.12%', top: '-2.93%' },
  },
  {
    src: '/assets/people/photo-1.jpg',
    colorSrc: '/assets/people/photo-1-color.jpg',
    bordered: false,
    crop: { width: '396.71%', height: '237.95%', left: '-155.3%', top: '0%' },
  },
  {
    src: '/assets/people/photo-2.jpg',
    colorSrc: '/assets/people/photo-2-color.jpg',
    bordered: true,
    crop: { width: '360%', height: '236%', left: '-142%', top: '0%' },
  },
  {
    src: '/assets/people/photo-3.jpg',
    colorSrc: '/assets/people/photo-3-color.jpg',
    bordered: true,
    crop: { width: '398.77%', height: '236.25%', left: '-146.84%', top: '-2.42%' },
  },
  {
    src: '/assets/people/photo-4.jpg',
    colorSrc: '/assets/people/photo-4-color.jpg',
    bordered: true,
    crop: { width: '396%', height: '228%', left: '-145%', top: '0%' },
  },
  {
    src: '/assets/people/photo-5.jpg',
    colorSrc: '/assets/people/photo-5-color.jpg',
    bordered: true,
    crop: { width: '292.52%', height: '190.79%', left: '-93.62%', top: '0%' },
  },
] as const;

export function PeopleSection() {
  return (
    <section className="people frame" data-node-id="1:595">
      <div className="people__top-bar" aria-hidden data-node-id="1:597" />
      <div className="people__bottom-bar" aria-hidden data-node-id="1:596" />
      <div className="people__side-glow" aria-hidden data-node-id="1:598" />

      <div className="people__mark">
        <PeopleWhiteMark />
      </div>

      <div className="people__container" data-node-id="1:599">
        <motion.div
          className="people__heading-wrap"
          data-node-id="1:601"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <h2 className="people__heading" data-node-id="1:602">
            <motion.span
              className="people__heading-line people__heading-line--white people__heading-line--icon"
              variants={headingLineDown}
            >
              <span className="people__heading-text">PEOPLE.</span>
            </motion.span>
            <motion.span
              className="people__heading-line people__heading-line--white people__heading-line--icon"
              variants={headingLineDown}
            >
              <span className="people__heading-text">PASSION.</span>
            </motion.span>
            <motion.span
              className="people__heading-line people__heading-line--fade"
              variants={headingLineDown}
            >
              POSSIBILITIES.
            </motion.span>
          </h2>
        </motion.div>

        <div className="people__row" data-node-id="1:604">
          <motion.div
            className="people__gallery"
            data-node-id="1:605"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainerCards}
          >
            {TEAM_PHOTOS.map((photo, index) => (
              <motion.div
                key={photo.src}
                className={`people__photo${photo.bordered ? ' people__photo--bordered' : ''}`}
                data-node-id={`1:${606 + index}`}
                variants={fadeUp}
              >
                <div className="people__photo-crop">
                  <img
                    className="people__photo-img"
                    src={photo.colorSrc}
                    alt=""
                    style={{
                      width: photo.crop.width,
                      height: photo.crop.height,
                      left: photo.crop.left,
                      top: photo.crop.top,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="people__content"
            data-node-id="1:625"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
          >
            <p className="people__text" data-node-id="1:626">
              We believe great technology starts with great people. Our team of
              thinkers, builders, and problem solvers bring together diverse
              perspectives and deep expertise to create solutions that make a
              difference. Together, we turn ideas into impact.
            </p>
            <motion.a
              href="#contact"
              className="people__btn"
              data-node-id="1:627"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Know More
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
