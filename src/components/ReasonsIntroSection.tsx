import { assets } from '../assets';
import { MissionDelphicMark } from './MissionDelphicMark';
import './ReasonsIntroSection.css';

export function ReasonsIntroSection() {
  return (
    <section className="reasons-intro frame">
      <div className="reasons-intro__inner">
        <div className="reasons-intro__header">
          <div className="reasons-intro__intro">
            <p className="reasons-intro__label">CASE STUDIES</p>
            <h2 className="reasons-intro__heading">
              <span>REASONS TO</span>
              <span className="reasons-intro__heading-line">
                <span>WORK WITH </span>
                <span className="reasons-intro__heading-accent">US.</span>
                <img
                  className="reasons-intro__heading-mark"
                  src={assets.expertise.headingAccent}
                  alt=""
                  width={48}
                  height={24}
                />
              </span>
            </h2>
            <p className="reasons-intro__desc">
              At Delphic Global, we combine innovation, expertise and integrity
              to deliver solutions that drive real business impact. Your Success
              is our commitment.
            </p>
          </div>

          <div className="reasons-intro__decor" aria-hidden>
            <MissionDelphicMark />
            <p className="reasons-intro__watermark">
              <span className="reasons-intro__watermark-text">WHY CHOOSE US</span>
              <span className="reasons-intro__watermark-mark" aria-hidden>
                ?
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
