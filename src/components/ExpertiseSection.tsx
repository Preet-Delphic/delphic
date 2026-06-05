import { assets } from '../assets';
import './ExpertiseSection.css';

const expertiseItems = [
  {
    number: '01',
    title: 'CRM & ERP',
    desc: 'Streamlined business systems that improve operations, customer relationships, and decision-making.',
    icon: assets.expertise.crmErp,
  },
  {
    number: '02',
    title: 'FULL STACK DEVELOPMENT',
    desc: 'Scalable web and mobile solutions built with secure, high performance technologies.',
    icon: assets.expertise.fullStack,
  },
  {
    number: '03',
    title: 'BLOCKCHAIN',
    desc: 'Transparent and secure decentralized solutions designed for trust, automation, and efficiency.',
    icon: assets.expertise.blockchain,
  },
  {
    number: '04',
    title: 'ARTIFICIAL INTELLIGENCE',
    desc: 'Smart AI-powered systems that automate workflows, generate insights, and support faster decisions.',
    icon: assets.expertise.ai,
  },
] as const;

export function ExpertiseSection() {
  return (
    <section className="expertise frame" data-node-id="1:998">
      <div className="expertise__bg" data-node-id="1:999" aria-hidden>
        <p className="expertise__watermark-text" data-node-id="1:1002">
          expertise WE build
        </p>
      </div>

      <div className="expertise__inner">
        <div className="expertise__intro" data-node-id="1:1003">
          <p className="expertise__label" data-node-id="1:1006">
            OUR EXPERTISE
          </p>
          <h2 className="expertise__heading" data-node-id="1:1008">
            <span>EXPERTISE</span>
            <span>THAT BUILDS</span>
            <span className="expertise__heading-line expertise__heading-line--icon">
              <span className="expertise__heading-text">REAL </span>
              <span className="expertise__heading-accent-text">IMPACT.</span>
              <img
                className="expertise__heading-mark"
                src={assets.expertise.headingAccent}
                alt=""
                width={48}
                height={24}
              />
            </span>
          </h2>
          <p className="expertise__desc" data-node-id="1:1010">
            We combine innovation, technology, and deep domain knowledge to
            deliver intelligent solutions that help businesses scale,
            transform, and grow.
          </p>
        </div>

        <div className="expertise__grid" data-node-id="1:1011">
          {expertiseItems.map((item) => (
            <article key={item.number} className="expertise__card">
              <span className="expertise__number" aria-hidden>
                {item.number}
              </span>
              <div className="expertise__card-body">
                <img
                  className="expertise__icon"
                  src={item.icon}
                  alt=""
                  width={40}
                  height={40}
                />
                <div className="expertise__card-text">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="expertise__bottom-bar" data-node-id="1:1073" aria-hidden />
    </section>
  );
}
