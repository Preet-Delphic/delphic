import './ExpertiseSection.css';

const expertiseItems = [
  {
    title: 'ERP SOLUTIONS',
    desc: 'Streamlined business systems that improve operations, customer relationships, and decision-making.',
    watermark: 'ERP',
  },
  {
    title: 'FULL STACK DEVELOPMENT',
    desc: 'Scalable web and mobile solutions built with secure, high performance technologies.',
    watermark: 'DEV',
  },
  {
    title: 'BLOCKCHAIN',
    desc: 'Transparent and secure decentralized solutions designed for trust, automation, and efficiency.',
    watermark: 'WEB3',
  },
  {
    title: 'ARTIFICIAL INTELLIGENCE',
    desc: 'Smart AI-powered systems that automate workflows, generate insights, and support faster decisions.',
    watermark: 'AI',
  },
];

export function ExpertiseSection() {
  return (
    <section className="expertise section">
      <p className="outline-text expertise__bg" aria-hidden>
        expertise WE build
      </p>

      <div className="container expertise__layout">
        <div className="expertise__intro">
          <p className="section-label section-label--sm">OUR EXPERTISE</p>
          <h2 className="display-heading expertise__heading">
            EXPERTISE THAT BUILDS <span className="accent">REAL IMPACT.</span>
          </h2>
          <p className="body-text">
            We combine innovation, technology, and deep domain knowledge to
            deliver intelligent solutions that help businesses scale,
            transform, and grow.
          </p>
        </div>

        <div className="expertise__grid">
          {expertiseItems.map((item) => (
            <article key={item.title} className="expertise__card">
              <span className="expertise__watermark" aria-hidden>
                {item.watermark}
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
