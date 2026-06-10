import { useEffect, useRef, useState } from 'react';
import { assets } from '../assets';
import './OfficesSection.css';

const indiaOffices = [
  {
    city: 'Gurugram, India',
    type: 'Head Office',
    address: 'Orchid Business Park, Sohna Rd, Central Park II, Sector 48, Gurugram, Haryana, 122018',
  },
  {
    city: 'Ahmedabad, India',
    type: 'Corporate Office',
    address: 'Money Plant High Street by V Square Group, Gota, Ahmedabad-382470, Gujarat',
  },
  {
    city: 'Indore, India',
    type: '',
    address: 'Apollo premier, Vijay Nagar Square, Vijay Nagar, Ratna Lok Colony, Indore, Madhya Pradesh 452010',
  },
] as const;

const mapPins = [
  { left: '10.31%', top: '24.05%', city: 'United States' },
  { left: '20.70%', top: '14.76%', city: 'Canada' },
  { left: '37.67%', top: '10.48%', city: 'United Kingdom' },
  { left: '46.50%', top: '33.00%', city: 'Saudi Arabia' },
  { left: '50.00%', top: '37.50%', city: 'UAE' },
  { left: '78.80%', top: '57.00%', city: 'Singapore' },
  {
    left: '70.50%',
    top: '37.50%',
    city: 'India',
    cities: ['Gurugram', 'Ahmedabad', 'Indore'],
  },
] as const;

export function OfficesSection() {
  const [selectedPin, setSelectedPin] = useState<number | null>(null);
  const [activePin, setActivePin] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const showDetails = selectedPin !== null;
  const pin = selectedPin !== null ? mapPins[selectedPin] : null;
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  function closeDetails() {
    setIsClosing(true);
    setTimeout(() => {
      setSelectedPin(null);
      setActivePin(null);
      setIsClosing(false);
    }, 600);
  }

  useEffect(() => {
    if (!showDetails) return;

    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (mapWrapRef.current?.contains(target)) return;
      if (detailsRef.current?.contains(target)) return;
      closeDetails();
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDetails]);

  return (
    <section
      className={`offices${showDetails ? ' offices--details' : ''}`}
      data-node-id="1:3920"
    >
      <div className="offices__top-bar" aria-hidden data-node-id="1:3830">
        <p className="offices__watermark" data-node-id="1:3832">
          Find US
        </p>
      </div>

      <div className="offices__inner">
        <div className="offices__grid">
          {!showDetails && (
            <div
              className={`offices__intro${isClosing ? ' offices__intro--exit' : ''}`}
              data-node-id="1:3834"
            >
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
          )}

          <div className="offices__map-wrap" ref={mapWrapRef} data-node-id="1:3841">
            <img
              className="offices__map"
              src={assets.offices.worldMap}
              alt="Global office locations map"
              data-node-id="1:3842"
            />
            {mapPins.map((mapPin, index) => {
              const isSelected = selectedPin === index;

              return (
                <button
                  key={`${mapPin.left}-${mapPin.top}`}
                  type="button"
                  className={`offices__pin${
                    activePin === index || isSelected ? ' offices__pin--active' : ''
                  }`}
                  style={{ left: mapPin.left, top: mapPin.top }}
                  aria-label={mapPin.city}
                  onClick={() => {
                    setActivePin(index);
                    setSelectedPin(index);
                  }}
                  onMouseEnter={() => setActivePin(index)}
                  onMouseLeave={() => setActivePin(null)}
                  onFocus={() => setActivePin(index)}
                  onBlur={() => setActivePin(null)}
                  data-node-id={`1:${3843 + index}`}
                >
                  <span className="offices__pin-tooltip" role="status">
                    <strong>{mapPin.city}</strong>
                    {'cities' in mapPin && (
                      <ul className="offices__pin-list">
                        {mapPin.cities.map((city) => (
                          <li key={city}>{city}</li>
                        ))}
                      </ul>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {pin && (
            <div
              className="offices__details"
              ref={detailsRef}
              aria-label={`${pin.city} office location`}
            >
              {'cities' in pin
                ? indiaOffices.map((office) => (
                    <article className="offices__detail" key={office.city}>
                      <img
                        className="offices__detail-icon"
                        src={assets.offices.buildingIcon}
                        alt=""
                        aria-hidden
                      />
                      <div className="offices__detail-copy">
                        <h3>
                          {office.city}
                          {office.type && <span> ({office.type})</span>}
                        </h3>
                        <p>{office.address}</p>
                      </div>
                    </article>
                  ))
                : (
                    <article className="offices__detail">
                      <img
                        className="offices__detail-icon"
                        src={assets.offices.buildingIcon}
                        alt=""
                        aria-hidden
                      />
                      <div className="offices__detail-copy">
                        <h3>{pin.city}</h3>
                      </div>
                    </article>
                  )}
            </div>
          )}
        </div>
      </div>

      <div className="offices__bottom-bar" aria-hidden data-node-id="1:3831" />
    </section>
  );
}
