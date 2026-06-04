import './WhyChooseSection.css';

const reasons = [
  {
    title: 'Loyalty',
    desc: '',
  },
  {
    title: 'Reliability',
    desc: '',
  },
  {
    title: 'Efficiency',
    desc: 'We Follow industry best practices and deliver solutions of the highest quality.',
  },
  {
    title: 'Commitment',
    desc: '',
  },
];

export function WhyChooseSection() {
  return (
    <section className="why-choose section">
      <div className="why-choose__overlay" aria-hidden />
      <div className="container why-choose__inner">
        <div className="why-choose__header">
          <div>
            <p className="section-label section-label--sm">CASE STUDIES</p>
            <h2 className="display-heading why-choose__heading">
              Reasons To Work With US.
            </h2>
            <p className="body-text why-choose__intro">
              At Delphic Global, we combine innovation, expertise and integrity
              to deliver solutions that drive real business impact. Your Success
              is our commitment.
            </p>
          </div>
          <p className="outline-text why-choose__watermark" aria-hidden>
            Why Choose US ?
          </p>
        </div>

        <ul className="why-choose__list">
          {reasons.map((item) => (
            <li key={item.title} className="why-choose__item">
              <h3>{item.title}</h3>
              {item.desc ? <p>{item.desc}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
