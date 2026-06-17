import { motion } from 'framer-motion';
import { assets } from '../assets';
import { PeopleWhiteMark } from './PeopleWhiteMark';
import {
  headingLineDown,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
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
    <span className="hidden group-hover:block group-focus-within:block" aria-hidden="true">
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
    ? " after:absolute after:inset-0 after:bg-black/40 after:pointer-events-none after:transition-opacity after:duration-[260ms] after:ease-[ease] after:content-[''] hover:after:opacity-0 focus-within:after:opacity-0"
    : '';

  return (
    <motion.div
      className={`relative z-[1] h-28 w-[84px] has-[.tm-thumb:hover]:z-[12] has-[.tm-thumb:focus-within]:z-[12]${solo ? ' shrink-0' : ''}`}
      data-node-id={nodeId}
      variants={fadeUp}
    >
      <div
        className={`tm-thumb group absolute inset-0 z-[1] box-border h-28 w-[84px] cursor-pointer overflow-hidden rounded-3xl border border-transparent bg-white p-0 text-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition-[width,height,padding,border-color,transform,box-shadow] duration-[260ms] ease-[ease] [will-change:width,height,transform] hover:z-[8] hover:h-[404px] hover:w-64 hover:-translate-x-[86px] hover:translate-y-[var(--ty)] hover:border-primary hover:p-3 hover:shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)] focus-within:z-[8] focus-within:h-[404px] focus-within:w-64 focus-within:-translate-x-[86px] focus-within:translate-y-[var(--ty)] focus-within:border-primary focus-within:p-3 focus-within:shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)]${overlayClasses}`}
        style={{ '--ty': `${hoverY}px` } as React.CSSProperties}
      >
        <img
          className="block h-full w-full object-cover group-hover:mb-4 group-hover:h-auto group-hover:aspect-[4/5] group-hover:rounded-3xl group-focus-within:mb-4 group-focus-within:h-auto group-focus-within:aspect-[4/5] group-focus-within:rounded-3xl"
          src={src}
          alt=""
        />
        <TestimonialCaption />
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="frame z-[2] min-h-[696px] max-w-none overflow-visible bg-white p-0 box-border max-[768px]:min-h-0 max-[640px]:pb-6" data-node-id="1:1129">
      <div
        className="absolute top-0 left-0 right-0 z-0 h-[380px] bg-primary pointer-events-none max-[768px]:h-[220px] max-[640px]:h-[180px]"
        aria-hidden
        data-node-id="1:1130"
      />

      <div className="relative z-[1] box-border w-full max-w-none overflow-visible px-15 max-[768px]:px-6 max-[640px]:px-4">
        <div
          className="absolute top-4 right-15 z-[3] pointer-events-none max-[768px]:top-3 max-[768px]:right-6"
          aria-hidden
          data-node-id="1:1131"
        >
          <PeopleWhiteMark sizeClassName="grid h-[160px] w-[160px] shrink-0 grid-cols-2 grid-rows-2 gap-[6.67px] max-[768px]:h-24 max-[768px]:w-24" />
        </div>

        <motion.div
          className="relative z-[2] box-border pb-6"
          data-node-id="1:1136"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <h2
            className="m-0 max-w-[1376px] font-industrial text-[87px] leading-[78px] font-normal tracking-[3px] text-white uppercase max-[768px]:text-[clamp(32px,8vw,56px)] max-[768px]:leading-[1.05] max-[640px]:pr-20"
            data-node-id="1:1137"
          >
            <motion.span className="flex flex-row items-baseline gap-3 max-[768px]:flex-wrap" variants={headingLineDown}>
              <span>Trusted by Clients.</span>
            </motion.span>
            <motion.span className="flex flex-row items-baseline gap-3 max-[768px]:flex-wrap" variants={headingLineDown}>
              <span>Driven by </span>
              <span className="text-[#101010]">Results.</span>
              <img
                className="mb-[0.12em] block h-6 w-12 shrink-0"
                src={assets.expertise.headingAccent}
                alt=""
                width={48}
                height={24}
              />
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          className="relative mx-auto box-border w-full max-w-[1376px] overflow-visible rounded-[40px] border border-primary bg-white max-[768px]:rounded-3xl before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:bg-white before:pointer-events-none after:absolute after:-inset-px after:z-[1] after:rounded-[inherit] after:border after:border-primary after:pointer-events-none"
          data-node-id="1:1138"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerCards}
        >
          <div
            className="relative z-[2] box-border min-h-[466px] overflow-visible pt-4 px-[87px] max-[1100px]:px-8 max-[768px]:min-h-0 max-[768px]:px-5"
            data-node-id="1:1141"
          >
            <div
              className="group/stage relative mx-auto max-w-[1200px] min-h-[450px] overflow-visible max-[1100px]:flex max-[1100px]:min-h-0 max-[1100px]:justify-center max-[1100px]:pb-6"
              data-node-id="1:1142"
            >
              <motion.div
                className="absolute top-[22px] left-5 flex items-center gap-[68px] max-[1320px]:left-0 max-[1100px]:hidden"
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
                className="absolute top-0 left-1/2 z-[2] box-border h-[404px] w-64 -translate-x-1/2 overflow-visible rounded-3xl bg-white p-3 text-center shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)] transition-[width,height,padding,transform,box-shadow] duration-[260ms] ease-[ease] [will-change:width,height,transform] max-[1100px]:relative max-[1100px]:top-auto max-[1100px]:left-auto max-[1100px]:mx-auto max-[1100px]:mb-6 max-[1100px]:h-auto max-[1100px]:w-full max-[1100px]:max-w-[280px] max-[1100px]:translate-x-0 group-has-[.tm-thumb:hover]/stage:top-[22px] group-has-[.tm-thumb:hover]/stage:h-28 group-has-[.tm-thumb:hover]/stage:w-[84px] group-has-[.tm-thumb:hover]/stage:overflow-hidden group-has-[.tm-thumb:hover]/stage:p-0 group-has-[.tm-thumb:hover]/stage:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] group-has-[.tm-thumb:focus-within]/stage:top-[22px] group-has-[.tm-thumb:focus-within]/stage:h-28 group-has-[.tm-thumb:focus-within]/stage:w-[84px] group-has-[.tm-thumb:focus-within]/stage:overflow-hidden group-has-[.tm-thumb:focus-within]/stage:p-0 group-has-[.tm-thumb:focus-within]/stage:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]"
                data-node-id="1:1167"
                variants={fadeUp}
              >
                <div
                  className="absolute inset-0 rounded-3xl border border-primary opacity-100 shadow-[0_10px_40px_-10px_rgba(0,0,150,0.2)] pointer-events-none transition-opacity duration-[260ms] ease-[ease] group-has-[.tm-thumb:hover]/stage:opacity-0 group-has-[.tm-thumb:focus-within]/stage:opacity-0"
                  aria-hidden
                  data-node-id="1:1168"
                />
                <motion.div
                  className="relative z-[1] mb-4 h-auto w-full overflow-hidden rounded-3xl bg-[#f3f4f6] transition-[height,margin-bottom] duration-[260ms] ease-[ease] group-has-[.tm-thumb:hover]/stage:h-full group-has-[.tm-thumb:hover]/stage:mb-0 group-has-[.tm-thumb:focus-within]/stage:h-full group-has-[.tm-thumb:focus-within]/stage:mb-0"
                  data-node-id="1:1170"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    className="block h-auto w-full aspect-[4/5] object-cover group-has-[.tm-thumb:hover]/stage:h-full group-has-[.tm-thumb:hover]/stage:aspect-auto group-has-[.tm-thumb:focus-within]/stage:h-full group-has-[.tm-thumb:focus-within]/stage:aspect-auto"
                    src={assets.testimonials.featured}
                    alt="Arjun Mehta"
                    data-node-id="1:1171"
                  />
                </motion.div>
                <h3
                  className="relative z-[1] mb-0.5 block font-nav text-lg leading-7 font-bold text-[#0a0a0a] group-has-[.tm-thumb:hover]/stage:hidden group-has-[.tm-thumb:focus-within]/stage:hidden"
                  data-node-id="1:1173"
                >
                  Arjun Mehta
                </h3>
                <p
                  className="relative z-[1] mb-1 block font-nav text-xs leading-4 font-bold tracking-[0.6px] text-[#6a7282] uppercase group-has-[.tm-thumb:hover]/stage:hidden group-has-[.tm-thumb:focus-within]/stage:hidden"
                  data-node-id="1:1175"
                >
                  CTO
                </p>
                <p
                  className="relative z-[1] mb-2 block font-nav text-xs leading-4 font-medium text-primary group-has-[.tm-thumb:hover]/stage:hidden group-has-[.tm-thumb:focus-within]/stage:hidden"
                  data-node-id="1:1177"
                >
                  Finvest Solutions
                </p>
              </motion.article>

              <motion.div
                className="absolute top-1/2 left-auto right-5 flex translate-y-[calc(-50%+0.5px)] items-center gap-[68px] max-[1100px]:hidden"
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
