import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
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
    <div
      className={`testimonials__thumb-slot${slotClassName ? ` ${slotClassName}` : ''}`}
      data-node-id={nodeId}
    >
      <div className={`testimonials__thumb${className ? ` ${className}` : ''}`}>
        <img src={src} alt="" />
        <TestimonialCaption />
      </div>
    </div>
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

        <div className="testimonials__heading-wrap" data-node-id="1:1136">
          <h2 className="testimonials__heading" data-node-id="1:1137">
            <span className="testimonials__heading-line">
              <span>Trusted by Clients.</span>
            </span>
            <span className="testimonials__heading-line">
              <span>Driven by </span>
              <span className="testimonials__heading-accent">Results.</span>
              <img
                className="testimonials__heading-mark"
                src={assets.expertise.headingAccent}
                alt=""
                width={48}
                height={24}
              />
            </span>
          </h2>
        </div>

        <div className="testimonials__panel" data-node-id="1:1138">
          <div className="testimonials__panel-inner" data-node-id="1:1141">
            <div className="testimonials__stage" data-node-id="1:1142">
              <div className="testimonials__cluster testimonials__cluster--left" data-node-id="1:1143">
                <div className="testimonials__grid" data-node-id="1:1144">
                  {leftGridPhotos.map((src, index) => (
                    <TestimonialThumb
                      key={src}
                      src={src}
                      className={index === 0 ? 'testimonials__thumb--overlay' : ''}
                    />
                  ))}
                </div>
                <TestimonialThumb
                  src={leftExtraPhoto}
                  slotClassName="testimonials__thumb-slot--solo"
                  nodeId="1:1153"
                />
              </div>

              <article className="testimonials__featured" data-node-id="1:1167">
                <div className="testimonials__featured-border" aria-hidden data-node-id="1:1168" />
                <div className="testimonials__featured-photo" data-node-id="1:1170">
                  <img
                    src={assets.testimonials.featured}
                    alt="Arjun Mehta"
                    data-node-id="1:1171"
                  />
                </div>
                <h3 data-node-id="1:1173">Arjun Mehta</h3>
                <p className="testimonials__role" data-node-id="1:1175">
                  CTO
                </p>
                <p className="testimonials__company" data-node-id="1:1177">
                  Finvest Solutions
                </p>
              </article>

              <div className="testimonials__cluster testimonials__cluster--right" data-node-id="1:1155">
                <TestimonialThumb
                  src={rightExtraPhoto}
                  slotClassName="testimonials__thumb-slot--solo"
                  nodeId="1:1156"
                />
                <div className="testimonials__grid" data-node-id="1:1158">
                  {rightGridPhotos.map((src) => (
                    <TestimonialThumb key={src} src={src} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
