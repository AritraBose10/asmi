import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Arrow } from '@/components/Chrome';
import { SITE } from '@/data/site';
import { BRAND } from '@/data/brand';

export const metadata: Metadata = {
  title: 'Thank You | ASMi Business School',
  description:
    'Thank you for submitting your application to ASMi Business School. Our admissions office will get in touch shortly.',
  robots: { index: false, follow: false },
};

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Application Received',
    desc: 'Our admissions desk has logged your details into the system.',
  },
  {
    step: '02',
    title: 'Profile Evaluation',
    desc: 'Our academic panel will review your background and chosen programme.',
  },
  {
    step: '03',
    title: 'Admissions Call & Interview',
    desc: 'A counsellor will contact you on your registered email and mobile to schedule the personal interaction.',
  },
];

export default function ThankYouPage() {
  return (
    <>
      <div className="ty-hero-wrap">
        <PageHero
          theme="ph-dark"
          eyebrow="Application Status"
          title="Thank you. <em>We’ve received your details.</em>"
          sub="Your submission has reached the admissions office at ASMi Business School. A member of our team will contact you shortly."
          crumbs={[{ href: '/', label: 'Home' }, { label: 'Thank You' }]}
        />
      </div>

      <section className="sec sec-dark ty-section">
        <div className="container">
          <div className="ty-grid">
            {/* Left Column: Confirmation & Steps */}
            <div className="ty-main-card reveal-up">
              <div className="ty-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="var(--gold)" strokeWidth="2" />
                  <path d="M8 12.5L10.5 15L16 9.5" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Submission Confirmed</span>
              </div>

              <h2 className="ty-heading">
                What happens <em>next?</em>
              </h2>
              <p className="ty-lead">
                Every candidate profile is assessed individually. Here is what you can expect over the next 24 to 48 hours:
              </p>

              <div className="ty-steps">
                {NEXT_STEPS.map((s) => (
                  <div key={s.step} className="ty-step-item">
                    <span className="ty-step-num">{s.step}</span>
                    <div className="ty-step-content">
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ty-cta-row">
                <Link href="/" className="btn-cta-primary">
                  Return to Home <Arrow />
                </Link>
                <Link href="/programs/mba" className="btn-ghost-light">
                  Explore MBA Curriculum
                </Link>
              </div>
            </div>

            {/* Right Column: Support & Helpdesk */}
            <aside className="ty-aside reveal-up" data-delay="100">
              <div className="ty-help-card">
                <span className="section-eyebrow">Direct Desk</span>
                <h3>Admissions Helpdesk</h3>
                <p>
                  Need urgent assistance with your application or have questions about eligibility, scholarships, or the campus tour?
                </p>

                <div className="ty-contact-list">
                  <div className="ty-contact-item">
                    <span className="ty-contact-label">Call Us</span>
                    <a href={`tel:${SITE.phone}`} className="ty-contact-val">
                      {SITE.phone}
                    </a>
                  </div>
                  <div className="ty-contact-item">
                    <span className="ty-contact-label">Email Us</span>
                    <a href={`mailto:${SITE.email}`} className="ty-contact-val">
                      {SITE.email}
                    </a>
                  </div>
                  <div className="ty-contact-item">
                    <span className="ty-contact-label">Campus Address</span>
                    <address className="ty-contact-val">
                      Godrej Genesis, 15th Floor, Block EP &amp; GP, Sector V, Salt Lake, Kolkata 700091
                    </address>
                  </div>
                </div>

                <div className="ty-badge-group">
                  <span className="pill">AICTE Approved</span>
                  <span className="pill">Techno India University</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
