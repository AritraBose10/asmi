import type { Metadata } from 'next';
import { HERO, SECTION, TOUR_SLIDES, photoSrc } from '@/data/photos';
import { BRAND } from '@/data/brand';
import OrgName from '@/components/OrgName';
import { orgLogo } from '@/data/logos';
import { PLACED, TESTIMONIALS } from '@/data/site';
import { PEOPLE } from '@/data/people';
import { getProgram } from '@/data/programs';
import { assetSrc } from '@/data/media';
import { SecHead, StatBand } from '@/components/Chrome';
import CompanyMark from '@/components/CompanyMark';
import StudentAvatar from '@/components/StudentAvatar';
import { INTERNSHIPS, INTERN_COMPANIES, INTERN_DOMAINS, COMPANY_LOGOS } from '@/data/internships';

/** Photo for a placed student / testimonial author, if one has been uploaded (see data/media). */
const personPhoto = (list: { name: string; photo?: string }[], name: string) => list.find((p) => p.name === name)?.photo;
const Avatar = ({ list, name, mono }: { list: { name: string; photo?: string }[]; name: string; mono: string }) => {
  const src = personPhoto(list, name);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img src={src} alt={name} loading="lazy" /> : <>{mono}</>;
};

export const metadata: Metadata = {
  title: 'ASMi Business School | Best Business School in Kolkata',
  description:
    'ASMi Business School — Best Business School in Kolkata, Eastern India. AICTE-approved MBA (two-year and one-year), BBA and Executive MBA programmes powered by IBM & Google Cloud.',
};

/**
 * Landing page. Ported from the original static index.html; the animation hooks
 * (reveal-up, data-text-reveal, data-counter, data-parallax-speed) are driven by
 * <SiteMotion /> in the root layout.
 */
/** Names in the strip under the hero. Edit here; the marquee repeats the list to loop. */
const PARTNER_STRIP = [
  'IBM',
  'AICTE Approved',
  'INTI International University',
  'EY',
  'HDFC Bank',
  'HSBC',
  'Coal India',
  'Star Health Insurance',
  'Aptech Limited',
  'E-Intellisense',
  // Summer Internship 2026 organisations with an official logo on file (data/internships.ts).
  ...Object.keys(COMPANY_LOGOS).filter((n) => n !== 'E-Intellisense'),
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-floating-shapes">
          <div className="hf-shape hf-shape-1" data-parallax-speed="0.03"></div>
          <div className="hf-shape hf-shape-2" data-parallax-speed="0.05"></div>
          <div className="hf-shape hf-shape-3" data-parallax-speed="0.02"></div>
          <div className="hf-shape hf-shape-4" data-parallax-speed="0.04"></div>
        </div>
        <div className="hero-media">
          <img src={photoSrc(HERO.home)} alt={HERO.home.alt} className="hero-img" id="heroImg" />
          {/* Campus tour loop, under the overlay. Muted + playsInline so browsers allow autoplay;
              hidden for reduced-motion users, who get the still above. */}
          <video
            className="hero-video"
            id="heroVideo"
            src={BRAND.heroVideo}
            poster={BRAND.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot"></span>
            BBA and MBA Admissions Open 2027
          </p>
          <h1 className="hero-heading" data-split-text>
            <span className="line" data-text="Where">Where</span>
            <span className="line accent-italic" data-text="Leaders">Leaders</span>
            <span className="line" data-text="Are Made.">Are Made.</span>
          </h1>
          <p className="hero-sub">Best Business School in Kolkata, Eastern India.<br />MBA &amp; BBA programs powered by IBM &amp; Google Cloud.</p>
          <div className="hero-actions">
            <a href="#programs" className="btn-hero-primary">Explore Programs <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
            <a href="/apply" className="btn-hero-secondary">Apply Now</a>
          </div>
        </div>
        <a href="#about" className="hero-scroll-indicator" aria-label="Scroll down">
          <span className="scroll-label">Scroll</span>
          <div className="scroll-arrow">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2V18M4 12L10 18L16 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </a>
      </section>

      {/* ABSAT 2027 entry point */}
      <aside className="absat-banner" aria-label="ABSAT 2027 entrance test">
        <div className="container absat-banner-inner">
          <span className="absat-banner-tag">Admissions</span>
          <p>
            <strong>ABSAT 2027</strong> is the entrance test for the full-time MBA — two-year and one-year.
            One test, two attempts, the better score counts.
          </p>
          <a href="/absat" className="absat-latest-link" data-cta="home_to_absat">
            About ABSAT 2027
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </aside>

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-label">Internships and Placement Partners</div>
        <div className="ticker-track">
          <div className="ticker-inner" id="tickerInner">
            {/* The list is rendered twice so the marquee loops seamlessly. */}
            {[...PARTNER_STRIP, ...PARTNER_STRIP].map((name, i) => (
              <span className="tick-item" key={`${name}-${i}`}><OrgName name={name} /> <span className="tick-dot">●</span></span>
            ))}
          </div>
        </div>
      </div>

      {/* ABOUT TIG & TIU — copy from tnjee.in (Techno India University's own site) */}
      <section className="sec tig-tiu" id="tig-tiu">
        {/* Decorative: top-left light leak + a few sparkles, same vocabulary as About and Advantage. */}
        <div className="adv-leak tig-leak" aria-hidden="true"></div>
        <div className="about-sparks tig-sparks" aria-hidden="true">
          <span className="about-spark" style={{ left: '5%', top: '20%', width: 18, height: 18, animationDelay: '0.2s' }} />
          <span className="about-spark" style={{ left: '12%', top: '78%', width: 13, height: 13, animationDelay: '1.6s' }} />
          <span className="about-spark" style={{ left: '27%', top: '8%', width: 15, height: 15, animationDelay: '2.8s' }} />
          <span className="about-spark" style={{ left: '44%', top: '94%', width: 12, height: 12, animationDelay: '0.9s' }} />
          <span className="about-spark" style={{ left: '58%', top: '14%', width: 16, height: 16, animationDelay: '3.4s' }} />
          <span className="about-spark" style={{ left: '74%', top: '70%', width: 14, height: 14, animationDelay: '2.1s' }} />
          <span className="about-spark" style={{ left: '88%', top: '30%', width: 19, height: 19, animationDelay: '1.2s' }} />
          <span className="about-spark" style={{ left: '95%', top: '86%', width: 12, height: 12, animationDelay: '3.9s' }} />
        </div>
        <div className="container">
          <SecHead
            eyebrow="About TIG & TIU"
            heading="Techno India Group.<br /><em>Techno India University.</em>"
            lead="The scale of Eastern India’s largest education group and the depth of a research university — the home of ASMi Business School."
          />
          <div className="duo-grid">
            <article className="duo-card reveal-up">
              <span className="duo-frame" aria-hidden="true" />
              {orgLogo('Techno India Group') && <img src={orgLogo('Techno India Group')} alt="Techno India Group" className="duo-logo" loading="lazy" />}
              <p className="section-eyebrow">TIG</p>
              <h3>Techno India Group</h3>
              <p>
                One of the largest educational conglomerates in Eastern India, with alumni working across
                leading multinationals. The first in Eastern India to launch a Digital Campus on Google Cloud.
              </p>
            </article>
            <article className="duo-card reveal-up" data-delay={100}>
              <span className="duo-frame duo-frame-b" aria-hidden="true" />
              {orgLogo('Techno India University') && <img src={orgLogo('Techno India University')} alt="Techno India University, West Bengal" className="duo-logo" loading="lazy" />}
              <p className="section-eyebrow">TIU</p>
              <h3>Techno India University, West Bengal</h3>
              <p>
                A university built on innovation, research and industry-ready learning, at Salt Lake Sector V —
                the heart of Kolkata’s IT hub.
              </p>
            </article>
          </div>
          <div style={{ marginTop: 20 }} />
          <StatBand
            items={[
              { value: '1 Lakh+', label: 'Students' },
              { value: '5 Million+', label: 'Global alumni' },
              { value: '20+', label: 'Expert Faculties' },
              { value: '50+', label: 'Industry Mentors' },
            ]}
            note="Students and alumni: Techno India Group. Faculties and mentors: ASMi Business School."
          />
          <figure className="quote-card reveal-up">
            <div className="quote-mark" aria-hidden="true">“</div>
            <blockquote>
              Our aim is not to make people literate but to educate them in how best to use their knowledge and
              skills. I welcome students from all sectors to experience their academics with Techno India Group.
            </blockquote>
            <figcaption className="quote-author">
              <div className="quote-headshot"><Avatar list={PEOPLE} name="Prof. Dr. Goutam Roychowdhury" mono="GR" /></div>
              <div>
                <strong>Prof. Goutam Roychowdhury</strong>
                <span>Chairman, Techno India Group · Chancellor, Techno India University</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ABOUT ASMi */}
      <section className="sec about-asmi" id="about" aria-labelledby="about-asmi-h">
        {/* Decorative gold sparkles; the beam and corner glow are pseudo-elements. */}
        <div className="about-sparks" aria-hidden="true">
          <span className="about-spark" style={{ left: '6%', top: '14%', width: 24, height: 24, animationDelay: '0s' }} />
          <span className="about-spark" style={{ left: '14%', top: '72%', width: 17, height: 17, animationDelay: '1.2s' }} />
          <span className="about-spark" style={{ left: '22%', top: '38%', width: 14, height: 14, animationDelay: '2.4s' }} />
          <span className="about-spark" style={{ left: '31%', top: '88%', width: 20, height: 20, animationDelay: '0.6s' }} />
          <span className="about-spark" style={{ left: '41%', top: '10%', width: 15, height: 15, animationDelay: '1.8s' }} />
          <span className="about-spark" style={{ left: '47%', top: '60%', width: 12, height: 12, animationDelay: '3.0s' }} />
          <span className="about-spark" style={{ left: '55%', top: '92%', width: 22, height: 22, animationDelay: '0.3s' }} />
          <span className="about-spark" style={{ left: '63%', top: '22%', width: 14, height: 14, animationDelay: '2.1s' }} />
          <span className="about-spark" style={{ left: '71%', top: '48%', width: 19, height: 19, animationDelay: '1.4s' }} />
          <span className="about-spark" style={{ left: '78%', top: '80%', width: 15, height: 15, animationDelay: '2.7s' }} />
          <span className="about-spark" style={{ left: '86%', top: '16%', width: 22, height: 22, animationDelay: '0.9s' }} />
          <span className="about-spark" style={{ left: '92%', top: '58%', width: 14, height: 14, animationDelay: '1.6s' }} />
          <span className="about-spark" style={{ left: '96%', top: '90%', width: 19, height: 19, animationDelay: '3.3s' }} />
          <span className="about-spark" style={{ left: '3%', top: '52%', width: 15, height: 15, animationDelay: '2.0s' }} />
          <span className="about-spark" style={{ left: '36%', top: '28%', width: 10, height: 10, animationDelay: '0.4s' }} />
          <span className="about-spark" style={{ left: '68%', top: '6%', width: 17, height: 17, animationDelay: '2.9s' }} />
        </div>
        <div className="container">
          <div className="split-feature">
            <div className="about-photo reveal-up">
              <span className="about-ring" aria-hidden="true" />
              <span className="about-ring about-ring-2" aria-hidden="true" />
              <span className="about-ring about-ring-3" aria-hidden="true" />
              <div className="split-media">
                <img src={photoSrc(SECTION.homeAbout)} alt={SECTION.homeAbout.alt} loading="lazy" />
              </div>
              <span className="about-frame" aria-hidden="true" />
            </div>
            <div className="split-body reveal-up" data-delay={100}>
              <p className="section-eyebrow" data-text-reveal>About ASMi</p>
              <h2 className="sec-heading" id="about-asmi-h" data-text-reveal>
                &ldquo;ASMI&rdquo; is Sanskrit<br />for <em>&ldquo;I am.&rdquo;</em>
              </h2>
              <p className="sec-lead">
                The name stands for self-belief, identity and individual potential — which is the
                whole argument for the school. ASMi Business School is part of Techno India
                University, West Bengal, and its AICTE-approved programmes are taught from a
                vertical campus on the 15th floor of Godrej Genesis, in the middle of Kolkata&rsquo;s
                Sector V technology district.
              </p>
              <p className="sec-lead">
                The teaching model is deliberately practical: live projects, case discussion and
                direct industry interaction, with analytics content co-designed with IBM and a
                faculty bench of practitioners as well as academics. You study surrounded by the
                companies you are preparing to join.
              </p>

              <dl className="about-facts">
                <div className="about-fact">
                  <dt>Part of</dt>
                  <dd>Techno India University, West Bengal</dd>
                </div>
                <div className="about-fact">
                  <dt>Approval</dt>
                  <dd>AICTE-approved programmes</dd>
                </div>
                <div className="about-fact">
                  <dt>Curriculum partners</dt>
                  <dd>IBM &amp; Google Cloud</dd>
                </div>
                <div className="about-fact">
                  <dt>Corporate Campus</dt>
                  <dd>Godrej Genesis, Sector V, Kolkata</dd>
                </div>
              </dl>

              <div className="about-links">
                <a href="/programs" className="link-cta">
                  Explore our programmes
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
                <a href="/faculty" className="link-cta">
                  Meet the faculty
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ASMI — STATS */}
      <section className="why-section" id="why">
        {/* Decorative: bottom-left light leak; the stats grid gets a border light and a shine sweep in CSS. */}
        <div className="adv-leak why-leak" aria-hidden="true"></div>
        <div className="section-divider-animated">
          <div className="divider-line"></div>
          <div className="divider-dot"></div>
          <div className="divider-line"></div>
        </div>
        <div className="container">
          <div className="why-header reveal-up">
            <p className="section-eyebrow" data-text-reveal>Why ASMi Business School</p>
            <h2 className="section-heading" data-text-reveal>Numbers that<br /><em>define excellence</em></h2>
          </div>
          <div className="why-grid" data-stagger="80">
            <div className="why-stat reveal-up" data-delay="0">
              <div className="wstat-num" data-counter data-target="20.38" data-prefix="₹" data-suffix=" LPA" data-decimals="2">₹0 LPA</div>
              <div className="wstat-label">Highest Package</div>
              <div className="wstat-sub">2023–25 batch</div>
            </div>
            <div className="why-stat reveal-up" data-delay="80">
              <div className="wstat-num" data-counter data-target="14.20" data-prefix="₹" data-suffix=" LPA" data-decimals="2">₹0 LPA</div>
              <div className="wstat-label">Average Package</div>
              <div className="wstat-sub">2023–25 batch</div>
            </div>
            <div className="why-stat reveal-up" data-delay="160">
              <div className="wstat-num" data-counter data-target="13.50" data-prefix="₹" data-suffix=" LPA" data-decimals="2">₹0 LPA</div>
              <div className="wstat-label">Median Package</div>
              <div className="wstat-sub">2023–25 batch</div>
            </div>
            <div className="why-stat reveal-up" data-delay="240">
              <div className="wstat-num" data-counter data-target="20" data-suffix="+" data-decimals="0">0+</div>
              <div className="wstat-label">Expert Faculty</div>
              <div className="wstat-sub">Industry veterans</div>
            </div>
            <div className="why-stat reveal-up" data-delay="320">
              <div className="wstat-num" data-counter data-target="12" data-suffix="+" data-decimals="0">0+</div>
              <div className="wstat-label">Industry Mentors</div>
              <div className="wstat-sub">CXOs &amp; founders</div>
            </div>
            <div className="why-stat reveal-up" data-delay="400">
              <div className="wstat-num" data-counter data-target="10" data-suffix="+" data-decimals="0">0+</div>
              <div className="wstat-label">Specializations</div>
              <div className="wstat-sub">MBA tracks</div>
            </div>
          </div>
          <div className="why-logos-label reveal-up">Trusted by India's leading organizations</div>
          <div className="why-logos reveal-up">
            <span className="logo-pill"><OrgName name="IBM" /></span>
            <span className="logo-pill"><OrgName name="Google Cloud" /></span>
            <span className="logo-pill"><OrgName name="EY" /></span>
            <span className="logo-pill"><OrgName name="HDFC Bank" /></span>
            <span className="logo-pill"><OrgName name="HSBC" /></span>
            <span className="logo-pill"><OrgName name="Coal India" /></span>
            <span className="logo-pill"><OrgName name="Star Health" /></span>
            <span className="logo-pill"><OrgName name="Aptech" /></span>
          </div>
        </div>
      </section>

      {/* ADVANTAGE — 10 REASONS */}
      <section className="advantage-section" id="advantage">
        {/* Decorative: corner light leak + golden ribbons. All aria-hidden, pointer-events none. */}
        <div className="adv-leak" aria-hidden="true"></div>
        <div className="adv-leak adv-leak-b" aria-hidden="true"></div>
        <svg className="adv-ribbon" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="advGold" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0" stopColor="#7a5a14" />
              <stop offset="0.22" stopColor="#e8d080" />
              <stop offset="0.45" stopColor="#b8902c" />
              <stop offset="0.68" stopColor="#fff1a8" />
              <stop offset="0.85" stopColor="#c9a84c" />
              <stop offset="1" stopColor="#8a6a1f" />
            </linearGradient>
            <linearGradient id="advShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="advClipA"><path d="M -60 760 C 260 650 420 860 760 700 S 1180 330 1520 250 L 1520 335 C 1180 415 1000 800 740 790 C 420 940 260 740 -60 850 Z" /></clipPath>
            <clipPath id="advClipB"><path d="M -60 560 C 300 470 520 700 820 540 S 1200 250 1520 170 L 1520 206 C 1200 292 1000 610 800 586 C 520 760 300 520 -60 604 Z" /></clipPath>
          </defs>
          <g className="adv-rib adv-rib-b">
            <path d="M -60 560 C 300 470 520 700 820 540 S 1200 250 1520 170 L 1520 206 C 1200 292 1000 610 800 586 C 520 760 300 520 -60 604 Z" fill="url(#advGold)" />
            <path d="M -60 560 C 300 470 520 700 820 540 S 1200 250 1520 170" fill="none" stroke="#fff6c2" strokeOpacity="0.8" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <g clipPath="url(#advClipB)"><rect className="adv-shine adv-shine-b" x="-300" y="0" width="300" height="900" fill="url(#advShine)" /></g>
          </g>
          <g className="adv-rib adv-rib-a">
            <path d="M -60 760 C 260 650 420 860 760 700 S 1180 330 1520 250 L 1520 335 C 1180 415 1000 800 740 790 C 420 940 260 740 -60 850 Z" fill="url(#advGold)" />
            <path d="M -60 760 C 260 650 420 860 760 700 S 1180 330 1520 250" fill="none" stroke="#fff6c2" strokeOpacity="0.85" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <g clipPath="url(#advClipA)"><rect className="adv-shine" x="-400" y="0" width="400" height="900" fill="url(#advShine)" /></g>
          </g>
        </svg>
        <div className="floating-accent fa-1" data-parallax-speed="0.02"></div>
        <div className="floating-accent fa-2" data-parallax-speed="0.04"></div>
        <div className="container">
          <div className="adv-header reveal-up">
            <div className="adv-header-left">
              <p className="section-eyebrow" data-text-reveal>The ASMi Advantage</p>
              <h2 className="section-heading" data-text-reveal>10 reasons to choose<br /><em>ASMi Business School</em></h2>
            </div>
            <p className="section-desc adv-header-desc">AICTE-approved programs designed for tomorrow's leaders, with real-world industry integration.</p>
          </div>
          <div className="advantage-grid">

            <div className="adv-card reveal-up" data-delay="0">
              <span className="adv-bg-num" aria-hidden="true">01</span>
              <div className="adv-top">
                <span className="adv-num">01</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">AICTE Approved</h3>
              <p className="adv-desc">Nationally recognized programs meeting the highest quality benchmarks set by AICTE.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="55">
              <span className="adv-bg-num" aria-hidden="true">02</span>
              <div className="adv-top">
                <span className="adv-num">02</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">IBM-Powered Learning</h3>
              <p className="adv-desc">Curriculum co-developed with IBM, integrating AI, data analytics, and cutting-edge technology.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="110">
              <span className="adv-bg-num" aria-hidden="true">03</span>
              <div className="adv-top">
                <span className="adv-num">03</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Diverse Specializations</h3>
              <p className="adv-desc">Eight tracks — HR, Marketing, FinTech, Entrepreneurship &amp; Innovation, Healthcare, Family Business, Retail &amp; Luxury Brand, and Digital Marketing &amp; E-Commerce.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="165">
              <span className="adv-bg-num" aria-hidden="true">04</span>
              <div className="adv-top">
                <span className="adv-num">04</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Real-World Projects</h3>
              <p className="adv-desc">Hands-on case studies, live internships, and industry challenges from day one.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="220">
              <span className="adv-bg-num" aria-hidden="true">05</span>
              <div className="adv-top">
                <span className="adv-num">05</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Strong Placement Network</h3>
              <p className="adv-desc">Dedicated placement cell with direct access to top recruiters across India.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="0">
              <span className="adv-bg-num" aria-hidden="true">06</span>
              <div className="adv-top">
                <span className="adv-num">06</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Global Alumni Network</h3>
              <p className="adv-desc">Lifelong connections with alumni across industries and geographies worldwide.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="55">
              <span className="adv-bg-num" aria-hidden="true">07</span>
              <div className="adv-top">
                <span className="adv-num">07</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Experienced Faculty</h3>
              <p className="adv-desc">Industry veterans and IIT/IIM alumni bringing decades of real-world expertise.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="110">
              <span className="adv-bg-num" aria-hidden="true">08</span>
              <div className="adv-top">
                <span className="adv-num">08</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">International Study Tours</h3>
              <p className="adv-desc">Global exposure through immersive study tours to Malaysia, INTI University &amp; beyond.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="165">
              <span className="adv-bg-num" aria-hidden="true">09</span>
              <div className="adv-top">
                <span className="adv-num">09</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Vibrant Campus Life</h3>
              <p className="adv-desc">Events, clubs, boot camps, and a thriving student community at Godrej Genesis.</p>
              <div className="adv-bar"></div>
            </div>

            <div className="adv-card reveal-up" data-delay="220">
              <span className="adv-bg-num" aria-hidden="true">10</span>
              <div className="adv-top">
                <span className="adv-num">10</span>
                <span className="adv-icon-btn"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1H11M11 1V11M1 11L10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </div>
              <h3 className="adv-title">Executive MBA Programs</h3>
              <p className="adv-desc">Flexible EMBA designed for CXOs, senior managers, and growth-minded professionals.</p>
              <div className="adv-bar"></div>
            </div>

          </div>
        </div>
      </section>

      {/* PROGRAMS — EXPANDING ACCORDION */}
      <section className="programs-section" id="programs">
        <div className="pg-bg-pattern"></div>
        <div className="container">
          <div className="section-header reveal-up">
            <p className="section-eyebrow" data-text-reveal>Our Programmes</p>
            <h2 className="section-heading" data-text-reveal>Future-focused programs<br /><em>for tomorrow's leaders</em></h2>
          </div>

          <div className="pg-grid">
            {/* MBA */}
            <a href="/programs/mba" className="pg-card reveal-up" data-delay="0">
              <div className="pg-card-media">
                <img src={assetSrc(getProgram('mba')!.image)} alt="MBA Program" className="pg-card-img" />
                <div className="pg-card-shade"></div>
                <span className="pg-type">MBA</span>
                <span className="pg-badge flagship">Flagship</span>
              </div>
              <div className="pg-card-body">
                <span className="pg-duration">2 Years · Full Time</span>
                <h3 className="pg-card-title">Master of Business Administration (MBA)</h3>
                <p className="pg-card-desc">Future-focused curriculum with 8 specializations — HR, Marketing, FinTech, Entrepreneurship &amp; Innovation, Healthcare, Family Business, Retail &amp; Luxury Brand, and Digital Marketing &amp; E-Commerce. Powered by IBM.</p>
                <div className="pg-tags">
                  <span>HR</span><span>Marketing</span><span>FinTech</span><span>Healthcare</span>
                </div>
                <div className="pg-reveal">
                  <ul className="pg-points">
                    <li>8 industry-aligned specializations</li>
                    <li>IBM &amp; Google Cloud powered curriculum</li>
                    <li>₹20.38 LPA highest package (2023–25)</li>
                  </ul>
                </div>
                <span className="pg-cta">
                  Explore Programme <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12 4L18 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M18 10H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </span>
              </div>
            </a>

            {/* One-Year MBA (NEP 4+1) */}
            <a href="/programs/mba-1-year" className="pg-card reveal-up" data-delay="100">
              <div className="pg-card-media">
                <img src={assetSrc(getProgram('mba-1-year')!.image)} alt="One-Year MBA Program" className="pg-card-img" />
                <div className="pg-card-shade"></div>
                <span className="pg-type">MBA</span>
                <span className="pg-badge">NEP 4+1</span>
              </div>
              <div className="pg-card-body">
                <span className="pg-duration">1 Year · Full Time</span>
                <h3 className="pg-card-title">One-Year MBA</h3>
                <p className="pg-card-desc">For graduates of a four-year undergraduate degree. Under NEP 2020 it is 3+2 or 4+1 — finish a four-year BBA and your MBA takes one year. Same eight specializations, AICTE-approved, admission through ABSAT.</p>
                <div className="pg-tags">
                  <span>NEP 4+1</span><span>8 Specializations</span><span>AICTE</span>
                </div>
                <div className="pg-reveal">
                  <ul className="pg-points">
                    <li>Same 8 specializations as the two-year MBA</li>
                    <li>IBM &amp; Google Cloud powered curriculum</li>
                    <li>The next step after the ASMi BBA</li>
                  </ul>
                </div>
                <span className="pg-cta">
                  Explore Programme <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12 4L18 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M18 10H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </span>
              </div>
            </a>

            {/* BBA */}
            <a href="/programs/bba" className="pg-card reveal-up" data-delay="200">
              <div className="pg-card-media">
                <img src={assetSrc(getProgram('bba')!.image)} alt="BBA Program" className="pg-card-img" />
                <div className="pg-card-shade"></div>
                <span className="pg-type">BBA</span>
                <span className="pg-badge">Undergraduate</span>
              </div>
              <div className="pg-card-body">
                <span className="pg-duration">4 Years · Full Time</span>
                <h3 className="pg-card-title">Bachelor of Business Administration (BBA)</h3>
                <p className="pg-card-desc">Specialization in Business Analytics with industry-integrated learning powered by IBM. Build your analytical edge from year one.</p>
                <div className="pg-tags">
                  <span>Business Analytics</span><span>IBM Powered</span>
                </div>
                <div className="pg-reveal">
                  <ul className="pg-points">
                    <li>Analytics-first undergraduate track</li>
                    <li>Live projects from the first year</li>
                    <li>Then a one-year MBA (NEP 4+1)</li>
                  </ul>
                </div>
                <span className="pg-cta">
                  Explore Programme <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12 4L18 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M18 10H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </span>
              </div>
            </a>

            {/* MBA for Working Professionals (the Executive MBA programme) */}
            <a href="/programs/executive-mba" className="pg-card reveal-up" data-delay="300">
              <div className="pg-card-media">
                <img src={assetSrc(getProgram('executive-mba')!.image)} alt="MBA for Working Professionals" className="pg-card-img" />
                <div className="pg-card-shade"></div>
                <span className="pg-type">MBA</span>
                <span className="pg-badge">Working Professionals</span>
              </div>
              <div className="pg-card-body">
                <span className="pg-duration">Flexible · Weekend Modules</span>
                <h3 className="pg-card-title">MBA for Working Professionals</h3>
                <p className="pg-card-desc">Designed for CXOs, senior managers, entrepreneurs, and growth-minded professionals. Immersive case-based, flexible modules.</p>
                <div className="pg-tags">
                  <span>Leadership</span><span>Strategy</span><span>Flexible</span>
                </div>
                <div className="pg-reveal">
                  <ul className="pg-points">
                    <li>Weekend &amp; modular scheduling</li>
                    <li>Case-based, peer-led classrooms</li>
                    <li>Built for CXOs and founders</li>
                  </ul>
                </div>
                <span className="pg-cta">
                  Explore Programme <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12 4L18 10L12 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M18 10H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* STUDY TOUR — IMMERSIVE BANNER */}
      <section className="st-immersive">
        <div className="st-bg-wrap">
          {/* Three tour photos slide past in a loop; the first is repeated at the end so the wrap is seamless.
              Eager, not lazy: in the 400%-wide sliding strip, Chrome's lazy loader never fired on wide screens. */}
          <div className="st-slides" style={{ ['--n' as string]: TOUR_SLIDES.length }}>
            {[...TOUR_SLIDES, TOUR_SLIDES[0]].map((s, i) => (
              <img key={i} src={photoSrc(s)} alt={i < TOUR_SLIDES.length ? s.alt : ''} aria-hidden={i === TOUR_SLIDES.length || undefined} loading="eager" decoding="async" fetchPriority="low" className="st-bg-img" />
            ))}
          </div>
          <div className="st-bg-overlay"></div>
        </div>

        <div className="container st-container">
          <div className="st-content reveal-up">
            <p className="section-eyebrow st-eyebrow" data-text-reveal>Global Exposure</p>
            <h2 className="st-heading" data-text-reveal>Mandatory<br /><em>International Study Tour</em></h2>
            <p className="st-desc">An immersive study tour to Malaysia in partnership with INTI International University — combining industry immersion, cultural discovery, and real-world business exposure.</p>

            <div className="st-highlights">
              <div className="st-highlight-card reveal-up" data-delay="100">
                <div className="st-hl-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 1L13 7L19 8L14.5 12.5L15.5 18.5L10 15.5L4.5 18.5L5.5 12.5L1 8L7 7L10 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div>
                  <strong>INTI International University</strong>
                  <p>Industry experts & global academics</p>
                </div>
              </div>
              <div className="st-highlight-card reveal-up" data-delay="200">
                <div className="st-hl-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" /><path d="M2 10H18M10 2C12.5 4.5 14 7 14 10C14 13 12.5 15.5 10 18M10 2C7.5 4.5 6 7 6 10C6 13 7.5 15.5 10 18" stroke="currentColor" strokeWidth="1.5" /></svg>
                </div>
                <div>
                  <strong>Cultural Heritage Visits</strong>
                  <p>Diverse business cultures & markets</p>
                </div>
              </div>
              <div className="st-highlight-card reveal-up" data-delay="300">
                <div className="st-hl-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" /><path d="M6 6V4C6 2.9 6.9 2 8 2H12C13.1 2 14 2.9 14 4V6" stroke="currentColor" strokeWidth="1.5" /></svg>
                </div>
                <div>
                  <strong>Factory Tours</strong>
                  <p>Royal Selangor & Beryl’s — real ops</p>
                </div>
              </div>
            </div>

            <a href="/apply" className="st-cta-btn">
              Explore Programs <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>

          {/* Floating location badge */}
          <div className="st-loc-badge reveal-up" data-delay="400">
            <div className="st-loc-ring"></div>
            <div className="st-loc-inner">
              <span className="st-loc-flag">🇲🇾</span>
              <div>
                <span className="st-loc-label">Study Tour</span>
                <span className="st-loc-dest">Malaysia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLACEMENTS */}
      <section className="placements-section" id="placements">
        <div className="pl-bg-grid"></div>
        <div className="pl-orb pl-orb-1"></div>
        <div className="pl-orb pl-orb-2"></div>
        <div className="section-divider-animated">
          <div className="divider-line"></div>
          <div className="divider-dot"></div>
          <div className="divider-line"></div>
        </div>
        <div className="container">
          {/* Header */}
          <div className="pl-header reveal-up">
            <div className="pl-header-left">
              <p className="section-eyebrow pl-eyebrow" data-text-reveal>Placement Report 2025 · Summer Internships 2026</p>
              <h2 className="pl-main-heading" data-text-reveal>Internships &amp;<br /><em>Placements</em></h2>
            </div>
            <div className="pl-header-right">
              <p className="pl-header-desc"><strong className="pl-header-strong">Our students join India's top companies.</strong> 100% placement assistance with direct access to India's leading recruiters across BFSI, consulting, tech, and FMCG sectors — and this summer, {INTERNSHIPS.length} students are interning across {INTERN_COMPANIES.length} organisations.</p>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="pl-stats-strip reveal-up">
            <div className="pl-stat-item">
              <span className="pl-stat-num" data-counter data-target="20.38" data-prefix="₹" data-suffix=" LPA" data-decimals="2">₹0 LPA</span>
              <span className="pl-stat-label">Highest CTC</span>
            </div>
            <div className="pl-stat-divider"></div>
            <div className="pl-stat-item">
              <span className="pl-stat-num" data-counter data-target="14.20" data-prefix="₹" data-suffix=" LPA" data-decimals="2">₹0 LPA</span>
              <span className="pl-stat-label">Average CTC</span>
            </div>
            <div className="pl-stat-divider"></div>
            <div className="pl-stat-item">
              <span className="pl-stat-num" data-counter data-target="13.50" data-prefix="₹" data-suffix=" LPA" data-decimals="2">₹0 LPA</span>
              <span className="pl-stat-label">Median CTC</span>
            </div>
            <div className="pl-stat-divider"></div>
            <div className="pl-stat-item">
              <span className="pl-stat-num">2023–25</span>
              <span className="pl-stat-label">Batch</span>
            </div>
          </div>

          {/* Bento Cards */}
          <div className="pl-bento" data-stagger="100">
            {/* Featured card */}
            <div className="pl-card-v2 pl-featured reveal-up" data-delay="0">
              <div className="pl-card-glow"></div>
              <div className="pl-card-inner">
                <div className="pl-badge-top">⭐ Top Placement</div>
                <div className="pl-v2-avatar-wrap">
                  <div className="pl-v2-avatar"><Avatar list={PLACED} name="Arindam Dhali" mono="AD" /></div>
                  <div className="pl-v2-ring"></div>
                </div>
                <h4 className="pl-v2-name">Arindam Dhali</h4>
                <span className="pl-v2-batch">MBA · 2023–25</span>
                <div className="pl-v2-company-wrap">
                  <span className="pl-v2-placed">Placed at</span>
                  <span className={orgLogo("EY") ? "pl-v2-company has-logo" : "pl-v2-company"}><OrgName name="EY" /></span>
                </div>
                <div className="pl-v2-package">₹20.38 LPA</div>
              </div>
            </div>

            {/* Regular cards */}
            <div className="pl-card-v2 reveal-up" data-delay="100">
              <div className="pl-card-glow"></div>
              <div className="pl-card-inner">
                <div className="pl-v2-avatar-wrap">
                  <div className="pl-v2-avatar"><Avatar list={PLACED} name="Oindrila Chakraborty" mono="OC" /></div>
                </div>
                <h4 className="pl-v2-name">Oindrila Chakraborty</h4>
                <span className="pl-v2-batch">MBA · 2023–25</span>
                <div className="pl-v2-company-wrap">
                  <span className="pl-v2-placed">Placed at</span>
                  <span className={orgLogo("E-Intellisense") ? "pl-v2-company has-logo" : "pl-v2-company"}><OrgName name="E-Intellisense" /></span>
                </div>
              </div>
            </div>

            <div className="pl-card-v2 reveal-up" data-delay="200">
              <div className="pl-card-glow"></div>
              <div className="pl-card-inner">
                <div className="pl-v2-avatar-wrap">
                  <div className="pl-v2-avatar"><Avatar list={PLACED} name="Nilargaha Roy" mono="NR" /></div>
                </div>
                <h4 className="pl-v2-name">Nilargaha Roy</h4>
                <span className="pl-v2-batch">MBA · 2023–25</span>
                <div className="pl-v2-company-wrap">
                  <span className="pl-v2-placed">Placed at</span>
                  <span className={orgLogo("RAM HR Consultancy") ? "pl-v2-company has-logo" : "pl-v2-company"}><OrgName name="RAM HR Consultancy" /></span>
                </div>
              </div>
            </div>

            <div className="pl-card-v2 reveal-up" data-delay="300">
              <div className="pl-card-glow"></div>
              <div className="pl-card-inner">
                <div className="pl-v2-avatar-wrap">
                  <div className="pl-v2-avatar"><Avatar list={PLACED} name="Ishika Nath" mono="IN" /></div>
                </div>
                <h4 className="pl-v2-name">Ishika Nath</h4>
                <span className="pl-v2-batch">MBA · 2023–25</span>
                <div className="pl-v2-company-wrap">
                  <span className="pl-v2-placed">Placed at</span>
                  <span className={orgLogo("E-Intellisense") ? "pl-v2-company has-logo" : "pl-v2-company"}><OrgName name="E-Intellisense" /></span>
                </div>
              </div>
            </div>

            <div className="pl-card-v2 reveal-up" data-delay="400">
              <div className="pl-card-glow"></div>
              <div className="pl-card-inner">
                <div className="pl-v2-avatar-wrap">
                  <div className="pl-v2-avatar"><Avatar list={PLACED} name="Rika Roy" mono="RR" /></div>
                </div>
                <h4 className="pl-v2-name">Rika Roy</h4>
                <span className="pl-v2-batch">MBA · 2023–25</span>
                <div className="pl-v2-company-wrap">
                  <span className="pl-v2-placed">Placed at</span>
                  <span className={orgLogo("Lifestyle International") ? "pl-v2-company has-logo" : "pl-v2-company"}><OrgName name="Lifestyle International" /></span>
                </div>
              </div>
            </div>
          </div>

          {/* Summer Internships 2026 — counts up top, then two quiet marquees
              (organisations, then students) instead of a long list. Full list on /placements. */}
          <div className="pl-intern reveal-up">
            <div className="pl-intern-head">
              <div>
                <p className="pl-intern-eyebrow">Summer Internships · 2026</p>
                <h3 className="pl-intern-title">Learning on the job, <em>this summer</em></h3>
              </div>
              <div className="pl-intern-kpis">
                <div><span className="pl-stat-num" data-counter data-target={INTERNSHIPS.length}>{INTERNSHIPS.length}</span><span className="pl-stat-label">Students interning</span></div>
                <div><span className="pl-stat-num" data-counter data-target={INTERN_COMPANIES.length}>{INTERN_COMPANIES.length}</span><span className="pl-stat-label">Organisations</span></div>
                <div><span className="pl-stat-num">{INTERN_DOMAINS.length}</span><span className="pl-stat-label">Domains</span></div>
              </div>
            </div>

            <div className="pl-intern-track" aria-label="Internship organisations">
              <div className="pl-intern-inner" style={{ animationDuration: `${INTERN_COMPANIES.length * 2.4}s` }}>
                {[...INTERN_COMPANIES, ...INTERN_COMPANIES].map((c, i) => (
                  <span className="pl-co-tile" key={`${c.name}-${i}`} aria-hidden={i >= INTERN_COMPANIES.length || undefined}>
                    <CompanyMark name={c.name} />
                    <span>{c.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pl-intern-track" aria-label="Students and their internships">
              <div className="pl-intern-inner is-reverse" style={{ animationDuration: `${INTERNSHIPS.length * 3}s` }}>
                {[...INTERNSHIPS, ...INTERNSHIPS].map((s, i) => (
                  <span className="pl-st-chip" key={`${s.name}-${s.company}-${i}`} aria-hidden={i >= INTERNSHIPS.length || undefined}>
                    <StudentAvatar intern={s} size="sm" />
                    <span className="pl-st-text">
                      <strong>{s.name}</strong>
                      <span>{s.role} · {s.company}</span>
                    </span>
                    <span className="pl-st-prog">{s.program}</span>
                  </span>
                ))}
              </div>
            </div>

            <a href="/placements#internships" className="pl-intern-link">
              See all {INTERNSHIPS.length} internships
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>

          {/* Recruiters marquee */}
          <div className="pl-recruiters reveal-up">
            <div className="pl-rec-label">Our Recruiters</div>
            <div className="pl-rec-track">
              <div className="pl-rec-inner">
                <span className="pl-rec-item"><OrgName name="EY" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="HDFC Bank" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="HSBC" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="E-Intellisense" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Coal India" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Star Health" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Lifestyle Intl." /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="RAM HR" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Aptech" /></span>
                <span className="pl-rec-dot">◆</span>
                {/* duplicate for loop */}
                <span className="pl-rec-item"><OrgName name="EY" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="HDFC Bank" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="HSBC" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="E-Intellisense" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Coal India" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Star Health" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Lifestyle Intl." /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="RAM HR" /></span>
                <span className="pl-rec-dot">◆</span>
                <span className="pl-rec-item"><OrgName name="Aptech" /></span>
                <span className="pl-rec-dot">◆</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="pl-cta-wrap reveal-up">
            <a href="/apply" className="pl-cta-btn">
              Download Placement Report <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1V11M4 7L8 11L12 7M2 14H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* FACULTY — 3D FLIP CARD STAGE */}
      <section className="faculty-section" id="faculty">
        {/* Animated spotlights */}
        <div className="fac-spotlight fac-spotlight-1"></div>
        <div className="fac-spotlight fac-spotlight-2"></div>
        {/* Particle dots */}
        <div className="fac-particles" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span>
        </div>

        <div className="container">
          {/* Header */}
          <div className="fac-stage-header reveal-up">
            <div className="fac-stage-left">
              <p className="section-eyebrow fac-stage-eyebrow" data-text-reveal>Meet Our Faculty</p>
              <h2 className="fac-stage-heading" data-text-reveal>Learn from<br /><em>industry leaders</em></h2>
            </div>
            <div className="fac-stage-right">
              <p className="fac-stage-desc">IIT &amp; IIM alumni, CXOs, and industry veterans bringing decades of real-world expertise to the classroom.</p>
              <div className="fac-stage-badge">
                <span className="fac-stage-num">20+</span>
                <span className="fac-stage-label">Expert Faculty</span>
              </div>
            </div>
          </div>

          {/* 3D Flip Card Grid */}
          <div className="fac-flip-grid">

            {/* Card 01 */}
            <div className="fac-flip-wrap reveal-up" data-delay="0">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">01</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Dr. Gautam Majumdar" mono="GM" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Dr. Gautam Majumdar</h4>
                    <span>Pro Vice-Chancellor, TIU</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">01</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Dr. Gautam Majumdar" mono="GM" /></div>
                    <h4>Dr. Gautam Majumdar</h4>
                    <span className="fac-flip-back-role">Pro Vice-Chancellor, TIU</span>
                    <p>Ph.D., Jadavpur · Former VC, MAKAUT. Bringing extensive academic excellence and engineering insights.</p>
                    <div className="fac-flip-tags"><span>Academia</span><span>Engineering</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 02 */}
            <div className="fac-flip-wrap reveal-up" data-delay="80">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">02</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Kaustav Majumdar" mono="KM" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Kaustav Majumdar</h4>
                    <span>Chief Mentor</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">02</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Kaustav Majumdar" mono="KM" /></div>
                    <h4>Kaustav Majumdar</h4>
                    <span className="fac-flip-back-role">Chief Mentor</span>
                    <p>Leadership, Strategy &amp; Innovation. Decades of strategic leadership shaping future business leaders.</p>
                    <div className="fac-flip-tags"><span>Strategy</span><span>Leadership</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 03 */}
            <div className="fac-flip-wrap reveal-up" data-delay="160">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">03</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Bhumita Bhattacharyya" mono="BB" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Bhumita Bhattacharyya</h4>
                    <span>Asst. Professor &amp; Academic Coordinator</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">03</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Bhumita Bhattacharyya" mono="BB" /></div>
                    <h4>Bhumita Bhattacharyya</h4>
                    <span className="fac-flip-back-role">Asst. Professor &amp; Academic Coordinator</span>
                    <p>Soft skills, campus experience and student well-being. Shaping confident communicators and resilient leaders.</p>
                    <div className="fac-flip-tags"><span>Soft Skills</span><span>Well-being</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 04 */}
            <div className="fac-flip-wrap reveal-up" data-delay="240">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">04</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Rituraj Brahmachari" mono="RB" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Rituraj Brahmachari</h4>
                    <span>Senior Management, Biz Dev</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">04</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Rituraj Brahmachari" mono="RB" /></div>
                    <h4>Rituraj Brahmachari</h4>
                    <span className="fac-flip-back-role">Senior Management, Biz Dev</span>
                    <p>Former VP, Times of India (Times Network). Media maven specializing in explosive sales growth.</p>
                    <div className="fac-flip-tags"><span>Media</span><span>Sales</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 05 */}
            <div className="fac-flip-wrap reveal-up" data-delay="0">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">05</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Rahul Rungta" mono="RR" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Rahul Rungta</h4>
                    <span>CMO, E-Intellisense</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">05</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Rahul Rungta" mono="RR" /></div>
                    <h4>Rahul Rungta</h4>
                    <span className="fac-flip-back-role">CMO, E-Intellisense</span>
                    <p>Founder, Edge24x7 · Finance &amp; Entrepreneurship. Empowering startups through sharp financial acumen.</p>
                    <div className="fac-flip-tags"><span>Finance</span><span>Startup</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 06 */}
            <div className="fac-flip-wrap reveal-up" data-delay="80">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">06</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Geeta Tolia" mono="GT" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Geeta Tolia</h4>
                    <span>Independent Director</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">06</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Geeta Tolia" mono="GT" /></div>
                    <h4>Geeta Tolia</h4>
                    <span className="fac-flip-back-role">Independent Director</span>
                    <p>Divgi TorqTransfer · Co-Founder, Gravitech. Leading corporate governance and board-level strategies.</p>
                    <div className="fac-flip-tags"><span>Board</span><span>Governance</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 07 */}
            <div className="fac-flip-wrap reveal-up" data-delay="160">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">07</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Soumyadeep Chakraborty" mono="SC" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Soumyadeep Chakraborty</h4>
                    <span>Chief Digital Officer</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">07</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Soumyadeep Chakraborty" mono="SC" /></div>
                    <h4>Soumyadeep Chakraborty</h4>
                    <span className="fac-flip-back-role">Chief Digital Officer</span>
                    <p>Ex Big-4 · IIM Bangalore · Growth Hacker. Driving digital transformation and data-led innovation.</p>
                    <div className="fac-flip-tags"><span>Digital</span><span>IIM</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 08 */}
            <div className="fac-flip-wrap reveal-up" data-delay="240">
              <div className="fac-flip-inner">
                <div className="fac-flip-front">
                  <span className="fac-flip-num">08</span>
                  <div className="fac-flip-monogram"><Avatar list={PEOPLE} name="Dr. Manta Dey" mono="MD" /></div>
                  <div className="fac-flip-front-info">
                    <h4>Dr. Manta Dey</h4>
                    <span>Associate Professor, Finance</span>
                  </div>
                  <div className="fac-flip-hint">Hover to reveal ↗</div>
                </div>
                <div className="fac-flip-back">
                  <span className="fac-flip-back-num">08</span>
                  <div className="fac-flip-back-content">
                    <div className="fac-flip-back-monogram"><Avatar list={PEOPLE} name="Dr. Manta Dey" mono="MD" /></div>
                    <h4>Dr. Manta Dey</h4>
                    <span className="fac-flip-back-role">Associate Professor, Finance</span>
                    <p>Theory meets real-world applications. Bridging academic finance with practical industry models.</p>
                    <div className="fac-flip-tags"><span>Finance</span><span>Research</span></div>
                  </div>
                </div>
              </div>
            </div>

          </div>{/* /.fac-flip-grid */}

          {/* Industry mentors */}
          <div className="fac-mt-header reveal-up">
            <div className="fac-mt-header-left">
              <p className="section-eyebrow fac-stage-eyebrow" data-text-reveal>Industry Connect</p>
              <h3 className="fac-mt-heading">Mentors from <em>the field</em></h3>
            </div>
            <div className="fac-mt-header-right">
              <span className="fac-mt-count">12<span>+</span></span>
              <p className="fac-mt-desc">CXOs, founders, and industry leaders guide the next generation of business professionals.</p>
            </div>
          </div>
        </div>

        {/* Row 1 — scrolls left */}
        <div className="fac-mt-row mt-scroll-row mt-row-1">
          <div className="mt-scroll-track" id="mtTrack1">
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Debjani Mookjherjee" mono="DM" /></div><div className="mt-h-info"><h4>Debjani Mookjherjee</h4><span className="mt-h-role">Founder, Nanigarh</span><p>Shark Tank India S4 · Brandigence</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Hemant Lodhia" mono="HL" /></div><div className="mt-h-info"><h4>Hemant Lodhia</h4><span className="mt-h-role">Founder</span><p>Windamere Projects</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Krittika Simlai" mono="KS" /></div><div className="mt-h-info"><h4>Krittika Simlai</h4><span className="mt-h-role">CSR Manager, HDFC Bank</span><p>West Bengal Operations</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Pallab Ghosh" mono="PG" /></div><div className="mt-h-info"><h4>Pallab Ghosh</h4><span className="mt-h-role">Co-Founder</span><p>GAPPU</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Arun Mukherjee" mono="AM" /></div><div className="mt-h-info"><h4>Arun Mukherjee</h4><span className="mt-h-role">Founder</span><p>Bengal Entrepreneurs · Chaigram</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Atin Kumar Roy" mono="AK" /></div><div className="mt-h-info"><h4>Atin Kumar Roy</h4><span className="mt-h-role">Regional Head</span><p>Star Health & Allied Insurance</p></div></div>
            {/* duplicate for seamless loop */}
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Debjani Mookjherjee" mono="DM" /></div><div className="mt-h-info"><h4>Debjani Mookjherjee</h4><span className="mt-h-role">Founder, Nanigarh</span><p>Shark Tank India S4 · Brandigence</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Hemant Lodhia" mono="HL" /></div><div className="mt-h-info"><h4>Hemant Lodhia</h4><span className="mt-h-role">Founder</span><p>Windamere Projects</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Krittika Simlai" mono="KS" /></div><div className="mt-h-info"><h4>Krittika Simlai</h4><span className="mt-h-role">CSR Manager, HDFC Bank</span><p>West Bengal Operations</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Pallab Ghosh" mono="PG" /></div><div className="mt-h-info"><h4>Pallab Ghosh</h4><span className="mt-h-role">Co-Founder</span><p>GAPPU</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Arun Mukherjee" mono="AM" /></div><div className="mt-h-info"><h4>Arun Mukherjee</h4><span className="mt-h-role">Founder</span><p>Bengal Entrepreneurs · Chaigram</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Atin Kumar Roy" mono="AK" /></div><div className="mt-h-info"><h4>Atin Kumar Roy</h4><span className="mt-h-role">Regional Head</span><p>Star Health & Allied Insurance</p></div></div>
          </div>
        </div>

        {/* Row 2 — scrolls right (reverse) */}
        <div className="fac-mt-row mt-scroll-row mt-row-2">
          <div className="mt-scroll-track mt-track-reverse" id="mtTrack2">
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Kamalini Paul" mono="KP" /></div><div className="mt-h-info"><h4>Kamalini Paul</h4><span className="mt-h-role">Managing Director</span><p>De Sovrani · Poz Hotel · D C Paul Group</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Mohammad Faisal" mono="MF" /></div><div className="mt-h-info"><h4>Mohammad Faisal</h4><span className="mt-h-role">National Head Operations</span><p>Aptech Limited</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Anirban Sen" mono="AS" /></div><div className="mt-h-info"><h4>Anirban Sen</h4><span className="mt-h-role">MD & CEO</span><p>Powercab</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="CA Adarsh Tandon" mono="AT" /></div><div className="mt-h-info"><h4>CA Adarsh Tandon</h4><span className="mt-h-role">Head of Training</span><p>HSBC Bank Kolkata · Derivatives</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Sanghamitra Dhar" mono="SD" /></div><div className="mt-h-info"><h4>Sanghamitra Dhar</h4><span className="mt-h-role">CHRO, LinkedIn24x7</span><p>HR Instructor, ILS Networks</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Lalith Dhanush" mono="LD" /></div><div className="mt-h-info"><h4>Lalith Dhanush</h4><span className="mt-h-role">Education Expert</span><p>TEDx Speaker · Author · LIT School</p></div></div>
            {/* duplicate */}
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Kamalini Paul" mono="KP" /></div><div className="mt-h-info"><h4>Kamalini Paul</h4><span className="mt-h-role">Managing Director</span><p>De Sovrani · Poz Hotel · D C Paul Group</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Mohammad Faisal" mono="MF" /></div><div className="mt-h-info"><h4>Mohammad Faisal</h4><span className="mt-h-role">National Head Operations</span><p>Aptech Limited</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Anirban Sen" mono="AS" /></div><div className="mt-h-info"><h4>Anirban Sen</h4><span className="mt-h-role">MD & CEO</span><p>Powercab</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="CA Adarsh Tandon" mono="AT" /></div><div className="mt-h-info"><h4>CA Adarsh Tandon</h4><span className="mt-h-role">Head of Training</span><p>HSBC Bank Kolkata · Derivatives</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Sanghamitra Dhar" mono="SD" /></div><div className="mt-h-info"><h4>Sanghamitra Dhar</h4><span className="mt-h-role">CHRO, LinkedIn24x7</span><p>HR Instructor, ILS Networks</p></div></div>
            <div className="mt-h-card"><div className="mt-h-avatar"><Avatar list={PEOPLE} name="Lalith Dhanush" mono="LD" /></div><div className="mt-h-info"><h4>Lalith Dhanush</h4><span className="mt-h-role">Education Expert</span><p>TEDx Speaker · Author · LIT School</p></div></div>
          </div>
        </div>
      </section>


      {/* TESTIMONIALS — EDITORIAL STACKED */}
      <section className="testimonials-section" id="testimonials">
        <div className="tv-noise-bg"></div>
        <div className="container">
          <div className="tv-header reveal-up">
            <div className="tv-bracket tv-bracket-left">[</div>
            <div className="tv-header-center">
              <p className="section-eyebrow tv-eyebrow" data-text-reveal>Student Voices</p>
              <h2 className="tv-heading" data-text-reveal>What our students<br /><em>say about ASMi</em></h2>
            </div>
            <div className="tv-bracket tv-bracket-right">]</div>
          </div>

          <div className="tv-stack">
            {/* Quote 1 */}
            <div className="tv-quote-card reveal-left" data-delay="0">
              <div className="tv-quote-mark" aria-hidden="true">"</div>
              <div className="tv-quote-body">
                <blockquote>{TESTIMONIALS[0].quote}</blockquote>
                <div className="tv-divider-line"></div>
                <div className="tv-author">
                  <div className="tv-author-avatar"><Avatar list={TESTIMONIALS} name="Farhin Khan" mono="FK" /></div>
                  <div>
                    <strong>Farhin Khan</strong>
                    <span>MBA · 2023–25</span>
                  </div>
                  <div className="tv-stars">★★★★★</div>
                </div>
              </div>
            </div>

            {/* Quote 2 — right aligned */}
            <div className="tv-quote-card tv-quote-right reveal-right" data-delay="100">
              <div className="tv-quote-body">
                <blockquote>{TESTIMONIALS[1].quote}</blockquote>
                <div className="tv-divider-line"></div>
                <div className="tv-author">
                  <div className="tv-author-avatar"><Avatar list={TESTIMONIALS} name="Shreejita Bhattacharya" mono="SB" /></div>
                  <div>
                    <strong>Shreejita Bhattacharya</strong>
                    <span>MBA · 2023–25</span>
                  </div>
                  <div className="tv-stars">★★★★★</div>
                </div>
              </div>
              <div className="tv-quote-mark tv-qm-right" aria-hidden="true">"</div>
            </div>

            {/* Quote 3 */}
            <div className="tv-quote-card reveal-left" data-delay="200">
              <div className="tv-quote-mark" aria-hidden="true">"</div>
              <div className="tv-quote-body">
                <blockquote>{TESTIMONIALS[2].quote}</blockquote>
                <div className="tv-divider-line"></div>
                <div className="tv-author">
                  <div className="tv-author-avatar"><Avatar list={TESTIMONIALS} name="Aurguna Das" mono="AD" /></div>
                  <div>
                    <strong>Aurguna Das</strong>
                    <span>MBA · 2023–25</span>
                  </div>
                  <div className="tv-stars">★★★★★</div>
                </div>
              </div>
            </div>

            {/* Quote 4 — right aligned */}
            <div className="tv-quote-card tv-quote-right reveal-right" data-delay="300">
              <div className="tv-quote-body">
                <blockquote>{TESTIMONIALS[3].quote}</blockquote>
                <div className="tv-divider-line"></div>
                <div className="tv-author">
                  <div className="tv-author-avatar"><Avatar list={TESTIMONIALS} name="Ashcharya Kumar Gautam" mono="AG" /></div>
                  <div>
                    <strong>Ashcharya Kumar Gautam</strong>
                    <span>MBA · 2023–25</span>
                  </div>
                  <div className="tv-stars">★★★★★</div>
                </div>
              </div>
              <div className="tv-quote-mark tv-qm-right" aria-hidden="true">"</div>
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section className="admission-section">
        <div className="container">
          <div className="section-header reveal-up">
            <p className="section-eyebrow">How to Apply</p>
            <h2 className="section-heading">Your journey begins<br /><em>in 6 simple steps</em></h2>
          </div>
          <div className="steps-row" data-stagger="100">
            <div className="step-item reveal-up" data-delay="0">
              <div className="step-circle">
                <span className="step-n">01</span>
              </div>
              <div className="step-connector"></div>
              <h4>Fill Application</h4>
              <p>Complete the online application form with your personal and academic details.</p>
            </div>
            <div className="step-item reveal-up" data-delay="100">
              <div className="step-circle">
                <span className="step-n">02</span>
              </div>
              <div className="step-connector"></div>
              <h4>Upload Documents</h4>
              <p>Submit your academic certificates, ID proof, and other required documents.</p>
            </div>
            <div className="step-item reveal-up" data-delay="200">
              <div className="step-circle">
                <span className="step-n">03</span>
              </div>
              <div className="step-connector"></div>
              <h4>Authentication</h4>
              <p>Your documents are verified by our admissions team for authenticity.</p>
            </div>
            <div className="step-item reveal-up" data-delay="300">
              <div className="step-circle">
                <span className="step-n">04</span>
              </div>
              <div className="step-connector"></div>
              <h4>Counsellor Interview</h4>
              <p>A personal interaction with our admission counsellor to understand your goals.</p>
            </div>
            <div className="step-item reveal-up" data-delay="400">
              <div className="step-circle">
                <span className="step-n">05</span>
              </div>
              <div className="step-connector"></div>
              <h4>Offer Letter</h4>
              <p>Receive your provisional offer letter confirming your seat at ASMi.</p>
            </div>
            <div className="step-item reveal-up" data-delay="500">
              <div className="step-circle">
                <span className="step-n">06</span>
              </div>
              <div className="step-connector last"></div>
              <h4>Programme Begins</h4>
              <p>Welcome to ASMi! Your journey to becoming a future leader starts here.</p>
            </div>
          </div>
          <div className="admission-cta reveal-up">
            <a href="/apply" className="btn-primary-dark">
              Start Your Application <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <p className="admission-note">Applications for 2026 batch are now open. Limited seats available.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-left reveal-left">
              <p className="section-eyebrow">Got Questions?</p>
              <h2 className="section-heading">Frequently<br /><em>Asked Questions</em></h2>
              <p className="faq-contact-note">Can't find your answer?</p>
              <a href="mailto:info@asmibschool.com" className="btn-outline-dark">Contact Us <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
            </div>
            <div className="faq-right reveal-right">
              <div className="faq-list">
                <div className="faq-item">
                  <button className="faq-q">
                    <span>What is ASMi Business School?</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M10 5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </button>
                  <div className="faq-a">
                    <p>ASMi Business School is a prestigious institution affiliated with Techno India University, West Bengal. "ASMI" is Sanskrit for "I am" — symbolizing self-belief and individual potential. We offer AICTE-approved MBA, BBA, and Executive MBA programs from our campus at Godrej Genesis, Sector V, Kolkata.</p>
                  </div>
                </div>
                <div className="faq-item">
                  <button className="faq-q">
                    <span>What programs does ASMi offer?</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M10 5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </button>
                  <div className="faq-a">
                    <p>We offer MBA (2 years, 8 specializations), a one-year MBA for four-year graduates (NEP 4+1), BBA in Business Analytics (4 years), Executive MBA for working professionals, and 3-month certification courses in Marketing 4.0, HR Excellence, and Entrepreneurship 4.0 — all in partnership with IBM.</p>
                  </div>
                </div>
                <div className="faq-item">
                  <button className="faq-q">
                    <span>Is ASMi Business School accredited?</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M10 5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </button>
                  <div className="faq-a">
                    <p>Yes. Our programs are AICTE-approved and affiliated with Techno India University, a recognized and accredited institution. We are also partnered with IBM and Google Cloud for curriculum development.</p>
                  </div>
                </div>
                <div className="faq-item">
                  <button className="faq-q">
                    <span>What is the teaching methodology?</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M10 5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </button>
                  <div className="faq-a">
                    <p>We blend theoretical knowledge with practical application through lectures, case studies, group discussions, seminars, industry workshops, real-world projects, and an International Study Tour to Malaysia. Our IBM-powered curriculum ensures you graduate ready for the industry.</p>
                  </div>
                </div>
                <div className="faq-item">
                  <button className="faq-q">
                    <span>What are the placement outcomes?</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M10 5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </button>
                  <div className="faq-a">
                    <p>Our 2023–25 batch achieved a highest package of ₹20.38 LPA, average of ₹14.20 LPA, and median of ₹13.50 LPA. Students have been placed at EY, HDFC Bank, HSBC, E-Intellisense, Lifestyle International, and many more.</p>
                  </div>
                </div>
                <div className="faq-item">
                  <button className="faq-q">
                    <span>Can international students apply?</span>
                    <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 10H15M10 5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                  </button>
                  <div className="faq-a">
                    <p>Yes, ASMi welcomes international applicants. Contact our admissions office at info@asmibschool.com or call +91 8100203639 for specific requirements and guidance tailored to international students.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA DARK BANNER */}
      <section className="cta-section">
        <div className="cta-bg-particles" id="ctaParticles"></div>
        <div className="container">
          <div className="cta-inner reveal-scale">
            <p className="cta-eyebrow">Applications Open — Batch 2026</p>
            <h2 className="cta-heading" data-text-reveal>Ready to shape<br />your future?</h2>
            <p className="cta-sub">Join Kolkata's premier business school. Limited seats. Apply before applications close.</p>
            <div className="cta-actions">
              <a href="/apply" className="btn-cta-primary">
                Start Your Application <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8H15M8 1L15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <a href="tel:08062642222" className="btn-cta-secondary">Call Us: 08062642222</a>
            </div>
            <p className="cta-email">Or write to us at <a href="mailto:info@asmibschool.com">info@asmibschool.com</a></p>
          </div>
        </div>
      </section>


    </>
  );
}
