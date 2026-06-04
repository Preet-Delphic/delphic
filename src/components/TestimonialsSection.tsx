import { assets } from '../assets';
import './TestimonialsSection.css';

const sidePhotos = assets.testimonials.slice(0, 4);
const sidePhotosRight = assets.testimonials.slice(4, 8);
const featured = assets.testimonials[8] ?? assets.testimonials[0];

export function TestimonialsSection() {
  return (
    <section className="testimonials section">
      <div className="testimonials__top" aria-hidden />
      <div className="container">
        <h2 className="testimonials__title">
          Trusted by Clients. Driven by Results.
        </h2>

        <div className="testimonials__panel">
          <div className="testimonials__mosaic testimonials__mosaic--left">
            {sidePhotos.map((src, i) => (
              <div key={i} className="testimonials__thumb">
                <img src={src} alt="" />
              </div>
            ))}
          </div>

          <article className="testimonials__featured">
            <img src={featured} alt="Client testimonial" />
            <h3>Arjun Mehta</h3>
            <p className="testimonials__role">CEO</p>
            <p className="testimonials__company">TechVentures Inc.</p>
          </article>

          <div className="testimonials__mosaic testimonials__mosaic--right">
            {sidePhotosRight.map((src, i) => (
              <div key={i} className="testimonials__thumb">
                <img src={src} alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
