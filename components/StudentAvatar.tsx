import CompanyMark from '@/components/CompanyMark';
import type { Internship } from '@/data/internships';

/** Intern headshot with their organisation's mark as a corner badge; falls back to the mark alone. */
export default function StudentAvatar({ intern, size = 'md' }: { intern: Internship; size?: 'sm' | 'md' }) {
  if (!intern.photo) return <CompanyMark name={intern.company} size={size} />;
  return (
    <span className={`st-ava st-ava-${size}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={intern.photo} alt={intern.name} loading="lazy" width={96} height={96} />
      <CompanyMark name={intern.company} size="sm" />
    </span>
  );
}
