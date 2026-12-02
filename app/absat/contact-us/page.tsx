import type { Metadata } from 'next';
import AbsatInfoPage from '@/components/AbsatInfoPage';
import { SITE } from '@/data/site';
import { ABSAT } from '@/data/absat';

export const metadata: Metadata = {
  title: { absolute: 'Contact ABSAT Helpdesk | ASMi Business School' },
  description:
    'Contact the ABSAT 2027 helpdesk at ASMi Business School, Kolkata, by phone or email for registration, test and payment queries.',
  alternates: { canonical: 'https://www.asmibschool.com/absat/contact-us' },
};

export default function Page() {
  const email = ABSAT.helpdeskEmail ?? SITE.email;
  return (
    <AbsatInfoPage
      eyebrow="Contact"
      title="Contact <em>us</em>"
      sub="Questions about registration, the test or your payment? Reach the ABSAT helpdesk."
      crumb="Contact Us"
      current="/absat/contact-us"
    >
          <h2>ABSAT helpdesk</h2>
          <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>
          <p><strong>Phone:</strong> <a href={`tel:${ABSAT.helpdeskPhone.replace(/\s/g, '')}`}>{ABSAT.helpdeskPhone}</a></p>
          <p><strong>Hours:</strong> {ABSAT.helpdeskHours}</p>

          <h2>Address</h2>
          <p>{SITE.name}</p>
          <p>{SITE.campus}</p>

          <h2>Admissions office</h2>
          <p>{SITE.admissionsOffice}</p>

          <h2>When you write to us</h2>
          <p>
            Please include your full name, the email and mobile number you registered with, and your ABSAT ID if you have one.
            It helps us find your record and reply faster.
          </p>
    </AbsatInfoPage>
  );
}
