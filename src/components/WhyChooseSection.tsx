import { useState } from 'react';
import { assets } from '../assets';
import './WhyChooseSection.css';

const reasons = [
  {
    title: 'Loyalty',
    desc: 'Customer service that is not just the best, but legendary.',
  },
  {
    title: 'Reliability',
    desc: 'Clients believe in us, not just believe us.',
  },
  {
    title: 'Efficiency',
    desc: 'We Follow industry best practices and deliver solutions of the highest quality.',
  },
  {
    title: 'Commitment',
    desc: 'With our committed team, anything is possible.',
  },
] as const;

const reasonNodeIds = ['1:1097', '1:1099', '1:1101', '1:1106'] as const;

export function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section className="why-choose section" data-node-id="1:1074">
      <div className="why-choose__bg" aria-hidden>
        <video
          className="why-choose__bg-image"
          src="/assets/hero/hero1-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
      <div className="why-choose__overlay" aria-hidden data-node-id="1:1076" />

      <div className="why-choose__inner">
        <ul className="why-choose__list">
          {reasons.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <li
                key={item.title}
                className={`why-choose__item${isActive ? ' is-active' : ''}`}
                data-node-id={reasonNodeIds[index]}
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              >
                <div className="why-choose__item-bg" aria-hidden />
                <h3 className="why-choose__title">{item.title}</h3>
                <div className="why-choose__detail">
                  <img
                    className="why-choose__sep"
                    src={assets.whyChoose.itemSeparator}
                    alt=""
                    aria-hidden
                  />
                  <p className="why-choose__desc">{item.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
