import { Header } from './Header';
import { HeroSideScroll } from './HeroSideScroll';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero frame" id="home" data-node-id="1:529">
      <Header variant="hero" />

      <HeroSideScroll />

      {/* Pill at hero root — z-index 4, building is z-index 10, so building covers right half */}
      <div className="hero__global-pill" aria-hidden data-node-id="1:530" />

      <div className="hero__building" data-node-id="1:548">
        <div className="hero__building-flip">
          <div className="hero__building-frame">
            <div className="hero__building-crop">
              <img
                src="/assets/hero/building-source.png"
                alt=""
                width={578}
                height={899}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hero__content" data-node-id="1:531">
        <div className="hero__title-row" data-node-id="1:532">
          <div className="hero__wordmark" data-node-id="1:533">
            <img
              src="/assets/hero/wordmark.png"
              alt="Delphic"
              width={496}
              height={251}
            />
          </div>

          {/* Pill border behind Global text */}

          <div className="hero__global-block " data-node-id="1:534">
            <p className="hero__global">Global</p>
          </div>
        </div>

        <div className="hero__copy" data-node-id="1:535">
          <div className="hero__actions-wrap" data-node-id="1:536">
            <div className="hero__tagline-wrap" data-node-id="1:537">
              <p className="hero__tagline" data-node-id="1:538">
                Technology partners for forward-thinking businesses. We build
                solutions that drive growth and create lasting impact.
              </p>
            </div>

            <a href="#contact" className="hero__btn-primary" data-node-id="1:539">
              <span className="hero__btn-primary-text" data-node-id="1:541">
                Get In Touch
              </span>
              <span className="hero__btn-primary-icon" data-node-id="1:542">
                <img
                  src="/assets/hero/arrow-white.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </span>
            </a>
          </div>

          <div className="hero__scroll" data-node-id="1:545">
            <img
              src="/assets/hero/scroll.svg"
              alt=""
              width={37}
              height={55}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
