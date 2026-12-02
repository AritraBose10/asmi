import type { Metadata } from 'next';
import Link from 'next/link';
import AbsatInfoPage from '@/components/AbsatInfoPage';
import { SITE } from '@/data/site';
import { ABSAT } from '@/data/absat';

export const metadata: Metadata = {
  title: { absolute: 'ABSAT Terms and Conditions | ASMi Business School' },
  description:
    'Terms and conditions for registering for and taking ABSAT 2027, the MBA admission test of ASMi Business School, Kolkata.',
  alternates: { canonical: 'https://www.asmibschool.com/absat/terms-and-conditions' },
};

export default function Page() {
  const email = ABSAT.helpdeskEmail ?? SITE.email;
  return (
    <AbsatInfoPage
      eyebrow="Terms"
      title="Terms and <em>conditions</em>"
      sub="The rules that apply when you register for and take ABSAT."
      crumb="Terms and Conditions"
      current="/absat/terms-and-conditions"
    >
          <h2>Acceptance</h2>
          <p>
            By registering for ABSAT {ABSAT.year} you confirm that you have read and accept these terms, and that the information
            you submit is true and complete.
          </p>

          <h2>Eligibility</h2>
          <p>
            You must meet the eligibility criteria published on the <Link href="/absat#eligibility">ABSAT page</Link>. A candidate
            found to be ineligible, or to have supplied false information, may have their registration or result cancelled at any
            stage, without refund.
          </p>

          <h2>Registration and choices</h2>
          <p>
            Choices made at the time of fee payment, including the number of attempts, test date, city and mode, are final.
          </p>

          <h2>Conduct during the test</h2>
          <ul>
            <li>Carry an original photo ID. Entry or the test may be refused without it.</li>
            <li>Remote-proctored candidates need a laptop or desktop with a webcam and microphone, a supported browser, a stable internet connection and a quiet room. Mobile phones and tablets are not permitted.</li>
            <li>Use of unfair means, impersonation or sharing of test content leads to disqualification.</li>
          </ul>

          <h2>Scoring</h2>
          <p>
            Each incorrect answer carries a deduction of 0.25 marks. Unattempted questions carry no penalty. Where you take two
            attempts, your best score counts.
          </p>

          <h2>Fees</h2>
          <p>
            The fee is described in the <Link href="/absat/refund-and-cancellation-policy">refund and cancellation policy</Link>.
          </p>

          <h2>Changes</h2>
          <p>
            ASMi Business School may update the schedule, pattern or these terms, and will publish any change on the ABSAT page.
            An ABSAT score does not by itself guarantee admission.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms can go to <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Last updated: December 2026.</p>
    </AbsatInfoPage>
  );
}
