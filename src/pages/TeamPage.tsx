import { Link } from "react-router-dom";
import { assets } from "../assets";
import { PageLayout } from "../layouts/PageLayout";
import { PeopleWhiteMark } from "../components/PeopleWhiteMark";
import { HorizontalScroll } from "../components/HorizontalScroll";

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
            <img className="block w-4 h-4 [filter:brightness(0)_invert(1)]" src={social.icon} alt="" width={18} height={18} />
          </a>
        ))}
      </span>
    </span>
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
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";
  const rootClass =
    variant === "leader"
      ? "group flex flex-auto w-full h-full min-h-[420px] max-[900px]:min-h-[360px]"
      : "group relative w-full h-full";
  const frameClass =
    variant === "leader"
      ? "relative w-full h-full min-h-[420px] overflow-hidden border-[8px] border-white bg-[#222] box-border max-[900px]:min-h-[360px]"
      : "relative w-full h-full overflow-hidden";

  return (
    <div className={rootClass}>
      <div className={frameClass}>
        <img className={`block w-full h-full ${fitClass} grayscale brightness-[0.85]`} src={src} alt={alt} />
        <img
          className={`block w-full h-full ${fitClass} absolute inset-0 opacity-0 pointer-events-none [transition:opacity_180ms_ease] group-hover:opacity-100 group-focus-within:opacity-100`}
          src={hoverSrc}
          alt=""
          aria-hidden="true"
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
    photoFit: "contain" as const,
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

const MEMBER_COL_CLASSES: Record<number, string> = {
  0: "flex-[0_0_309px] w-[309px] min-w-0 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1024px]:flex-[0_0_auto] max-[1024px]:w-[min(78vw,280px)] max-[1024px]:shrink-0 max-[1024px]:snap-start",
  1: "flex-1 min-w-0 pt-20 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1200px]:pt-0 max-[1024px]:flex-[0_0_auto] max-[1024px]:w-[min(78vw,280px)] max-[1024px]:shrink-0 max-[1024px]:snap-start max-[1024px]:pt-0",
  2: "flex-1 min-w-0 pt-40 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1200px]:pt-0 max-[1024px]:flex-[0_0_auto] max-[1024px]:w-[min(78vw,280px)] max-[1024px]:shrink-0 max-[1024px]:snap-start max-[1024px]:pt-0",
  3: "flex-1 min-w-0 pt-60 max-[1200px]:flex-[1_1_calc(50%-18px)] max-[1200px]:w-auto max-[1200px]:pt-0 max-[1024px]:flex-[0_0_auto] max-[1024px]:w-[min(78vw,280px)] max-[1024px]:shrink-0 max-[1024px]:snap-start max-[1024px]:pt-0",
};

export function TeamPage() {
  return (
    <PageLayout>
      <div className="frame overflow-hidden max-[768px]:overflow-visible" data-node-id="1:4256">
        {/* Hero — Figma 1:4257 */}
        <section className="relative box-border w-screen max-w-[100vw] mx-[calc(50%-50vw)] pb-10" data-node-id="1:4257">
          <div className="relative box-border w-full overflow-hidden isolate p-12 max-[900px]:p-6">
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
            <div className="relative z-[1] bg-white p-12 box-border max-[900px]:py-8 max-[900px]:px-6" data-node-id="1:4260">
              <div className="flex items-center justify-between gap-12 w-full mx-auto max-[900px]:flex-col max-[900px]:items-start">
                <div className="flex-1 min-w-0 max-w-[900px]">
                  <h1 className="mt-0 mr-0 mb-4 ml-0 font-industrial text-[52px] font-normal leading-[73px] tracking-[-2px] uppercase text-primary">oUR tEAMS</h1>
                  <p className="m-0 max-w-[724px] font-industrial text-[clamp(24px,3vw,36px)] font-normal tracking-[1px] leading-[1.2] uppercase text-ink/85">
                    <span className="block">
                      A TEAM OF THINKERS, BUILDERS, AND INNOVATORS DRIVEN BY
                    </span>
                    <span className="flex flex-row items-baseline flex-wrap gap-3">
                      PASSION AND FOCUSED ON{" "}
                      <span className="text-primary">IMPACT.</span>
                    </span>
                  </p>
                </div>
                <div className="shrink-0" data-node-id="1:4265">
                  <PeopleWhiteMark quadClassName="bg-primary rounded-bl-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership — Figma 1:4281 */}
        <section className="flex flex-col gap-12 w-full max-w-none m-0 p-12 bg-primary box-border max-[640px]:p-4 max-[640px]:gap-6" data-node-id="1:4281">
          {LEADERS.map((leader) => (
            <article
              key={leader.name}
              className={
                leader.featured
                  ? "flex items-stretch w-full h-[420px] min-h-[420px] max-[900px]:flex-col max-[900px]:h-auto max-[900px]:min-h-0"
                  : "flex items-stretch w-full max-[900px]:flex-col"
              }
            >
              <div
                className={
                  leader.featured
                    ? "flex flex-col flex-[0_0_315px] w-[315px] min-h-[420px] h-[420px] self-stretch overflow-hidden bg-[#222] max-[900px]:flex-[0_0_280px] max-[900px]:w-[280px] max-[900px]:min-h-[360px] max-[900px]:h-[360px] max-[640px]:flex-[0_0_180px] max-[640px]:w-[180px] max-[640px]:min-h-[240px] max-[640px]:h-[240px]"
                    : "flex flex-col flex-[0_0_315px] w-[315px] min-h-[420px] self-stretch overflow-hidden bg-[#222] max-[900px]:flex-[0_0_280px] max-[900px]:w-[280px] max-[900px]:min-h-[360px] max-[640px]:flex-[0_0_180px] max-[640px]:w-[180px] max-[640px]:min-h-[240px]"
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
              <div className={leader.featured ? "flex flex-1 flex-col min-w-0 p-6 bg-white box-border h-full max-[640px]:p-4" : "flex flex-1 flex-col min-w-0 p-6 bg-white box-border max-[640px]:p-4"}>
                <h2 className="m-0 font-clash text-2xl font-semibold leading-normal tracking-[-0.5px] uppercase text-primary">{leader.name}</h2>
                <p className="mt-0 mr-0 mb-1.5 ml-0 font-clash text-xs font-bold leading-4 tracking-[0.6px] uppercase text-primary/70">{leader.role}</p>
                <span className="block w-6 h-0.5 bg-primary/40 mb-[11px]" aria-hidden />
                <div className="flex-auto">
                  {leader.bio.map((p) => (
                    <p key={p.slice(0, 48)} className="mt-0 mr-0 mb-3 last:mb-0 ml-0 font-clash text-sm font-medium leading-[19.25px] tracking-[0.5px] text-primary/85">{p}</p>
                  ))}
                </div>
                <ArrowBtn />
              </div>
            </article>
          ))}
        </section>

        {/* Get In Touch CTA — Team Page */}
        {/* <section className="team-get-in-touch" data-node-id="1:4311">
          <div className="team-get-in-touch__inner">
            <a href="/#contact" className="team-get-in-touch__btn">
              <span className="team-get-in-touch__btn-text">Get In Touch</span>
              <span className="team-get-in-touch__btn-icon">
                <img
                  src="/assets/header/cta-arrow.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </span>
            </a>
          </div>
        </section> */}

        {/* Key team members — Figma 1:4312 / 1:4313 */}
        <div
          className="relative h-[150px] overflow-hidden bg-white border-t-[17px] border-r-[17px] border-l-[17px] border-primary box-border"
          data-node-id="1:4312"
        >
          <h2
            className="absolute top-[60%] left-1/2 m-0 font-industrial text-[clamp(48px,10vw,140px)] font-normal leading-none tracking-[0px] uppercase whitespace-nowrap text-transparent [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_#0048a0] [paint-order:stroke_fill] pointer-events-none -translate-x-1/2 -translate-y-1/2 max-[480px]:text-[clamp(24px,11vw,48px)]"
            aria-hidden
            data-node-id="1:4407"
          >
            kEY team members
          </h2>
        </div>

        <section className="bg-white" data-node-id="1:4313">
          <HorizontalScroll className="flex gap-9 items-start min-h-[660px] box-border pt-20 px-12 pb-6 max-[1200px]:flex-wrap max-[1200px]:min-h-0 max-[1024px]:flex-nowrap max-[1024px]:min-h-0 max-[1024px]:pt-10 max-[1024px]:pb-4 max-[1024px]:gap-4 max-[1024px]:px-4">
            {MEMBERS.map((member) => (
              <div key={member.name} className={MEMBER_COL_CLASSES[member.offset]}>
                <article className="flex flex-col w-full">
                  <div className="flex h-[360px] flex-col justify-center overflow-hidden bg-[#222] cursor-pointer">
                    <TeamPhoto
                      src={member.photo}
                      hoverSrc={member.hoverPhoto}
                      alt={member.name}
                      fit={member.photoFit}
                      variant="member"
                    />
                  </div>
                  <div className="flex flex-auto flex-col justify-between min-h-[220px] p-6 bg-[#e6e6e4] box-border">
                    <h3 className="m-0 font-clash text-xl font-bold leading-5 uppercase text-black">{member.name}</h3>
                    <p className="mt-0 mr-0 mb-3 ml-0 font-clash text-xs font-bold leading-4 uppercase text-black/70">{member.role}</p>
                    <span className="block w-6 h-0.5 bg-black/30 mb-2" aria-hidden />
                    <div className="m-0">
                      {member.bio.map((line) => (
                        <p key={line} className="m-0 font-clash text-sm font-medium leading-[19.25px] text-black/85">{line}</p>
                      ))}
                    </div>
                    <ArrowBtn marginTopClass="mt-6" />
                  </div>
                </article>
              </div>
            ))}
          </HorizontalScroll>
        </section>

        {/* Join CTA — Figma 1:4363 */}
        <section className="flex gap-[72px] items-center justify-center pt-6 px-24 pb-12 max-[900px]:flex-col max-[900px]:px-12 max-[640px]:px-4 max-[640px]:pb-8 frame-inner" data-node-id="1:4363">
          <div className="flex-[0_0_504px] w-[504px] h-[241.5px] overflow-hidden leading-[0] max-[900px]:flex-none max-[900px]:w-full max-[640px]:h-auto max-[640px]:aspect-[504/241]" data-node-id="1:4364">
            <img className="block w-full h-full object-cover" src={assets.teamPage.joinPhoto} alt="Delphic team" />
          </div>
          <div className="flex-1 max-w-[672px] flex flex-col gap-6">
            <p className="m-0 font-clash text-lg font-medium tracking-[1px] uppercase text-black">
              OUR TEAM BRINGS TOGETHER DIVERSE PERSPECTIVES AND DEEP EXPERTISE
              TO SOLVE COMPLEX CHALLENGES AND BUILD FUTURE-READY SOLUTIONS.
            </p>
            <Link
              to="/career"
              className="group inline-flex items-center gap-2 self-start py-4 px-[55px] rounded-full bg-primary text-white font-clash text-[17px] font-medium no-underline shadow-[0_0_2px_rgba(0,0,0,0.1),0_1px_8px_rgba(0,0,0,0.1)]"
            >
              Join US
              <img
                className="block w-6 h-6 origin-center [transition:transform_260ms_ease] group-hover:rotate-45 group-focus-visible:rotate-45"
                src="/assets/header/cta-arrow.svg"
                alt=""
                width={24}
                height={24}
              />
            </Link>
          </div>
        </section>

        {/* Strength stats — Figma 1:4373 */}
        <section
          className="box-border px-24 pb-[86px] max-[900px]:px-12 max-[900px]:pb-16 max-[640px]:px-4 max-[640px]:pb-10 frame-inner"
          data-node-id="1:4373"
        >
          <div className="flex items-center justify-between gap-12 w-full p-12 bg-[#f2f2f0] box-border max-[900px]:flex-col max-[900px]:items-start max-[640px]:p-4 max-[640px]:gap-6" data-node-id="1:4374">
            <div>
              <p className="mb-2 font-['Industrial_Gothic_Single_Std',var(--font-industrial)] text-base font-normal not-italic leading-4 tracking-[1.4px] text-primary uppercase">OUR STRENGTH</p>
              <h2 className="mt-0 mr-0 mb-2 ml-0 font-industrial text-[79px] tracking-[2px] uppercase text-black leading-none max-[900px]:text-[clamp(40px,8vw,79px)]">
                stronger <span className="text-primary">IMPACT.</span>
              </h2>
              <p className="m-0 max-w-[254px] font-clash text-sm font-medium tracking-[1px] text-ink/70 capitalize">
                Different Backgrounds, One Shared Mission. Maximum Impact.
              </p>
            </div>
            <div className="flex gap-16 pr-12 shrink-0 max-[900px]:flex-wrap max-[900px]:pr-0 max-[640px]:gap-8">
              {STRENGTH_STATS.map((stat) => (
                <div key={stat.value}>
                  <p className="mt-0 mr-0 mb-2 ml-0 font-clash text-[56px] font-bold tracking-[-1.4px] leading-[56px] text-black">{stat.value}</p>
                  <p className="m-0 max-w-[180px] font-clash text-xs font-bold tracking-[0.6px] uppercase text-black flex flex-col">
                    {stat.label.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                  <span className="block w-6 h-[2.5px] bg-primary mt-3" aria-hidden />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
