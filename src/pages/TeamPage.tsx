import { Link } from 'react-router-dom';
import { PageLayout } from '../layouts/PageLayout';
import { PeopleWhiteMark } from '../components/PeopleWhiteMark';
import './TeamPage.css';

function ArrowBtn() {
  return (
    <span className="team-card__arrow" aria-hidden>
      <img src="/assets/header/cta-arrow.svg" alt="" width={16} height={16} />
    </span>
  );
}

const LEADERS = [
  {
    name: 'Paras Gulati',
    role: 'Managing Director',
    photo: '/assets/team/paras.png',
    bio: [
      'Paras Gulati is the Managing Director and driving force behind a diversified business group spanning technology, infrastructure, finance, and natural resources. With a strong entrepreneurial mindset and a focus on scalable growth, he leads multiple ventures including Delphic Global, Zephyr Infrastructure & Builders, Acconcy Finance & Advisors, and Valterra Resources.',
      'He brings a strategic blend of operational execution and forward-thinking leadership, enabling each vertical to grow independently while contributing to a unified vision. Under his leadership, the group has been built on core principles of quality, speed, and trust.',
      'Paras is known for identifying high-potential opportunities and converting them into sustainable business models. His approach emphasizes innovation, strong partnerships, and disciplined execution, ensuring long-term value creation across industries.',
    ],
  },
  {
    name: 'Biswajit Dey',
    role: 'Chief Executive Officer',
    photo: '/assets/team/biswajit.png',
    bio: [
      'With over 23 years of extensive experience across diverse domains including IT, Banking, Fintech, Insurance, and Financial Services, Biswajit Dey serves as the Chief Executive Officer of Delphic Global, a premier technology firm specializing in Tech Solutions Services and Process Automation Solutions.',
      'His professional journey is marked by a strong commitment to operational excellence, innovation, and strategic growth. Prior to leading Delphic Global, he built a solid foundation working with renowned industry leaders such as HSBC Global and Wipro Limited.',
      'Biswajit holds a Dual MBA in Operations and Marketing and is a certified Six Sigma professional. He has successfully completed a Post Graduate Program in Artificial Intelligence from the University of Texas at Austin.',
    ],
  },
] as const;

const MEMBERS = [
  {
    name: 'Diksha Yadav',
    role: 'VP Human Resource',
    photo: '/assets/team/diksha.png',
    offset: 0,
    bio: 'Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.',
  },
  {
    name: 'Nikhil Yadav',
    role: 'HR Manager',
    photo: '/assets/team/nikhil.png',
    offset: 1,
    bio: 'Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.',
  },
  {
    name: 'Garv Gulati',
    role: 'VP Operations',
    photo: '/assets/team/garv.png',
    offset: 2,
    bio: 'Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.',
  },
  {
    name: 'Tanvi Saxena',
    role: 'Ast. Manager Sales & Operations',
    photo: '/assets/team/tanvi.png',
    offset: 3,
    bio: 'Visionary leader with 20+ years of experience in business strategy, technology, and digital innovation.',
  },
] as const;

const STRENGTH_STATS = [
  { value: '50+', label: ['TEAM MEMBERS'] },
  { value: '10+', label: ['YEARS OF COMBINED', 'EXPERIENCE'] },
  { value: '100+', label: ['PROJECTS DELIVERED', 'SUCCESSFULLY'] },
] as const;

export function TeamPage() {
  return (
    <PageLayout>
      <div className="team frame" data-node-id="1:4256">
        {/* Hero */}
        <section className="team-hero">
          <div className="team-hero__bg" aria-hidden />
          <div className="team-hero__mark-wrap">
            <PeopleWhiteMark />
          </div>
          <div className="team-hero__inner frame-inner">
            <h1 className="team-hero__title">oUR tEAMS</h1>
            <p className="team-hero__subtitle">
              A TEAM OF THINKERS, BUILDERS, AND INNOVATORS DRIVEN BY PASSION
              AND FOCUSED ON <span>IMPACT.</span>
            </p>
          </div>
        </section>

        {/* Leadership */}
        <section className="team-leaders frame-inner">
          {LEADERS.map((leader) => (
            <article key={leader.name} className="team-leader">
              <div className="team-leader__photo">
                <img src={leader.photo} alt={leader.name} />
              </div>
              <div className="team-leader__body">
                <h2>{leader.name}</h2>
                <p className="team-leader__role">{leader.role}</p>
                <span className="team-leader__divider" aria-hidden />
                <div className="team-leader__bio">
                  {leader.bio.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
                <ArrowBtn />
              </div>
            </article>
          ))}
        </section>

        {/* Key team members outline + grid */}
        <div className="team-members__outline-wrap">
          <h2 className="team-members__outline" aria-hidden>
            kEY team members
          </h2>
        </div>

        <section className="team-members">
          <div className="team-members__grid frame-inner">
            {MEMBERS.map((member) => (
              <article
                key={member.name}
                className={`team-card team-card--offset-${member.offset}`}
              >
                <div className="team-card__photo">
                  <img src={member.photo} alt={member.name} />
                </div>
                <div className="team-card__body">
                  <h3>{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                  <span className="team-card__divider" aria-hidden />
                  <p className="team-card__bio">{member.bio}</p>
                  <ArrowBtn />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="team-join frame-inner">
          <div className="team-join__photo">
            <img src="/assets/career/team-banner.png" alt="Delphic team" />
          </div>
          <div className="team-join__copy">
            <p>
              OUR TEAM BRINGS TOGETHER DIVERSE PERSPECTIVES AND DEEP EXPERTISE
              TO SOLVE COMPLEX CHALLENGES AND BUILD FUTURE-READY SOLUTIONS.
            </p>
            <Link to="/career" className="team-join__btn">
              Join US
              <img src="/assets/header/cta-arrow.svg" alt="" width={24} height={24} />
            </Link>
          </div>
        </section>

        {/* Strength stats */}
        <section className="team-strength frame-inner">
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
        </section>
      </div>
    </PageLayout>
  );
}
