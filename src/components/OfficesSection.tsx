import { assets } from '../assets';
import './OfficesSection.css';

const mapPins = [
  { left: '10.31%', top: '24.05%' },
  { left: '20.70%', top: '14.76%' },
  { left: '37.67%', top: '10.48%' },
  { left: '52.19%', top: '36.25%' },
  { left: '56.42%', top: '29.60%' },
  { left: '61.94%', top: '38.91%' },
] as const;

export function OfficesSection() {
  return (
    <section className="offices" data-node-id="1:3920">
      <div className="offices__top-bar" aria-hidden data-node-id="1:3830">
        <p className="offices__watermark" data-node-id="1:3832">
          Find US
        </p>
      </div>

      <div className="offices__inner">
        <div className="offices__grid">
          <div className="offices__intro" data-node-id="1:3834">
            <p className="offices__label" data-node-id="1:3837">
              Welcome To our space
            </p>

            <h2 className="offices__heading" data-node-id="1:3838">
              <span className="offices__heading-line">
                <span>OUR OFFICES.</span>
              </span>
              <span className="offices__heading-line">
                <span>GLOBAL PRESENCE.</span>
              </span>
              <span className="offices__heading-line">
                <span>LOCAL </span>
                <span className="offices__heading-accent">IMPACT.</span>
              </span>
            </h2>

            <p className="offices__desc" data-node-id="1:3840">
              Every corner of our office is designed to spark creativity,
              encourage teamwork, and drive meaningful impact. From open
              collaboration zones to quiet focus areas, we&apos;ve created a
              space where ideas come to life.
            </p>
          </div>

          <div className="offices__map-wrap" data-node-id="1:3841">
            <img
              className="offices__map"
              src={assets.offices.worldMap}
              alt="Global office locations map"
              data-node-id="1:3842"
            />
            {mapPins.map((pin, index) => (
              <span
                key={`${pin.left}-${pin.top}`}
                className="offices__pin"
                style={{ left: pin.left, top: pin.top }}
                aria-hidden
                data-node-id={`1:${3843 + index}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="offices__bottom-bar" aria-hidden data-node-id="1:3831" />
    </section>
  );
}
