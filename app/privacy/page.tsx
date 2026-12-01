import type { Metadata } from 'next';
import { PageHero } from '@/components/Chrome';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Applicant Privacy Notice',
  description:
    'How ASMi Business School collects, uses and protects the personal information you give us when you apply or register for ABSAT.',
  alternates: { canonical: 'https://www.asmibschool.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Applicant <em>privacy notice</em>"
        sub="What we collect when you apply or register for ABSAT, why, and how to reach us about it."
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Privacy' }]}
      />
      <section className="sec">
        <div className="container" style={{ maxWidth: 760 }}>
          <h2>What we collect</h2>
          <p>
            <strong>Application form:</strong> name, date of birth, gender, nationality, address, email, phone numbers,
            education and work history, the programme and intake you apply for, optional essays, and your declaration.
          </p>
          <p><strong>ABSAT registration:</strong> name, email, mobile number, programme and preferred test mode.</p>

          <h2>Why we collect it</h2>
          <p>
            To process your application or ABSAT registration, contact you about admissions and test dates, and assess
            eligibility. We use your email and mobile number only for admissions and ABSAT communication.
          </p>

          <h2>Who sees it</h2>
          <p>
            Submissions are recorded in an access-restricted spreadsheet used by the ASMi Business School admissions
            team. We do not sell your information. We share it with other parties only where needed to run admissions or
            the test, or where the law requires.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to correct or delete your information, or to stop contacting you, by writing to{' '}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or calling <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>.
          </p>

          <h2>Contact</h2>
          <p>{SITE.name}, {SITE.admissionsOffice}</p>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Last updated: December 2026.</p>
        </div>
      </section>
    </>
  );
}
