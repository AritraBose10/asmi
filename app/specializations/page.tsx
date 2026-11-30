import type { Metadata } from 'next';
import Link from 'next/link';
import { SPECIALIZATIONS } from '@/data/programs';
import { PageHero, SecHead, CtaBand, Arrow, Pills } from '@/components/Chrome';
import Photo from '@/components/Photo';

export const metadata: Metadata = {
  title: 'MBA Specializations',
  description: 'Eight MBA specializations at ASMi Business School: Human Resource Management, Marketing Management, FinTech, Entrepreneurship & Innovation, Healthcare Management, Family Business, Retail & Luxury Brand Management, and Digital Marketing & E-Commerce.',
};

export default function SpecializationsIndex() {
  return (
    <>
      <PageHero
        theme="ph-deep"
        eyebrow="MBA Tracks"
        title="Eight <em>specializations</em>"
        sub="All eight tracks run in both the two-year MBA and the one-year MBA. Two-year students choose at the end of the first year; one-year students at the end of the first semester — once you have worked across marketing, finance, operations and people."
        crumbs={[{ href: '/', label: 'Home' }, { href: '/programs', label: 'Programmes' }, { label: 'Specializations' }]}
        photoKey="specializations"
        meta={[
          { value: '8', label: 'Tracks' },
          { value: 'Year 2', label: 'When You Choose' },
          { value: '5', label: 'Electives Each' },
          { value: 'ESG', label: 'Threaded Throughout' },
        ]}
      />

      <section className="sec">
        <div className="container">
          <SecHead
            eyebrow="The Tracks"
            heading="Depth, after breadth"
            lead="Each track carries five electives, a dedicated faculty group and a set of career outcomes the placement cell prepares for specifically."
          />
          <div className="spec-grid">
            {SPECIALIZATIONS.map((s, i) => (
              <Link key={s.slug} href={`/specializations/${s.slug}`} className="spec-card reveal-up" data-delay={i * 60}>
                <Photo src={s.photo} alt={`${s.name} specialization at ASMi`} ratio="card" className="spec-photo" />
                <span className="spec-num">{s.num}</span>
                <h3>{s.name}</h3>
                <span className="spec-kicker">{s.kicker}</span>
                <p>{s.summary}</p>
                <Pills items={s.tags} tight />
                <span className="link-cta" style={{ marginTop: 16 }}>View track <Arrow size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand heading="Specialise where you are strongest" sub="Applications for the 2026 MBA batch are open across all eight tracks." />
    </>
  );
}
