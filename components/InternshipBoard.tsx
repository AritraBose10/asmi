'use client';

import { useMemo, useState } from 'react';
import { INTERNSHIPS, INTERN_COMPANIES, INTERN_DOMAINS } from '@/data/internships';
import CompanyMark from '@/components/CompanyMark';
import StudentAvatar from '@/components/StudentAvatar';

const PAGE = 12;
const LOGO_PREVIEW = 15;

/** Display-only: drops the word "Intern" and spells out abbreviations. */
const ABBR: Record<string, string> = { HR: 'Human Resources', MIS: 'Management Information Systems' };
const spell = (t: string) => t.replace(/\b(HR|MIS)\b/g, (m) => ABBR[m]);
const roleLabel = (role: string) =>
  spell(role).replace(/\s*\bIntern\b\s*/g, ' ').replace(/\s+/g, ' ').trim() || spell(role);

/**
 * Placements page: the full SIP 2026 list, kept tidy by default —
 * an organisation wall (top 16, expandable) and a filterable student list (12 rows, expandable).
 */
export default function InternshipBoard() {
  const [program, setProgram] = useState<'All' | 'MBA' | 'BBA'>('All');
  const [domain, setDomain] = useState('All');
  const [query, setQuery] = useState('');
  const [allRows, setAllRows] = useState(false);
  const [allLogos, setAllLogos] = useState(false);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTERNSHIPS.filter(
      (i) =>
        (program === 'All' || i.program === program) &&
        (domain === 'All' || i.domain === domain) &&
        (!q || `${i.name} ${roleLabel(i.role)} ${i.company}`.toLowerCase().includes(q)),
    );
  }, [program, domain, query]);
  const shown = allRows ? rows : rows.slice(0, PAGE);
  const companies = allLogos ? INTERN_COMPANIES : INTERN_COMPANIES.slice(0, LOGO_PREVIEW);

  return (
    <div className="ib">
      <div className="ib-wall">
        {companies.map((c) => (
          <button
            type="button"
            key={c.name}
            className={`ib-co${query === c.name ? ' is-active' : ''}`}
            onClick={() => { setQuery(query === c.name ? '' : c.name); setAllRows(true); }}
            title={`Show interns at ${c.name}`}
          >
            <CompanyMark name={c.name} />
            <span className="ib-co-name">{c.name}</span>
            {c.count > 1 && <span className="ib-co-count">{c.count}</span>}
          </button>
        ))}
      </div>
      {INTERN_COMPANIES.length > LOGO_PREVIEW && (
        <button type="button" className="ib-more ib-more-quiet" onClick={() => setAllLogos(!allLogos)}>
          {allLogos ? 'Show fewer organisations' : `+ ${INTERN_COMPANIES.length - LOGO_PREVIEW} more organisations`}
        </button>
      )}

      <div className="ib-controls">
        <div className="filter-bar" role="group" aria-label="Filter by programme">
          {(['All', 'MBA', 'BBA'] as const).map((p) => (
            <button key={p} type="button" className={`filter-chip${program === p ? ' is-active' : ''}`} aria-pressed={program === p} onClick={() => setProgram(p)}>
              {p === 'All' ? 'All programmes' : p}
            </button>
          ))}
          <span className="ib-sep" aria-hidden="true" />
          {['All', ...INTERN_DOMAINS].map((d) => (
            <button key={d} type="button" className={`filter-chip${domain === d ? ' is-active' : ''}`} aria-pressed={domain === d} onClick={() => setDomain(d)}>
              {d === 'All' ? 'All domains' : spell(d)}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="ib-search"
          placeholder="Search student, role or organisation"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search internships"
        />
      </div>

      <p className="ib-count" aria-live="polite">
        {rows.length} of {INTERNSHIPS.length} internships
      </p>
      <ul className="ib-list">
        {shown.map((i) => (
          <li className="ib-row" key={`${i.name}-${i.company}`}>
            <StudentAvatar intern={i} />
            <div className="ib-row-text">
              <strong>{i.name}</strong>
              <span>{roleLabel(i.role)}</span>
              <em>{i.company}</em>
            </div>
            <span className="ib-tag">{i.program}</span>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="empty-note">No internships match that filter.</p>}
      {rows.length > PAGE && (
        <button type="button" className="ib-more" onClick={() => setAllRows(!allRows)}>
          {allRows ? 'Show fewer' : `Show all ${rows.length} internships`}
        </button>
      )}
    </div>
  );
}
