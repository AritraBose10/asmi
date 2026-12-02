import type { Metadata } from 'next';
import Link from 'next/link';
import AbsatInfoPage from '@/components/AbsatInfoPage';
import { SITE } from '@/data/site';
import { ABSAT } from '@/data/absat';

export const metadata: Metadata = {
  title: { absolute: 'ABSAT Privacy Policy | ASMi Business School' },
  description:
    'How ASMi Business School collects, uses and protects the personal information you give us when you register for ABSAT 2027.',
  alternates: { canonical: 'https://www.asmibschool.com/absat/privacy-policy' },
};

export default function Page() {
  const email = ABSAT.helpdeskEmail ?? SITE.email;
  return (
    <AbsatInfoPage
      eyebrow="Privacy"
      title="Privacy <em>policy</em>"
      sub="What we collect when you register for ABSAT, why, and how to reach us about it."
      crumb="Privacy Policy"
      current="/absat/privacy-policy"
    >
          <h2>What we collect</h2>
          <p>
            <strong>Registration:</strong> name, email, mobile number, programme and preferred test mode.
          </p>
          <p>
            <strong>Application:</strong> personal and contact details, date of birth, gender, nationality, address, education and
            work history, photograph, signature, photo ID, and a category certificate where applicable.
          </p>
          <p>
            <strong>Remote-proctored tests:</strong> webcam video, audio and screen activity during the test, used to supervise it.
          </p>

          <h2>Why we collect it</h2>
          <p>
            To process your registration and application, verify eligibility, run and supervise the test, and contact you about
            ABSAT dates, results and admissions. We use your email and mobile number only for admissions and ABSAT communication.
          </p>

          <h2>Who sees it</h2>
          <p>
            Your information is available to the {SITE.name} admissions team and to service providers needed to run the test or
            process payments. We do not sell your information. We share it with other parties only where needed to run admissions or
            the test, or where the law requires.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to correct or delete your information, or to stop contacting you, by writing to{' '}
            <a href={`mailto:${email}`}>{email}</a> or calling <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>.
          </p>

          <p>
            This policy sits alongside the school’s <Link href="/privacy">applicant privacy notice</Link>.
          </p>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Last updated: December 2026.</p>
    </AbsatInfoPage>
  );
}
