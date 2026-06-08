import './CultureBandSection.css';

const CULTURE_PHOTOS = [
  '/assets/activities/culture-1.png',
  '/assets/activities/culture-2.png',
  '/assets/activities/culture-3.png',
  '/assets/activities/culture-4.png',
  '/assets/activities/culture-5.png',
  '/assets/activities/culture-6.png',
] as const;

export function CultureBandSection() {
  return (
    <section className="culture-band">
      <div className="culture-band__blue" aria-hidden />
      <div className="culture-band__inner frame-inner">
        <p className="culture-band__label">Delphic Culture</p>
        <h2 className="culture-band__title">
          Work Hard, Have Fun, Grow{' '}
          <span className="culture-band__accent">Together</span>
        </h2>
      </div>
      <div className="culture-band__mosaic">
        {CULTURE_PHOTOS.map((src, i) => (
          <div key={src} className="culture-band__tile">
            <img src={src} alt="" loading={i > 2 ? 'lazy' : 'eager'} />
          </div>
        ))}
      </div>
    </section>
  );
}
