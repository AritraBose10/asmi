import CompanyMark from '@/components/CompanyMark';
import type { Internship } from '@/data/internships';

/** "ZH" from "Zoya Haque"; "S" from "Sudiksha". */
const initials = (name: string) =>
  name.replace(/\./g, ' ').split(/\s+/).filter(Boolean).filter((w, i, a) => i === 0 || i === a.length - 1).map((w) => w[0]).join('').toUpperCase();

/**
 * Intern headshot with their organisation's mark as a corner badge. Without a
 * headshot, the student's own initials take the photo's place — never the
 * company's, which read as the student's initial.
 */
export default function StudentAvatar({ intern, size = 'md', eager = false }: { intern: Internship; size?: 'sm' | 'md'; eager?: boolean }) {
  if (!intern.photo) {
    return (
      <span className={`st-ava st-ava-${size}`}>
        <span className="st-ava-mono" aria-hidden="true">{initials(intern.name)}</span>
        <CompanyMark name={intern.company} size="sm" />
      </span>
    );
  }
  return (
    <span className={`st-ava st-ava-${size}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={intern.photo} alt={intern.name} loading={eager ? 'eager' : 'lazy'} decoding="async" width={96} height={96} />
      <CompanyMark name={intern.company} size="sm" />
    </span>
  );
}
