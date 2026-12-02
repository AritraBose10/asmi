import type { Metadata } from 'next';
import AbsatInfoPage from '@/components/AbsatInfoPage';
import { SITE } from '@/data/site';
import { ABSAT, FEES } from '@/data/absat';

export const metadata: Metadata = {
  title: { absolute: 'ABSAT Refund and Cancellation Policy | ASMi Business School' },
  description:
    'ABSAT 2027 fee, refund and cancellation policy: the test fee is non-refundable and non-transferable once paid.',
  alternates: { canonical: 'https://www.asmibschool.com/absat/refund-and-cancellation-policy' },
};

export default function Page() {
  const email = ABSAT.helpdeskEmail ?? SITE.email;
  return (
    <AbsatInfoPage
      eyebrow="Refunds"
      title="Refund and <em>cancellation</em>"
      sub="What happens to your ABSAT fee if you change your mind."
      crumb="Refund and Cancellation"
      current="/absat/refund-and-cancellation-policy"
    >
          <h2>The ABSAT fee</h2>
          <p>
            The ABSAT {ABSAT.year} fee is ₹{FEES[0].fee?.toLocaleString('en-IN')}, covering one or two attempts.
          </p>

          <h2>Non-refundable and non-transferable</h2>
          <p>
            Once paid, the fee is non-refundable and non-transferable. It cannot be moved to another candidate or another year.
          </p>

          <h2>Cancellations and changes</h2>
          <p>
            Choices made at the time of fee payment, including test date, city and mode, are final. A candidate who cancels or does
            not appear for the test is not entitled to a refund.
          </p>

          <h2>Payment problems</h2>
          <p>
            If money has been debited but your registration is not confirmed, or you were charged more than once for the same
            registration, write to the helpdesk at <a href={`mailto:${email}`}>{email}</a> or call{' '}
            <a href={`tel:${ABSAT.helpdeskPhone.replace(/\s/g, '')}`}>{ABSAT.helpdeskPhone}</a> ({ABSAT.helpdeskHours}) with your
            name, registered email, transaction reference and date of payment, and we will look into it.
          </p>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Last updated: December 2026.</p>
    </AbsatInfoPage>
  );
}
