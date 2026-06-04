import { assets } from '../assets';
import './CaseStudiesSection.css';

export function CaseStudiesSection() {
  return (
    <section className="case-studies frame">
      <div className="case-studies__header frame-inner">
        <div>
          <p className="section-label section-label--sm">CASE STUDIES</p>
          <h2 className="display-heading case-studies__heading">
            REAL CHALLENGES. REAL IMPACT.
          </h2>
          <p className="body-text">
            We partner with forward-thinking organizations to build solutions
            that drive measurable results and long-term value.
          </p>
        </div>
        <p className="outline-text case-studies__watermark" aria-hidden>
          Case Studies
        </p>
      </div>

      <div className="case-studies__projects">
        {assets.projects.map((src, i) => (
          <article key={i} className="case-studies__project">
            <img src={src} alt={`Case study project ${i + 1}`} />
          </article>
        ))}
      </div>
    </section>
  );
}
