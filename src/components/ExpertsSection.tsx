import { assets } from '../assets';
import { ExpertsOutline } from './ExpertsOutline';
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
        <div className="experts__intro" data-node-id="1:636">
          <p className="section-label section-label--sm" data-node-id="1:639">
            EXPERTS
          </p>
          <h2 className="display-heading experts__heading" data-node-id="1:640">
            <span>EXPERTS</span>
            <span>WHO</span>
            <span className="accent">DELIVER</span>
            <span>REAL IMPACT.</span>
          </h2>
          <p className="body-text experts__desc" data-node-id="1:642">
            From strategy to execution, our experts bring the right skills and
            experience to solve complex challenges and drive measurable results
            across industries.
          </p>
        </div>

        <div className="experts__right" data-node-id="1:643">
          <div className="experts__outline-wrap">
            <ExpertsOutline />
          </div>

          <div className="experts__cards">
            {experts.map((item) => (
              <article key={item.title} className="experts__card">
                <div className="experts__img saturation-overlay">
                  <img src={item.image} alt="" />
                </div>
                <h3>{item.title}</h3>
                <p className={item.multiline ? 'experts__desc-multiline' : ''}>
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
