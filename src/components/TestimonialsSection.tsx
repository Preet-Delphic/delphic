import { motion } from 'framer-motion';
import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import { TestimonialsMobileCarousel } from './TestimonialsMobileCarousel';
import {
  headingLineDown,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
  useCanHover,
} from './animations';

const leftGridPhotos = assets.testimonials.mosaicLeft;
const leftExtraPhoto = assets.testimonials.mosaicLeftExtra;
const rightExtraPhoto = assets.testimonials.mosaicRightExtra;
const rightGridPhotos = assets.testimonials.mosaicRight;

type TestimonialThumbProps = {
  src: string;
  hoverY?: number;
  overlay?: boolean;
  solo?: boolean;
  nodeId?: string;
};

function TestimonialCaption() {
  return (
    <span className="hidden group-hover/thumb:block group-focus-within/thumb:block" aria-hidden="true">
      <span className="relative z-[1] mb-0.5 block font-nav text-lg leading-7 font-bold text-[#0a0a0a]">
        Arjun Mehta
      </span>
      <span className="relative z-[1] mb-1 block font-nav text-xs leading-4 font-bold tracking-[0.6px] text-[#6a7282] uppercase">
        CTO
      </span>
      <span className="relative z-[1] mb-2 block font-nav text-xs leading-4 font-medium text-primary">
        Finvest Solutions
      </span>
    </span>
  );
}

function TestimonialThumb({
  src,
  hoverY = 0,
  overlay = false,
  solo = false,
  nodeId,
}: TestimonialThumbProps) {
  const overlayClasses = overlay
    ? " after:absolute after:inset-0 after:bg-black/40 after:pointer-events-none after:transition-opacity after:duration-[260ms] after:ease-[ease] after:content-[''] group-hover/thumb:after:opacity-0 group-focus-within/thumb:after:opacity-0"
    : '';

  return (
    <motion.div
      className={`tm-thumb-wrap group/thumb relative z-[1] h-28 w-[84px] cursor-pointer hover:z-[12] focus-within:z-[12]${solo ? ' shrink-0' : ''}`}
      data-node-id={nodeId}
      variants={fadeUp}
      style={{ '--ty': `${hoverY}px` } as React.CSSProperties}
    >
      <div
        className={`tm-thumb group absolute inset-0 z-[1] box-border h-28 w-[84px] overflow-hidden rounded-3xl border border-transparent bg-white p-0 text-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition-[width,height,padding,border-color,transform,box-shadow] duration-[260ms] ease-[ease] [will-change:width,height,transform] pointer-events-none group-hover/thumb:z-[8] group-hover/thumb:h-[404px] group-hover/thumb:w-64 group-hover/thumb:-translate-x-[86px] group-hover/thumb:translate-y-[var(--ty)] group-hover/thumb:border-primary group-hover/thumb:p-3 group-hover/thumb:shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)] group-focus-within/thumb:z-[8] group-focus-within/thumb:h-[404px] group-focus-within/thumb:w-64 group-focus-within/thumb:-translate-x-[86px] group-focus-within/thumb:translate-y-[var(--ty)] group-focus-within/thumb:border-primary group-focus-within/thumb:p-3 group-focus-within/thumb:shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)]${overlayClasses}`}
      >
        <img
          className="block h-full w-full object-cover group-hover/thumb:mb-4 group-hover/thumb:h-auto group-hover/thumb:aspect-[4/5] group-hover/thumb:rounded-3xl group-focus-within/thumb:mb-4 group-focus-within/thumb:h-auto group-focus-within/thumb:aspect-[4/5] group-focus-within/thumb:rounded-3xl"
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <TestimonialCaption />
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const canHover = useCanHover();
  return (
    <section className="frame z-[2] min-h-[696px] max-w-none overflow-visible bg-white p-0 box-border max-[640px]:min-h-0 max-[640px]:pb-8" data-node-id="1:1129">
      <div
        className="absolute top-0 left-0 right-0 z-0 h-[380px] bg-primary pointer-events-none max-[640px]:h-[210px]"
        aria-hidden
        data-node-id="1:1130"
      />

      <div className="relative z-[1] box-border w-full max-w-none overflow-visible px-15 max-[640px]:px-4">
        <div
          className="absolute top-4 right-15 z-[3] pointer-events-none max-[640px]:top-5 max-[640px]:right-4"
          aria-hidden
          data-node-id="1:1131"
        >
          <PeopleWhiteMark sizeClassName="grid h-[160px] w-[160px] shrink-0 grid-cols-2 grid-rows-2 gap-[6.67px] max-[640px]:h-14 max-[640px]:w-14" />
        </div>

        <motion.div
          className="relative z-[2] box-border pb-6 max-[640px]:pt-5 max-[640px]:pb-4"
          data-node-id="1:1136"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <h2
            className="m-0 max-w-[1376px] font-industrial text-[clamp(52px,6vw,87px)] leading-[0.9] font-normal tracking-[3px] text-white uppercase max-[640px]:max-w-[calc(100%-4rem)] max-[640px]:text-[clamp(28px,7.5vw,44px)] max-[640px]:leading-[1.08] max-[640px]:tracking-normal"
            data-node-id="1:1137"
          >
            <motion.span className="flex flex-row items-baseline gap-3 max-[640px]:flex-wrap max-[640px]:gap-2" variants={headingLineDown}>
              <span>Trusted by Clients.</span>
            </motion.span>
            <motion.span className="flex flex-row flex-wrap items-baseline gap-3 max-[640px]:gap-2" variants={headingLineDown}>
              <span>Driven by </span>
              <span className="text-[#101010]">Results.</span>
              <img
                className="mb-[0.12em] block h-6 w-12 shrink-0 max-[640px]:h-5 max-[640px]:w-10"
                src={assets.expertise.headingAccent}
                alt=""
                width={48}
                height={24}
                loading="lazy"
                decoding="async"
              />
            </motion.span>
          </h2>
        </motion.div>

        <div className="relative z-[2] max-[640px]:block min-[641px]:hidden">
          <TestimonialsMobileCarousel />
        </div>

        <motion.div
          className="relative mx-auto box-border w-full max-w-[1376px] overflow-visible rounded-[40px] border border-primary bg-white max-[640px]:hidden before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-white before:pointer-events-none after:absolute after:-inset-px after:z-[1] after:rounded-[inherit] after:border after:border-primary after:pointer-events-none"
          data-node-id="1:1138"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <div
            className="relative z-[2] box-border min-h-[466px] overflow-visible pt-4 px-[clamp(1.25rem,5vw,5.5rem)] max-[640px]:min-h-0 max-[640px]:px-5"
            data-node-id="1:1141"
          >
            <div
              className="group/stage relative mx-auto max-w-[1200px] min-h-[450px] overflow-visible max-[640px]:flex max-[640px]:min-h-0 max-[640px]:justify-center max-[640px]:pb-6"
              data-node-id="1:1142"
            >
              <motion.div
                className="absolute top-[22px] left-5 flex items-center gap-[68px] max-[1320px]:left-0 max-[640px]:hidden"
                data-node-id="1:1143"
                variants={staggerContainerCards}
              >
                <motion.div
                  className="grid h-[317px] w-60 grid-cols-[repeat(2,84px)] grid-rows-[repeat(2,112px)] gap-x-[72px] gap-y-[93px]"
                  data-node-id="1:1144"
                  variants={staggerContainerCards}
                >
                  {leftGridPhotos.map((src, index) => (
                    <TestimonialThumb
                      key={src}
                      src={src}
                      hoverY={index >= 2 ? -170 : 0}
                      overlay={index === 0}
                    />
                  ))}
                </motion.div>
                <TestimonialThumb src={leftExtraPhoto} solo hoverY={0} nodeId="1:1153" />
              </motion.div>

              <motion.article
                className="absolute top-0 left-1/2 z-[2] box-border h-[404px] w-64 -translate-x-1/2 overflow-visible rounded-3xl bg-white p-3 text-center shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)] transition-[width,height,padding,transform,box-shadow] duration-[260ms] ease-[ease] [will-change:width,height,transform] max-[640px]:relative max-[640px]:top-auto max-[640px]:left-auto max-[640px]:mx-auto max-[640px]:mb-6 max-[640px]:h-auto max-[640px]:w-full max-[640px]:max-w-[280px] max-[640px]:translate-x-0 group-has-[.tm-thumb-wrap:hover]/stage:top-[22px] group-has-[.tm-thumb-wrap:hover]/stage:h-28 group-has-[.tm-thumb-wrap:hover]/stage:w-[84px] group-has-[.tm-thumb-wrap:hover]/stage:overflow-hidden group-has-[.tm-thumb-wrap:hover]/stage:p-0 group-has-[.tm-thumb-wrap:hover]/stage:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] group-has-[.tm-thumb-wrap:focus-within]/stage:top-[22px] group-has-[.tm-thumb-wrap:focus-within]/stage:h-28 group-has-[.tm-thumb-wrap:focus-within]/stage:w-[84px] group-has-[.tm-thumb-wrap:focus-within]/stage:overflow-hidden group-has-[.tm-thumb-wrap:focus-within]/stage:p-0 group-has-[.tm-thumb-wrap:focus-within]/stage:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]"
                data-node-id="1:1167"
                variants={fadeUp}
              >
                <div
                  className="absolute inset-0 rounded-3xl border border-primary opacity-100 shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)] pointer-events-none transition-opacity duration-[260ms] ease-[ease] group-has-[.tm-thumb-wrap:hover]/stage:opacity-0 group-has-[.tm-thumb-wrap:focus-within]/stage:opacity-0"
                  aria-hidden
                  data-node-id="1:1168"
                />
                <motion.div
                  className="relative z-[1] mb-4 h-auto w-full overflow-hidden rounded-3xl bg-[#f3f4f6] transition-[height,margin-bottom] duration-[260ms] ease-[ease] group-has-[.tm-thumb-wrap:hover]/stage:h-full group-has-[.tm-thumb-wrap:hover]/stage:mb-0 group-has-[.tm-thumb-wrap:focus-within]/stage:h-full group-has-[.tm-thumb-wrap:focus-within]/stage:mb-0"
                  data-node-id="1:1170"
                  whileHover={canHover ? { scale: 1.05 } : undefined}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    className="block h-auto w-full aspect-[4/5] object-cover group-has-[.tm-thumb-wrap:hover]/stage:h-full group-has-[.tm-thumb-wrap:hover]/stage:aspect-auto group-has-[.tm-thumb-wrap:focus-within]/stage:h-full group-has-[.tm-thumb-wrap:focus-within]/stage:aspect-auto"
                    src={assets.testimonials.featured}
                    alt="Arjun Mehta"
                    data-node-id="1:1171"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
                <h3
                  className="relative z-[1] mb-0.5 block font-nav text-lg leading-7 font-bold text-[#0a0a0a] group-has-[.tm-thumb-wrap:hover]/stage:hidden group-has-[.tm-thumb-wrap:focus-within]/stage:hidden"
                  data-node-id="1:1173"
                >
                  Arjun Mehta
                </h3>
                <p
                  className="relative z-[1] mb-1 block font-nav text-xs leading-4 font-bold tracking-[0.6px] text-[#6a7282] uppercase group-has-[.tm-thumb-wrap:hover]/stage:hidden group-has-[.tm-thumb-wrap:focus-within]/stage:hidden"
                  data-node-id="1:1175"
                >
                  CTO
                </p>
                <p
                  className="relative z-[1] mb-2 block font-nav text-xs leading-4 font-medium text-primary group-has-[.tm-thumb-wrap:hover]/stage:hidden group-has-[.tm-thumb-wrap:focus-within]/stage:hidden"
                  data-node-id="1:1177"
                >
                  Finvest Solutions
                </p>
              </motion.article>

              <motion.div
                className="absolute top-1/2 left-auto right-5 flex translate-y-[calc(-50%+0.5px)] items-center gap-[68px] max-[640px]:hidden"
                data-node-id="1:1155"
                variants={staggerContainerCards}
              >
                <TestimonialThumb src={rightExtraPhoto} solo hoverY={-45} nodeId="1:1156" />
                <motion.div
                  className="grid h-[317px] w-60 grid-cols-[repeat(2,84px)] grid-rows-[repeat(2,112px)] gap-x-[72px] gap-y-[93px]"
                  data-node-id="1:1158"
                  variants={staggerContainerCards}
                >
                  {rightGridPhotos.map((src, index) => (
                    <TestimonialThumb key={src} src={src} hoverY={index < 2 ? -45 : -215} />
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
