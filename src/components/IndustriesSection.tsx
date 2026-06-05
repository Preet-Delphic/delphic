import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';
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
        <div className="industries__intro">
          <p className="section-label section-label--xs">INDUSTRIES WE SERVE</p>
          <h2 className="display-heading industries__heading">
            <span>SOLUTIONS</span>
            <span>BUILT FOR</span>
            <span className="accent">EVERY INDUSTRY.</span>
          </h2>
          <p className="body-text industries__desc">
            We combine domain expertise with technology innovation to deliver
            industry specific solutions that drive growth, efficiency, and
            impact.
          </p>
          <div className="industries__mark" aria-hidden>
            <MissionDelphicMark />
          </div>
        </div>

        <div className="industries__grid">
          {industries.map((item) => (
            <article key={item.key} className="industries__card">
              <div className="industries__img saturation-overlay">
                <img src={item.image} alt="" />
              </div>
              <div className="industries__card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
