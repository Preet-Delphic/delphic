import { useState } from 'react';
import { assets } from '../assets';
import './OfficesSection.css';

const mapPins = [
  { left: '16.4%', top: '31.6%', city: 'United States' },
  { left: '20.8%', top: '20.2%', city: 'Canada' },
  { left: '39.5%', top: '31.2%', city: 'United Kingdom' },
  { left: '53.6%', top: '49.4%', city: 'Saudi Arabia' },
  { left: '56.6%', top: '50.5%', city: 'UAE' },
  {
    left: '63.8%',
    top: '48.3%',
    city: 'India',
    locations: ['Gurugram, Haryana', 'Ahmedabad, Gujarat', 'Indore, Madhya Pradesh'],
  },
  {
    left: '78.8%',
    top: '63.8%',
    city: 'Singapore',
  },
] as const;

export function OfficesSection() {
  const [activePin, setActivePin] = useState<number | null>(null);

  return (
    <section className="offices" data-node-id="1:3920">
      <div className="offices__top-bar" aria-hidden data-node-id="1:3830">
        <p className="offices__watermark" data-node-id="1:3832">
          Find US
        </p>
      </div>
      <p className="offices__watermark offices__watermark--body" aria-hidden>
        Find US
      </p>

      <div className="offices__inner">
        <div className="offices__grid">
          <div className="offices__intro" data-node-id="1:3834">
            <p className="section-label" data-node-id="1:3837">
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
            {mapPins.map((mapPin, index) => {
              const locations =
                'locations' in mapPin ? mapPin.locations : undefined;

              return (
                <button
                  key={`${mapPin.left}-${mapPin.top}`}
                  type="button"
                  className={`offices__pin${
                    activePin === index ? ' offices__pin--active' : ''
                  }`}
                  style={{ left: mapPin.left, top: mapPin.top }}
                  aria-label={
                    locations
                      ? `${mapPin.city}: ${locations.join(', ')}`
                      : mapPin.city
                  }
                  onMouseEnter={() => setActivePin(index)}
                  onMouseLeave={() => setActivePin(null)}
                  onFocus={() => setActivePin(index)}
                  onBlur={() => setActivePin(null)}
                  data-node-id={`1:${3843 + index}`}
                >
                  <span className="offices__pin-tooltip" role="status">
                    <strong>{mapPin.city}</strong>
                    {locations && (
                      <ul className="offices__pin-list">
                        {locations.map((location) => (
                          <li key={location}>{location}</li>
                        ))}
                      </ul>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="offices__bottom-bar" aria-hidden data-node-id="1:3831" />
    </section>
  );
}
