import { assets } from '../assets';
import './GroupSection.css';

export function GroupSection() {
  return (
    <section className="group section">
      <div className="group__sidebar" aria-hidden />
      <div className="container group__inner">
        <div className="group__text">
          <p className="section-label section-label--sm">Part Of Gulati Groups</p>
          <h2 className="display-heading group__heading">
            One Group Many Strength.
          </h2>
          <p className="body-text">
            United by a shared vision and driven by excellence, our group
            companies work together to create lasting impact.
          </p>
        </div>

        <div className="group__network">
          <div className="group__logos-left">
            <div className="group__logo-card">
              <img src={assets.groupWhatsapp1} alt="Group company" />
            </div>
            <div className="group__logo-card">
              <img src={assets.groupWhatsapp2} alt="Group company" />
            </div>
          </div>

          <div className="group__center">
            <img src={assets.logoWordmark} alt="Delphic" className="group__center-logo" />
            <div className="group__chart-bars" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="group__bar" style={{ height: `${40 + i * 12}%` }} />
              ))}
            </div>
            <p className="group__gi">
              <span>Gulati</span>
              <span>Industries</span>
            </p>
          </div>

          <div className="group__logos-right">
            <div className="group__logo-card">
              <img src={assets.groupDelphic} alt="Delphic" />
            </div>
            <div className="group__logo-card">
              <img src={assets.groupAcconcy} alt="Acconcy" />
            </div>
          </div>
        </div>

        <p className="group__vertical-label" aria-hidden>
          Group Network
        </p>
      </div>
    </section>
  );
}
