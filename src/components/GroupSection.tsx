import { PeopleWhiteMark } from './PeopleWhiteMark';
import './GroupSection.css';

export function GroupSection() {
  return (
    <section className="group frame" data-node-id="1:1482">
      <div className="group__bg" data-node-id="1:1484">

        {/* Background video */}
        <video
          className="group__video-bg"
          src="/assets/hero/hero2-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
        />
        {/* Light overlay so content stays readable */}
        <div className="group__video-overlay" aria-hidden />

        <div className="group__container" data-node-id="1:1486">
          <div className="group__copy" data-node-id="1:1493">
            <p className="section-label" data-node-id="1:1495">
              Part Of Gulati Groups
            </p>
            <h2 className="group__heading" data-node-id="1:1496">
              <span>ONE GROUP</span>
              <span>MANY</span>
              <span className="group__heading-accent">
                STRENGTH.
                {/* <span className="group__heading-rule" aria-hidden /> */}
              </span>
            </h2>
            <p className="group__body" data-node-id="1:1499">
              United by a shared vision and driven by excellence, our group
              companies work together to create lasting impact.
            </p>
          </div>

          <div className="group__network" data-node-id="1:1500">
            <img
              src="/assets/hero/Container.png"
              alt="Group Network"
              className="group__container-img"
            />
          </div>
        </div>

        <div className="group__mark-wrap" data-node-id="1:1610">
          <PeopleWhiteMark />
        </div>

        <div className="group__bottom-bar" aria-hidden data-node-id="1:1617" />
      </div>

      <div className="group__sidebar" data-node-id="1:1483">
        <p className="group__vertical-label" aria-hidden data-node-id="1:1616">
          <span>Group Network</span>
        </p>
      </div>
    </section>
  );
}
