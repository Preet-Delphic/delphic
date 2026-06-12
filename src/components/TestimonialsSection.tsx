import { motion } from 'framer-motion';
import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  headingLineDown,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from './animations';
import './TestimonialsSection.css';

const leftGridPhotos = assets.testimonials.mosaicLeft;
const leftExtraPhoto = assets.testimonials.mosaicLeftExtra;
const rightExtraPhoto = assets.testimonials.mosaicRightExtra;
const rightGridPhotos = assets.testimonials.mosaicRight;

type TestimonialThumbProps = {
  src: string;
  className?: string;
  slotClassName?: string;
  nodeId?: string;
};

function TestimonialCaption() {
  return (
    <span className="testimonials__thumb-caption" aria-hidden="true">
      <span className="testimonials__thumb-name">Arjun Mehta</span>
      <span className="testimonials__thumb-role">CTO</span>
      <span className="testimonials__thumb-company">Finvest Solutions</span>
    </span>
  );
}

function TestimonialThumb({
  src,
  className = '',
  slotClassName = '',
  nodeId,
}: TestimonialThumbProps) {
  return (
    <motion.div
      className={`testimonials__thumb-slot${slotClassName ? ` ${slotClassName}` : ''}`}
      data-node-id={nodeId}
      variants={fadeUp}
    >
      <div className={`testimonials__thumb${className ? ` ${className}` : ''}`}>
        <img src={src} alt="" />
        <TestimonialCaption />
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="testimonials frame" data-node-id="1:1129">
      <div className="testimonials__blue-bg" aria-hidden data-node-id="1:1130" />

      <div className="testimonials__inner">
        <div className="testimonials__mark" aria-hidden data-node-id="1:1131">
          <PeopleWhiteMark />
        </div>

        <motion.div
          className="testimonials__heading-wrap"
          data-node-id="1:1136"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <h2 className="testimonials__heading" data-node-id="1:1137">
            <motion.span className="testimonials__heading-line" variants={headingLineDown}>
              <span>Trusted by Clients.</span>
            </motion.span>
            <motion.span className="testimonials__heading-line" variants={headingLineDown}>
              <span>Driven by </span>
              <span className="testimonials__heading-accent">Results.</span>
              <img
                className="testimonials__heading-mark"
                src={assets.expertise.headingAccent}
                alt=""
                width={48}
                height={24}
              />
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          className="testimonials__panel"
          data-node-id="1:1138"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <div className="testimonials__panel-inner" data-node-id="1:1141">
            <div className="testimonials__stage" data-node-id="1:1142">
              <motion.div
                className="testimonials__cluster testimonials__cluster--left"
                data-node-id="1:1143"
                variants={staggerContainerCards}
              >
                <motion.div className="testimonials__grid" data-node-id="1:1144" variants={staggerContainerCards}>
                  {leftGridPhotos.map((src, index) => (
                    <TestimonialThumb
                      key={src}
                      src={src}
                      className={index === 0 ? 'testimonials__thumb--overlay' : ''}
                    />
                  ))}
                </motion.div>
                <TestimonialThumb
                  src={leftExtraPhoto}
                  slotClassName="testimonials__thumb-slot--solo"
                  nodeId="1:1153"
                />
              </motion.div>

              <motion.article
                className="testimonials__featured"
                data-node-id="1:1167"
                variants={fadeUp}
              >
                <div className="testimonials__featured-border" aria-hidden data-node-id="1:1168" />
                <motion.div
                  className="testimonials__featured-photo"
                  data-node-id="1:1170"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={assets.testimonials.featured}
                    alt="Arjun Mehta"
                    data-node-id="1:1171"
                  />
                </motion.div>
                <h3 data-node-id="1:1173">Arjun Mehta</h3>
                <p className="testimonials__role" data-node-id="1:1175">
                  CTO
                </p>
                <p className="testimonials__company" data-node-id="1:1177">
                  Finvest Solutions
                </p>
              </motion.article>

              <motion.div
                className="testimonials__cluster testimonials__cluster--right"
                data-node-id="1:1155"
                variants={staggerContainerCards}
              >
                <TestimonialThumb
                  src={rightExtraPhoto}
                  slotClassName="testimonials__thumb-slot--solo"
                  nodeId="1:1156"
                />
                <motion.div
                  className="testimonials__grid"
                  data-node-id="1:1158"
                  variants={staggerContainerCards}
                >
                  {rightGridPhotos.map((src) => (
                    <TestimonialThumb key={src} src={src} />
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
