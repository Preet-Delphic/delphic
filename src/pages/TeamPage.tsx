import { useCallback, useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { Link } from "react-router-dom";
import { assets } from "../assets";
import { PageLayout } from "../layouts/PageLayout";
import { PeopleWhiteMark } from "../components/PeopleWhiteMark";
import { HorizontalScroll } from "../components/HorizontalScroll";
import {
  fadeInLeft,
  fadeInRight,
  fadeUp,
  staggerContainerCards,
  viewportOnce,
} from "../components/animations";

const SOCIAL_LINKS = [
  {
    href: "https://twitter.com/delphicglobal",
    icon: assets.activities.socialTwitter,
    label: "X",
  },
  {
    href: "https://linkedin.com/company/delphicglobal",
    icon: assets.activities.socialLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://facebook.com/delphicglobal",
    icon: assets.activities.socialFacebook,
    label: "Facebook",
  },
] as const;

function ArrowBtn({ marginTopClass = "mt-3" }: { marginTopClass?: string }) {
  return (
    <span
      className={`group inline-flex items-center self-start gap-2.5 w-8 h-8 ${marginTopClass} rounded-full bg-primary overflow-hidden box-border [transition:width_280ms_ease,border-radius_280ms_ease,padding-right_280ms_ease] hover:w-[152px] hover:rounded-full hover:pr-3 focus-within:w-[152px] focus-within:rounded-full focus-within:pr-3`}
      tabIndex={0}
    >
      <span className="relative z-[1] inline-flex items-center justify-center flex-[0_0_32px] min-w-8 w-8 h-8 p-2 box-border text-white" aria-hidden>
        <img
          className="block w-4 h-4 [transition:transform_260ms_ease] group-hover:rotate-45 group-focus-within:rotate-45"
          src="/assets/header/cta-arrow.svg"
          alt=""
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className="inline-flex items-center gap-2.5 opacity-0 -translate-x-1.5 [transition:opacity_180ms_ease,transform_220ms_ease] group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.label}
            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-transparent"
            href={social.href}
            aria-label={social.label}
            target="_blank"
            rel="noreferrer"
          >
            <img className="block w-4 h-4 [filter:brightness(0)_invert(1)]" src={social.icon} alt="" width={18} height={18} loading="lazy" decoding="async" />
          </a>
        ))}
      </span>
    </span>
  );
}

function LeaderBio({ paragraphs }: { paragraphs: readonly string[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div
        className={`flex-auto ${
          expanded
            ? ""
            : "max-[640px]:line-clamp-4 max-[640px]:overflow-hidden"
        }`}
      >
        {paragraphs.map((p) => (
          <p
            key={p.slice(0, 48)}
            className="mt-0 mr-0 mb-3 last:mb-0 ml-0 font-clash text-sm font-medium leading-[19.25px] tracking-[0.5px] text-primary/85 max-[640px]:text-[13px] max-[640px]:leading-relaxed"
          >
            {p}
          </p>
        ))}
      </div>
      <button
        type="button"
        className="mt-2 hidden max-[640px]:inline-flex items-center gap-1.5 border-0 bg-transparent p-0 font-clash text-xs font-semibold uppercase tracking-[0.5px] text-primary cursor-pointer hover:opacity-80"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        {expanded ? "View Less" : "View More"}
        <img
          className={`block h-3 w-3 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          src="/assets/header/cta-arrow.svg"
          alt=""
          width={12}
          height={12}
          aria-hidden
          loading="lazy"
          decoding="async"
        />
      </button>
    </>
  );
}

function TeamPhoto({
  src,
  hoverSrc,
  alt,
  fit,
  variant,
}: {
  src: string;
  hoverSrc: string;
  alt: string;
  fit: "contain" | "cover";
  variant: "leader" | "member";
}) {
  const fitClass =
    variant === "member"
      ? "object-cover object-[center_20%]"
      : fit === "cover"
        ? "object-cover object-[center_28%]"
        : "object-contain object-center";
  const imageClass =
    variant === "leader"
      ? `absolute inset-0 h-full w-full min-h-full min-w-full ${fitClass} grayscale brightness-[0.85] max-[640px]:scale-[1.12]`
      : variant === "member"
        ? `absolute inset-0 h-full w-full min-h-full min-w-full ${fitClass} grayscale brightness-[0.85]`
        : `block h-full w-full ${fitClass} grayscale brightness-[0.85]`;
  const rootClass =
    variant === "leader"
      ? "group flex flex-auto w-full h-full min-h-[420px] max-[640px]:min-h-0 max-[640px]:min-h-0"
      : "group absolute inset-0";
  const frameClass =
    variant === "leader"
      ? "relative w-full h-full min-h-[420px] overflow-hidden border-[8px] border-white bg-[#222] box-border max-[640px]:min-h-0 max-[640px]:border-y-4 max-[640px]:border-x-0 max-[640px]:min-h-0"
      : "relative w-full h-full overflow-hidden";

  return (
    <div className={rootClass}>
      <div className={frameClass}>
        <img className={imageClass} src={src} alt={alt} loading="lazy" decoding="async" />
        <img
          className={`${imageClass} opacity-0 pointer-events-none [transition:opacity_180ms_ease] group-hover:opacity-100 group-focus-within:opacity-100`}
          src={hoverSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

const LEADERS = [
  {
    name: "Paras Gulati",
    role: "Managing Director",
    photo: assets.teamPage.paras,
    hoverPhoto: assets.teamPage.parasColor,
    photoFit: "cover" as const,
    featured: true,
    bio: [
      "Paras Gulati is the Managing Director and driving force behind a diversified business group spanning technology, infrastructure, finance, and natural resources. With a strong entrepreneurial mindset and a focus on scalable growth, he leads multiple ventures including Delphic Global, Zephyr Infrastructure & Builders, Acconcy Finance & Advisors, and Valterra Resources.",
      "He brings a strategic blend of operational execution and forward-thinking leadership, enabling each vertical to grow independently while contributing to a unified vision. Under his leadership, the group has been built on core principles of quality, speed, and trust—whether delivering digital transformation solutions, developing modern residential spaces, structuring financial strategies, or managing resource-driven projects.",
      "Paras is known for identifying high-potential opportunities and converting them into sustainable business models. His approach emphasizes innovation, strong partnerships, and disciplined execution, ensuring long-term value creation across industries.",
      "With a commitment to excellence and continuous growth, he is focused on establishing the group as a multi-sector leader, delivering impact at scale while maintaining the agility of a modern enterprise.",
    ],
  },
  {
    name: "Biswajit Dey",
    role: "Chief Executive Officer",
    photo: assets.teamPage.biswajit,
    hoverPhoto: assets.teamPage.biswajitColor,
    photoFit: "cover" as const,
    featured: false,
    bio: [
      "With over 23 years of extensive experience across diverse domains including IT, Banking, Fintech, Insurance, and Financial Services, Biswajit Dey serves as the Chief Executive Officer of Delphic Global, a premier technology firm specializing in Tech Solutions Services and Process Automation Solutions. His professional journey is marked by a strong commitment to operational excellence, innovation, and strategic growth. Prior to leading Delphic Global, he built a solid foundation working with renowned industry leaders such as HSBC Global and Wipro Limited, where he gained deep insights into global business operations and technology-driven transformation. He is also associated with RNC Valuecon LLP, a firm specializing in Financial Advisory, Corporate Finance, and Insurance, further strengthening his expertise in the financial services domain.",
      "Biswajit holds a Dual MBA in Operations and Marketing and is a certified Six Sigma professional, reflecting his expertise in process optimization and quality management. Further strengthening his technological acumen, he has successfully completed a Post Graduate Program in Artificial Intelligence from the University of Texas at Austin.",
      "With a forward-thinking mindset and a passion for leveraging cutting-edge technologies, he continues to drive Delphic Global towards sustained growth and industry leadership.",
    ],
  },
] as const;

const MEMBERS = [
  {
    name: "Diksha Yadav",
    role: "VP Human Resource",
    photo: assets.teamPage.diksha,
    hoverPhoto: assets.teamPage.dikshaColor,
    photoFit: "cover" as const,
    offset: 0,
    bio: [
      "Visionary leader with 20+ years of",
      "experience in business strategy,",
      "technology, and digital innovation.",
    ],
  },
  {
    name: "Nikhil Yadav",
    role: "HR Manager",
    photo: assets.teamPage.nikhil,
    hoverPhoto: assets.teamPage.nikhilColor,
    photoFit: "cover" as const,
    offset: 1,
    bio: [
      "Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.",
    ],
  },
  {
    name: "Garv Gulati",
    role: "VP Operations",
    photo: assets.teamPage.garv,
    hoverPhoto: assets.teamPage.garvColor,
    photoFit: "cover" as const,
    offset: 2,
    bio: [
      "Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.",
    ],
  },
  {
    name: "Tanvi Saxena",
    role: "Ast. Manager Sales & Operations",
    photo: assets.teamPage.tanvi,
    hoverPhoto: assets.teamPage.tanviColor,
    photoFit: "cover" as const,
    offset: 3,
    bio: [
      "Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.",
    ],
  },
] as const;

const STRENGTH_STATS = [
  { value: "50+", label: ["TEAM MEMBERS"] },
  { value: "10+", label: ["YEARS OF COMBINED", "EXPERIENCE"] },
  { value: "100+", label: ["PROJECTS DELIVERED", "SUCCESSFULLY"] },
] as const;

type TeamMember = (typeof MEMBERS)[number];

const TEAM_MEMBER_SWIPE_OFFSET = 48;
const TEAM_MEMBER_SLIDE_OFFSET_PX = 242;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

const MEMBER_COL_CLASSES: Record<number, string> = {
  0: "flex-[0_0_309px] w-[309px] min-w-0 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[640px]:flex-[0_0_auto] max-[640px]:w-[min(72vw,268px)] max-[640px]:shrink-0 max-[640px]:snap-start",
  1: "flex-1 min-w-0 pt-20 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1200px]:pt-0 max-[640px]:flex-[0_0_auto] max-[640px]:w-[min(72vw,268px)] max-[640px]:shrink-0 max-[640px]:snap-start max-[640px]:pt-0",
  2: "flex-1 min-w-0 pt-40 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1200px]:pt-0 max-[640px]:flex-[0_0_auto] max-[640px]:w-[min(72vw,268px)] max-[640px]:shrink-0 max-[640px]:snap-start max-[640px]:pt-0",
  3: "flex-1 min-w-0 pt-60 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1200px]:pt-0 max-[640px]:flex-[0_0_auto] max-[640px]:w-[min(72vw,268px)] max-[640px]:shrink-0 max-[640px]:snap-start max-[640px]:pt-0",
};

const LEADER_PHOTO_CLASS =
  "flex flex-col flex-[0_0_315px] w-[315px] self-stretch overflow-hidden bg-[#222] max-[640px]:flex-none max-[640px]:w-full max-[640px]:aspect-[4/5] max-[640px]:h-auto max-[640px]:min-h-0";

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex h-full flex-col w-full">
      <div className="relative w-full shrink-0 overflow-hidden bg-[#222] cursor-pointer aspect-[4/5]">
        <TeamPhoto
          src={member.photo}
          hoverSrc={member.hoverPhoto}
          alt={member.name}
          fit={member.photoFit}
          variant="member"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6 bg-[#e6e6e4] box-border max-[640px]:p-4">
        <div>
          <h3 className="m-0 font-clash text-xl font-bold leading-5 uppercase text-black max-[640px]:text-lg">
            {member.name}
          </h3>
          <p className="mt-0 mr-0 mb-3 ml-0 min-h-12 font-clash text-xs font-bold leading-4 uppercase text-black/70">
            {member.role}
          </p>
          <span className="block w-6 h-0.5 bg-black/30 mb-2" aria-hidden />
          <div className="m-0 min-h-[58px]">
            {member.bio.map((line) => (
              <p key={line} className="m-0 font-clash text-sm font-medium leading-[19.25px] text-black/85 max-[640px]:text-[13px]">
                {line}
              </p>
            ))}
          </div>
        </div>
        <ArrowBtn marginTopClass="mt-6 max-[640px]:mt-4" />
      </div>
    </article>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function TeamMembersMobileCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = MEMBERS.length;

  const goNext = useCallback(() => {
    setActiveIndex((index) => mod(index + 1, count));
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((index) => mod(index - 1, count));
  }, [count]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -TEAM_MEMBER_SWIPE_OFFSET) goNext();
    else if (info.offset.x > TEAM_MEMBER_SWIPE_OFFSET) goPrev();
  };

  const slides =
    count <= 1
      ? [{ index: 0, offset: 0 }]
      : [
          { index: mod(activeIndex - 1, count), offset: -1 },
          { index: activeIndex, offset: 0 },
          { index: mod(activeIndex + 1, count), offset: 1 },
        ];

  return (
    <div className="hidden max-[640px]:block" data-lenis-prevent>
      <div className="relative mx-auto h-[620px] w-full overflow-hidden">
        {slides.map(({ index, offset }) => {
          const member = MEMBERS[index];
          const isActive = offset === 0;

          return (
            <motion.div
              key={`${member.name}-${index}-${offset}`}
              className={`absolute top-0 left-1/2 touch-pan-y ${
                isActive ? "w-[min(280px,82vw)]" : "w-[min(230px,68vw)]"
              }`}
              drag={isActive ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={onDragEnd}
              animate={{
                x: `calc(-50% + ${offset * TEAM_MEMBER_SLIDE_OFFSET_PX}px)`,
                scale: isActive ? 1 : 0.92,
                opacity: isActive ? 1 : 0.45,
                zIndex: isActive ? 20 : 10,
              }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              style={{ pointerEvents: isActive ? "auto" : "none" }}
            >
              <TeamMemberCard member={member} />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-5">
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-primary/30 bg-white text-primary transition-colors hover:bg-primary hover:text-white"
          aria-label="Previous team member"
          onClick={goPrev}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2" aria-hidden>
          {MEMBERS.map((member, index) => (
            <span
              key={member.name}
              className={`block h-1.5 rounded-full transition-all ${
                index === activeIndex ? "w-6 bg-primary" : "w-1.5 bg-primary/30"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-primary/30 bg-white text-primary transition-colors hover:bg-primary hover:text-white"
          aria-label="Next team member"
          onClick={goNext}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function TeamPage() {
  return (
    <PageLayout>
      <div className="page" data-node-id="1:4256">
        {/* Hero */}
        <section className="relative box-border w-full overflow-hidden pb-10 max-[640px]:pb-6" data-node-id="1:4257">
          <div className="relative box-border w-full overflow-hidden isolate p-12 max-[640px]:p-4 max-[640px]:p-3">
            <div className="absolute inset-0 z-0 pointer-events-none bg-primary overflow-hidden" aria-hidden data-node-id="1:4258">
              <video
                className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
                src="/assets/hero/hero-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div
              className="relative z-[1] bg-white p-12 box-border max-[640px]:px-5 max-[640px]:py-6 max-[640px]:px-4"
              data-node-id="1:4260"
            >
              <div className="absolute top-6 right-6 z-10 pointer-events-none max-[640px]:top-4 max-[640px]:right-4 min-[641px]:hidden">
                <PeopleWhiteMark
                  quadClassName="bg-primary rounded-bl-full"
                  sizeClassName="grid h-14 w-14 shrink-0 grid-cols-2 grid-rows-2 gap-[3px]"
                />
              </div>
              <div className="flex items-start justify-between gap-12 w-full mx-auto max-[640px]:flex-col max-[640px]:gap-4 max-[640px]:pr-16">
                <motion.div
                  className="flex-1 min-w-0 max-w-[900px]"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInLeft}
                >
                  <h1 className="display-heading home-section-heading m-0 mb-3 text-[52px] font-normal leading-[73px] tracking-[-2px] text-primary min-[641px]:mb-4 max-[640px]:text-[clamp(36px,8vw,72px)]">
                    oUR tEAMS
                  </h1>
                  <p className="m-0 max-w-[724px] font-industrial text-[clamp(24px,3vw,36px)] font-normal uppercase leading-[1.02] tracking-[-2px] text-ink/85 max-[640px]:max-w-none max-[640px]:text-[clamp(18px,4.5vw,24px)] max-[640px]:!leading-[1.05] max-[640px]:!tracking-[-1px] min-[641px]:leading-[1.02]">
                    <span className="block leading-[inherit]">
                      A TEAM OF THINKERS, BUILDERS, AND INNOVATORS DRIVEN
                    </span>
                    <span className="block leading-[inherit]">
                      BY PASSION AND FOCUSED ON{" "}
                      <span className="text-primary">IMPACT.</span>
                    </span>
                  </p>
                </motion.div>
                <motion.div
                  className="shrink-0 max-[640px]:hidden"
                  data-node-id="1:4265"
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={fadeInRight}
                >
                  <PeopleWhiteMark quadClassName="bg-primary rounded-bl-full" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section
          className="flex flex-col gap-12 w-full max-w-none m-0 p-12 bg-primary box-border max-[640px]:gap-8 max-[640px]:p-4"
          data-node-id="1:4281"
        >
          {LEADERS.map((leader) => (
            <motion.article
              key={leader.name}
              className={
                leader.featured
                  ? "flex items-stretch w-full h-[420px] min-h-[420px] max-[640px]:flex-col max-[640px]:h-auto max-[640px]:min-h-0"
                  : "flex items-stretch w-full max-[640px]:flex-col"
              }
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={fadeUp}
            >
              <div
                className={
                  leader.featured
                    ? `${LEADER_PHOTO_CLASS} min-h-[420px] h-[420px] max-[640px]:h-auto max-[640px]:min-h-0`
                    : `${LEADER_PHOTO_CLASS} min-h-[420px] max-[640px]:h-auto max-[640px]:min-h-0`
                }
              >
                <TeamPhoto
                  src={leader.photo}
                  hoverSrc={leader.hoverPhoto}
                  alt={leader.name}
                  fit={leader.photoFit}
                  variant="leader"
                />
              </div>
              <div
                className={
                  leader.featured
                    ? "flex flex-1 flex-col min-w-0 p-6 bg-white box-border h-full max-[640px]:p-4 max-[640px]:h-auto"
                    : "flex flex-1 flex-col min-w-0 p-6 bg-white box-border max-[640px]:p-4"
                }
              >
                <h2 className="m-0 font-clash text-2xl font-semibold leading-normal tracking-[-0.5px] uppercase text-primary max-[640px]:text-xl">
                  {leader.name}
                </h2>
                <p className="mt-0 mr-0 mb-1.5 ml-0 font-clash text-xs font-bold leading-4 tracking-[0.6px] uppercase text-primary/70">
                  {leader.role}
                </p>
                <span className="block w-6 h-0.5 bg-primary/40 mb-[11px]" aria-hidden />
                <LeaderBio paragraphs={leader.bio} />
                <ArrowBtn />
              </div>
            </motion.article>
          ))}
        </section>

        {/* Key team members banner - full-width blue frame (no bottom border); outline title */}
        <motion.div
          className="relative overflow-hidden bg-white border-t-[17px] border-l-[17px] border-r-[17px] border-b-0 border-primary box-border h-[150px] max-[640px]:h-[100px] max-[640px]:border-t-[10px] max-[640px]:border-x-[10px] max-[640px]:border-b-0 max-[640px]:h-[80px]"
          data-node-id="1:4312"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div className="relative flex h-full items-center justify-center max-[640px]:items-end max-[640px]:pb-3">
            <h2
              className="big-heading-outline m-0 flex h-[94px] w-[825px] max-w-full items-center justify-center text-center text-[140px] leading-[100%] tracking-[0px] whitespace-nowrap pointer-events-none max-[900px]:text-[clamp(48px,12vw,120px)] max-[640px]:h-auto max-[640px]:w-full max-[640px]:text-[clamp(22px,10vw,40px)]"
              aria-hidden
              data-node-id="1:4407"
            >
              kEY team members
            </h2>
          </div>
        </motion.div>

        <section className="overflow-hidden bg-white" data-node-id="1:4313">
          <div className="max-[640px]:px-4">
            <HorizontalScroll className="flex gap-9 items-stretch min-h-[660px] box-border pt-20 px-12 pb-6 max-[1200px]:min-h-0 max-[640px]:hidden">
              {MEMBERS.map((member) => (
                <div key={member.name} className={`${MEMBER_COL_CLASSES[member.offset]} flex flex-col`}>
                  <TeamMemberCard member={member} />
                </div>
              ))}
            </HorizontalScroll>
            {/* <TeamMembersMobileCarousel /> */}
          </div>
        </section>

        {/* Join CTA */}
        <section
          className="flex gap-[72px] items-center justify-center pt-6 px-24 pb-12 max-[640px]:flex-col max-[640px]:gap-6 max-[640px]:px-4 max-[640px]:py-8 frame-inner"
          data-node-id="1:4363"
        >
          <motion.div
            className="flex-[0_0_504px] w-[504px] h-[241.5px] overflow-hidden leading-[0] max-[640px]:flex-none max-[640px]:w-full max-[640px]:h-auto max-[640px]:aspect-[504/241]"
            data-node-id="1:4364"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInLeft}
          >
            <img className="block w-full h-full object-cover" src={assets.teamPage.joinPhoto} alt="Delphic team" loading="lazy" decoding="async" />
          </motion.div>
          <motion.div
            className="flex-1 max-w-[672px] flex flex-col gap-6 max-[640px]:max-w-none max-[640px]:gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInRight}
          >
            <p className="body-text m-0 uppercase max-[640px]:max-w-none">
              OUR TEAM BRINGS TOGETHER DIVERSE PERSPECTIVES AND DEEP EXPERTISE
              TO SOLVE COMPLEX CHALLENGES AND BUILD FUTURE-READY SOLUTIONS.
            </p>
            <Link
              to="/career"
              className="group inline-flex items-center justify-center gap-2 self-start py-4 px-[55px] rounded-full bg-primary text-white font-clash text-[17px] font-medium no-underline shadow-[0_0_2px_rgba(0,0,0,0.1),0_1px_8px_rgba(0,0,0,0.1)] max-[640px]:w-full max-[640px]:px-6"
            >
              Join US
              <img
                className="block w-6 h-6 origin-center [transition:transform_260ms_ease] group-hover:rotate-45 group-focus-visible:rotate-45"
                src="/assets/header/cta-arrow.svg"
                alt=""
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
              />
            </Link>
          </motion.div>
        </section>

        {/* Strength stats */}
        <section
          className="box-border px-24 pb-[86px] max-[640px]:px-4 max-[640px]:pb-10 frame-inner"
          data-node-id="1:4373"
        >
          <motion.div
            className="flex items-center justify-between gap-12 w-full p-12 bg-[#f2f2f0] box-border max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-6 max-[640px]:p-5 max-[640px]:p-4"
            data-node-id="1:4374"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainerCards}
          >
            <motion.div variants={fadeInLeft}>
              <p className="section-label">OUR STRENGTH</p>
              <h2 className="display-heading m-0 text-[79px] leading-[73px]  text-black uppercase max-[640px]:text-[clamp(28px,7.5vw,48px)] max-[640px]:!leading-[1.02] max-[640px]:!tracking-[1px] min-[641px]:leading-none">
                <span className="block leading-[inherit] tracking-[-0.5px]">
                  stronger <span className="text-primary tracking-[-0.5px]">IMPACT.</span>
                </span>
              </h2>
              <p className="body-text m-0 max-w-[254px] capitalize max-[640px]:max-w-none">
                Different Backgrounds, One Shared Mission. Maximum Impact.
              </p>
            </motion.div>
            <motion.div
              className="flex gap-16 pr-12 shrink-0 max-[640px]:grid max-[640px]:w-full max-[640px]:grid-cols-3 max-[640px]:gap-2 max-[640px]:pr-0 max-[640px]:gap-1.5"
              variants={fadeInRight}
            >
              {STRENGTH_STATS.map((stat) => (
                <div key={stat.value} className="min-w-0 max-[640px]:text-center">
                  <p className="mt-0 mr-0 mb-1 ml-0 font-clash text-[56px] font-bold tracking-[-1.4px] leading-[56px] text-black max-[640px]:text-[clamp(28px,8vw,44px)] max-[640px]:leading-none max-[640px]:mb-0.5">
                    {stat.value}
                  </p>
                  <p className="m-0 max-w-[180px] font-clash text-xs font-bold tracking-[0.6px] uppercase text-black flex flex-col max-[640px]:mx-auto max-[640px]:max-w-none max-[640px]:text-[8px] max-[640px]:leading-tight max-[640px]:text-[7px]">
                    {stat.label.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                  <span className="block w-6 h-[2.5px] bg-primary mt-3 max-[640px]:mx-auto max-[640px]:mt-2 max-[640px]:w-5" aria-hidden />
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      </div>
    </PageLayout>
  );
}
