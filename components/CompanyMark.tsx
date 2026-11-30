import { COMPANY_LOGOS, WIDE_LOGOS, monogram } from '@/data/internships';

/** Logo for an organisation, or a gold monogram tile when no official logo was sourced. */
export default function CompanyMark({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const logo = COMPANY_LOGOS[name];
  return (
    <span className={`co-mark co-mark-${size}${logo ? (WIDE_LOGOS.has(logo) ? ' is-wide' : '') : ' is-mono'}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logo ? <img src={logo} alt="" loading="lazy" /> : monogram(name)}
    </span>
  );
}
