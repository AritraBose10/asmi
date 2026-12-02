import Link from 'next/link';
import { PageHero } from '@/components/Chrome';

/** The ABSAT information pages (about, contact, policies) cross-link to each other from here. */
export const ABSAT_INFO_LINKS = [
  { href: '/absat/about-us', label: 'About ABSAT' },
  { href: '/absat/contact-us', label: 'Contact Us' },
  { href: '/absat/privacy-policy', label: 'Privacy Policy' },
  { href: '/absat/terms-and-conditions', label: 'Terms and Conditions' },
  { href: '/absat/refund-and-cancellation-policy', label: 'Refund and Cancellation' },
];

export default function AbsatInfoPage({
  eyebrow,
  title,
  sub,
  crumb,
  current,
  children,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  crumb: string;
  current: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        sub={sub}
        crumbs={[{ href: '/', label: 'Home' }, { href: '/absat', label: 'ABSAT 2027' }, { label: crumb }]}
      />
      <section className="sec">
        <div className="container" style={{ maxWidth: 760 }}>
          {children}
          <nav aria-label="ABSAT information" style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid rgba(0,0,0,0.12)', display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
            {ABSAT_INFO_LINKS.filter((l) => l.href !== current).map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <Link href="/absat">Back to ABSAT 2027</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
