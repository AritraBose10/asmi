import type { Metadata } from 'next';
import Link from 'next/link';
import AbsatInfoPage from '@/components/AbsatInfoPage';
import { SITE } from '@/data/site';
import { ABSAT } from '@/data/absat';

export const metadata: Metadata = {
  title: { absolute: 'About ABSAT 2027 | ASMi Business School' },
  description:
    'ABSAT 2027 is the MBA admission test of ASMi Business School, Kolkata. Learn what the test is, who runs it and who it is for.',
  alternates: { canonical: 'https://www.asmibschool.com/absat/about-us' },
};

export default function Page() {
  return (
    <AbsatInfoPage
      eyebrow="About ABSAT"
      title="About <em>ABSAT</em>"
      sub="The ASMi Business School Admission Test: one test, two attempts, best score counts."
      crumb="About Us"
      current="/absat/about-us"
    >
          <h2>What is ABSAT?</h2>
          <p>
            ABSAT is the MBA entrance test of {SITE.name}, Kolkata. ABSAT {ABSAT.year} is the test for the {ABSAT.batch} MBA batch.
            It gives candidates a single, transparent route into the programme: sit the test, and your best score counts towards
            your admission.
          </p>

          <h2>Who runs it?</h2>
          <p>
            ABSAT is conducted by {SITE.name}, part of {SITE.parent}. The school is based at Godrej Genesis, Sector V, Bidhannagar, Kolkata,
            and offers AICTE-approved MBA, one-year MBA, BBA and Executive MBA programmes.
          </p>

          <h2>Who is it for?</h2>
          <p>
            Anyone holding a bachelor’s degree of at least three years in any discipline from a UGC-recognised university, with 50%
            aggregate marks (45% for SC/ST/PwD candidates). Final-year students awaiting results may also apply. The full
            eligibility rules are on the <Link href="/absat#eligibility">ABSAT page</Link>.
          </p>

          <h2>How it works</h2>
          <p>
            You register online, choose one or two attempts, and take the test either remote-proctored from home or at a test
            centre in your chosen city. Dates, pattern, syllabus and fees are published on the <Link href="/absat">ABSAT {ABSAT.year} page</Link>.
          </p>
    </AbsatInfoPage>
  );
}
