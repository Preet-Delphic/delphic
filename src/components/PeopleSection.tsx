import { PeopleWhiteMark } from './PeopleWhiteMark';
import './PeopleSection.css';

/** Figma 1:605 — portrait slots with exact crops; color on hover */
const TEAM_PHOTOS = [
  {
    src: '/assets/people/photo-0.jpg',
    colorSrc: '/assets/people/photo-0-color.jpg',
    bordered: true,
    crop: { width: '456.58%', height: '263.87%', left: '-176.12%', top: '-2.93%' },
  },
  {
    src: '/assets/people/photo-1.jpg',
    colorSrc: '/assets/people/photo-1-color.jpg',
    bordered: false,
    crop: { width: '396.71%', height: '237.95%', left: '-155.3%', top: '0.12%' },
  },
  {
    src: '/assets/people/photo-2.jpg',
    colorSrc: '/assets/people/photo-2-color.jpg',
    bordered: true,
    crop: { width: '348.07%', height: '227.67%', left: '-136.89%', top: '-8.89%' },
  },
  {
    src: '/assets/people/photo-3.jpg',
    colorSrc: '/assets/people/photo-3-color.jpg',
    bordered: true,
    crop: { width: '398.77%', height: '236.25%', left: '-146.84%', top: '-2.42%' },
  },
  {
    src: '/assets/people/photo-4.jpg',
    colorSrc: '/assets/people/photo-4-color.jpg',
    bordered: true,
    crop: { width: '361.97%', height: '208.68%', left: '-128.22%', top: '0.04%' },
  },
  {
    src: '/assets/people/photo-5.jpg',
    colorSrc: '/assets/people/photo-5-color.jpg',
    bordered: true,
    crop: { width: '292.52%', height: '190.79%', left: '-93.62%', top: '-3.08%' },
  },
] as const;

export function PeopleSection() {
  return (
    <section className="people frame" data-node-id="1:595">
      <div className="people__top-bar" aria-hidden data-node-id="1:597" />
      <div className="people__bottom-bar" aria-hidden data-node-id="1:596" />
      <div className="people__side-glow" aria-hidden data-node-id="1:598" />

      <div className="people__mark">
        <PeopleWhiteMark />
      </div>

      <div className="people__container" data-node-id="1:599">
        <div className="people__heading-wrap" data-node-id="1:601">
          <h2 className="people__heading" data-node-id="1:602">
            <span className="people__heading-line people__heading-line--white people__heading-line--icon">
              <span className="people__heading-text">PEOPLE.</span>
              <img
                className="people__heading-accent"
                src="/assets/people/heading-accent.svg"
                alt=""
                width={48}
                height={24}
              />
            </span>
            <span className="people__heading-line people__heading-line--white people__heading-line--icon">
              <span className="people__heading-text">PASSION.</span>
              <img
                className="people__heading-accent"
                src="/assets/people/heading-accent.svg"
                alt=""
                width={48}
                height={24}
              />
            </span>
            <span className="people__heading-line people__heading-line--fade">
              POSSIBILITIES.
            </span>
          </h2>
        </div>

        <div className="people__row" data-node-id="1:604">
          <div className="people__gallery" data-node-id="1:605">
            {TEAM_PHOTOS.map((photo, index) => (
              <div
                key={photo.src}
                className={`people__photo${photo.bordered ? ' people__photo--bordered' : ''}`}
                data-node-id={`1:${606 + index}`}
              >
                <div className="people__photo-scale">
                  <div className="people__photo-crop">
                    <img
                      className="people__photo-img people__photo-img--muted"
                      src={photo.src}
                      alt=""
                      style={{
                        width: photo.crop.width,
                        height: photo.crop.height,
                        left: photo.crop.left,
                        top: photo.crop.top,
                      }}
                    />
                    <img
                      className="people__photo-img people__photo-img--color"
                      src={photo.colorSrc}
                      alt=""
                      style={{
                        width: photo.crop.width,
                        height: photo.crop.height,
                        left: photo.crop.left,
                        top: photo.crop.top,
                      }}
                    />
                  </div>
                </div>
                <div className="people__photo-saturation" aria-hidden />
                <div className="people__photo-overlay" aria-hidden />
              </div>
            ))}
          </div>

          <div className="people__content" data-node-id="1:625">
            <p className="people__text" data-node-id="1:626">
              We believe great technology starts with great people. Our team of
              thinkers, builders, and problem solvers bring together diverse
              perspectives and deep expertise to create solutions that make a
              difference. Together, we turn ideas into impact.
            </p>
            <a href="#contact" className="people__btn" data-node-id="1:627">
              Know More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
