import { Link } from "react-router-dom";
import { assets } from "../assets";
import { PageLayout } from "../layouts/PageLayout";
import { PeopleWhiteMark } from "../components/PeopleWhiteMark";
import "./TeamPage.css";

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

function ArrowBtn() {
  return (
    <span className="team-card__social" tabIndex={0}>
      <span className="team-card__arrow" aria-hidden>
        <img src="/assets/header/cta-arrow.svg" alt="" width={16} height={16} />
      </span>
      <span className="team-card__social-icons">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            aria-label={social.label}
            target="_blank"
            rel="noreferrer"
          >
            <img src={social.icon} alt="" width={18} height={18} />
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
  return (
    <div className={`team-photo team-photo--${variant}`}>
      <div
        className={`team-photo__frame${
          fit === "contain" ? " team-photo__frame--contain" : ""
        }`}
      >
        <img
          className={`team-photo__img team-photo__img--base team-photo__img--${fit}`}
          src={src}
          alt={alt}
        />
        <img
          className={`team-photo__img team-photo__img--hover team-photo__img--${fit}`}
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

export function TeamPage() {
  return (
    <PageLayout>
      <div className="team frame" data-node-id="1:4256">
        {/* Hero — Figma 1:4257 */}
        <section className="team-hero" data-node-id="1:4257">
          <div className="team-hero__outer">
            <div className="team-hero__bg" aria-hidden data-node-id="1:4258">
              <video
                className="team-hero__bg-video"
                src="/assets/hero/hero-bg.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div className="team-hero__card" data-node-id="1:4260">
              <div className="team-hero__layout">
                <div className="team-hero__copy">
                  <h1 className="team-hero__title">oUR tEAMS</h1>
                  <p className="team-hero__subtitle">
                    <span className="team-hero__subtitle-line">
                      A TEAM OF THINKERS, BUILDERS, AND INNOVATORS DRIVEN BY
                    </span>
                    <span className="team-hero__subtitle-line team-hero__subtitle-line--impact">
                      PASSION AND FOCUSED ON{" "}
                      <span className="team-hero__impact">IMPACT.</span>
                      <img
                        className="team-hero__accent-mark"
                        src={assets.expertise.headingAccent}
                        alt=""
                        width={48}
                        height={24}
                      />
                    </span>
                  </p>
                </div>
                <div className="team-hero__mark" data-node-id="1:4265">
                  <PeopleWhiteMark />
                </div>
              </div>
              <div className="team-hero__branding">
                <div className="team-hero__branding-text">
                  <span className="team-hero__branding-main">Delphic</span>
                  <span className="team-hero__branding-global">Global</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership — Figma 1:4281 */}
        <section className="team-leaders" data-node-id="1:4281">
          {LEADERS.map((leader) => (
            <article
              key={leader.name}
              className={`team-leader${leader.featured ? " team-leader--featured" : ""}`}
            >
              <div className="team-leader__photo">
                <TeamPhoto
                  src={leader.photo}
                  hoverSrc={leader.hoverPhoto}
                  alt={leader.name}
                  fit={leader.photoFit}
                  variant="leader"
                />
              </div>
              <div className="team-leader__body">
                <h2>{leader.name}</h2>
                <p className="team-leader__role">{leader.role}</p>
                <span className="team-leader__divider" aria-hidden />
                <div className="team-leader__bio">
                  {leader.bio.map((p) => (
                    <p key={p.slice(0, 48)}>{p}</p>
                  ))}
                </div>
                <ArrowBtn />
              </div>
            </article>
          ))}
        </section>

        {/* Get In Touch CTA — Team Page */}
        <section className="team-get-in-touch" data-node-id="1:4311">
          <div className="team-get-in-touch__inner">
            <a href="/#contact" className="team-get-in-touch__btn">
              <span className="team-get-in-touch__btn-text">Get In Touch</span>
              <span className="team-get-in-touch__btn-icon">
                <img src="/assets/header/cta-arrow.svg" alt="" width={24} height={24} />
              </span>
            </a>
          </div>
        </section>

        {/* Key team members — Figma 1:4312 / 1:4313 */}
        <div className="team-members__outline-wrap" data-node-id="1:4312">
          <h2
            className="team-members__outline"
            aria-hidden
            data-node-id="1:4407"
          >
            kEY team members
          </h2>
        </div>

        <section className="team-members" data-node-id="1:4313">
          <div className="team-members__grid">
            {MEMBERS.map((member) => (
              <div
                key={member.name}
                className={`team-members__col team-members__col--offset-${member.offset}`}
              >
                <article className="team-card">
                  <div className="team-card__photo">
                    <TeamPhoto
                      src={member.photo}
                      hoverSrc={member.hoverPhoto}
                      alt={member.name}
                      fit={member.photoFit}
                      variant="member"
                    />
                  </div>
                  <div className="team-card__body">
                    <h3>{member.name}</h3>
                    <p className="team-card__role">{member.role}</p>
                    <span className="team-card__divider" aria-hidden />
                    <div className="team-card__bio">
                      {member.bio.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    <ArrowBtn />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA — Figma 1:4363 */}
        <section className="team-join frame-inner" data-node-id="1:4363">
          <div className="team-join__photo" data-node-id="1:4364">
            <img src={assets.teamPage.joinPhoto} alt="Delphic team" />
          </div>
          <div className="team-join__copy">
            <p>
              OUR TEAM BRINGS TOGETHER DIVERSE PERSPECTIVES AND DEEP EXPERTISE
              TO SOLVE COMPLEX CHALLENGES AND BUILD FUTURE-READY SOLUTIONS.
            </p>
            <Link to="/career" className="team-join__btn">
              Join US
              <img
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
          className="team-strength-wrap frame-inner"
          data-node-id="1:4373"
        >
          <div className="team-strength" data-node-id="1:4374">
            <div className="team-strength__copy">
              <p className="team-strength__label">OUR STRENGTH</p>
              <h2 className="team-strength__title">
                stronger <span>IMPACT.</span>
              </h2>
              <p className="team-strength__desc">
                Different Backgrounds, One Shared Mission. Maximum Impact.
              </p>
            </div>
            <div className="team-strength__stats">
              {STRENGTH_STATS.map((stat) => (
                <div key={stat.value} className="team-strength__stat">
                  <p className="team-strength__value">{stat.value}</p>
                  <p className="team-strength__stat-label">
                    {stat.label.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                  <span className="team-strength__bar" aria-hidden />
                </div>
              ))}
            </div>
          </div>
        </section>

        
      </div>
    </PageLayout>
  );
}
