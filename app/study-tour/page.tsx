import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, SecHead, CtaBand, FaqBlock, Arrow } from '@/components/Chrome';
import { FeatureGrid } from '@/components/Icon';
import { PhotoBand } from '@/components/Photo';
import { SECTION, TOUR_2024 } from '@/data/photos';

/* ── Editorial photo layout ───────────────────────────────────────────── */
type TourPhoto = { caption?: string; src?: string; alt?: string };
function TourPhotoBlock({ photos }: { photos: TourPhoto[] }) {
  const card = (p: TourPhoto, cls: string, delay = 0) => (
    <figure
      key={p.caption}
      className={`tour-photo-card reveal-up ${cls}`}
      data-delay={delay}
    >
      {p.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.src} alt={p.alt ?? p.caption ?? ''} loading="lazy" className="tour-photo-img" />
      ) : (
        <div className="tour-photo-fill">
          <span className="tour-photo-label">Photo to come</span>
        </div>
      )}
      <figcaption className="tour-photo-caption">{p.caption}</figcaption>
    </figure>
  );

  return (
    <div className="tour-photo-layout">
      <div className="tour-row-main">
        {card(photos[0], 'tour-hero')}
        {card(photos[1], 'tour-portrait', 60)}
      </div>
      <div className="tour-row-strip">
        {card(photos[2], 'tour-strip')}
        {card(photos[3], 'tour-strip', 60)}
        {card(photos[4], 'tour-strip', 120)}
      </div>
      <div className="tour-row-accent">
        {card(photos[5], 'tour-accent-wide')}
      </div>
    </div>
  );
}


const TOUR_2025_PHOTOS = [
  {
    src: '/photos/tour/study-2025-01.jpg',
    alt: 'ASMI students together during the 2025 Malaysia study tour',
    caption: '2025 Malaysia study-tour cohort',
  },
  {
    src: '/photos/tour/malaysia-2025-ligno-briefing.jpg',
    alt: 'ASMI students attending an industry briefing at LiGNO Biotech in Malaysia',
    caption: 'Industry briefing during the Malaysia immersion',
  },
  {
    src: '/photos/tour/malaysia-2025-bufori.jpg',
    alt: 'ASMI students visiting the Bufori Motor Car Company manufacturing facility',
    caption: 'Bufori Motor Car Company — manufacturing floor',
  },
  {
    src: '/photos/tour/malaysia-2025-ligno-biotech.jpg',
    alt: 'ASMI students with the LiGNO Biotech team during their Malaysia study tour',
    caption: 'LiGNO Biotech — biotech innovation visit',
  },
  {
    src: '/photos/tour/petronas-towers.jpg',
    alt: 'ASMI students at the Petronas Twin Towers in Kuala Lumpur',
    caption: 'Petronas Twin Towers, Kuala Lumpur',
  },
  {
    src: '/photos/tour/malaysia-2025-putrajaya.jpg',
    alt: 'ASMI students at Putrajaya during their Malaysia study tour',
    caption: 'Putrajaya — government precinct visit',
  },
];

export const metadata: Metadata = {
  title: { absolute: 'International Study Tours for MBA Students | ASMi Business School' },
  description: "Take your business education beyond the classroom with ASMi's international study tours. Discover Malaysian industries, global business practices and international academic partnerships.",
};

export default function StudyTour() {
  return (
    <>
      <PageHero
        theme="ph-gold"
        eyebrow="Global Exposure"
        title="International Study Tours: <em>Where Classrooms Go Global</em>"
        sub="At ASMi Business School, learning goes beyond campus. Every cohort travels abroad for an immersion built around how business is actually done in another market — the part of the programme students talk about years later."
        crumbs={[{ href: '/', label: 'Home' }, { label: 'International Study Tour' }]}
        meta={[
          { value: 'Malaysia', label: 'Destination' },
          { value: '2024 & 2025', label: 'Cohorts' },
          { value: 'Annual', label: 'Frequency' },
          { value: '2-Year & 1-Year MBA', label: 'Programmes' },
        ]}
        photoKey="study-tour"
      />

      <section className="sec">
        <div className="container">
          <SecHead
            eyebrow="2024 Cohort"
            heading="Malaysia — INTI International University"
            lead="In 2024, MBA students explored Malaysia, engaging with experts at INTI International University and touring Royal Selangor Pewter and Beryl’s Chocolate — insightful, inspiring and fun."
          />
          <FeatureGrid
            cols={4}
            items={[
              { icon: 'book', title: 'Sessions at INTI International University', desc: 'Engagement with industry experts and global academics on the INTI campus — the academic spine of the 2024 tour.' },
              { icon: 'brief', title: 'Royal Selangor Pewter Factory', desc: 'A working manufacturing floor: craft production, quality systems and how a heritage brand scales globally.' },
              { icon: 'spark', title: 'Beryl’s Chocolate Factory', desc: 'Food manufacturing end to end — supply chain, process control and brand storytelling in one visit.' },
              { icon: 'globe', title: 'Cultural Heritage Fieldwork', desc: 'Structured visits to heritage sites, reading a market through its culture rather than its spreadsheets.' },
            ]}
          />
          <TourPhotoBlock photos={TOUR_2024} />
        </div>
      </section>

      <PhotoBand slot={SECTION.tourPartner} eyebrow="Academic Partner" heading="INTI International University" />

      <section className="sec sec-muted">
        <div className="container">
          <SecHead
            eyebrow="2025 Cohort"
            heading="Malaysia — Universiti Malaya & APU"
            lead="In 2025, the MBA 2nd-year cohort experienced Malaysia through global sessions at Universiti Malaya and APU, luxury insights at Bufori Motor Car Company, biotech innovation at LiGNO Biotech, and landmark visits to the Petronas Twin Towers and Putrajaya."
          />
          <FeatureGrid
            cols={4}
            items={[
              { icon: 'book', title: 'Universiti Malaya & APU', desc: "Global academic sessions at two of Malaysia's leading institutions — Universiti Malaya and Asia Pacific University." },
              { icon: 'brief', title: 'Bufori Motor Car Company', desc: 'Luxury automotive manufacturing: bespoke engineering, brand exclusivity strategy, and artisan production models.' },
              { icon: 'spark', title: 'LiGNO Biotech', desc: 'Biotech innovation on the ground — sustainable materials science, green chemistry, and startup-scale manufacturing.' },
              { icon: 'globe', title: 'Petronas Twin Towers & Putrajaya', desc: "Landmark visits connecting business education to Malaysia's iconic economic and government infrastructure." },
            ]}
          />
          <TourPhotoBlock photos={TOUR_2025_PHOTOS} />
        </div>
      </section>

      <section className="sec sec-dark">
        <div className="container">
          <SecHead eyebrow="Why It Matters" heading="You cannot read a market<br /><em>from a case study</em>" />
          <div className="duo-grid">
            <article className="duo-card dark reveal-up">
              <h3>Business practice differs across borders</h3>
              <p>Negotiation norms, supply chain structures, consumer expectations and regulatory posture all shift the moment you cross a border. Seeing that first-hand is the fastest way to stop assuming your home market is the default.</p>
            </article>
            <article className="duo-card dark reveal-up" data-delay={100}>
              <h3>A cohort travels differently than a class sits</h3>
              <p>Ten days in an unfamiliar country does something to a group that two years of shared classrooms does not. Most alumni describe the tour as the point the batch became a network.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec sec-muted">
        <div className="container">
          <SecHead eyebrow="Partners" heading="Our University Partners" lead="ASMi has partnered with leading Malaysian institutions — INTI International University (2024) and Universiti Malaya & APU (2025) — hosting cohorts for global industry engagement and campus sessions." />
          <div className="callout reveal-up">
            <strong>Who travels.</strong> The study tour runs for both MBA cohorts — the two-year MBA and the one-year MBA. It is not part of the Executive MBA.
            <Link href="/programs/mba" className="link-cta">See the MBA <Arrow /></Link>
          </div>
        </div>
      </section>

      <FaqBlock
        eyebrow="Study Tour"
        heading="Questions about<br /><em>the tour</em>"
        items={[
          { q: 'Is the study tour compulsory?', a: 'It is a scheduled part of both MBA programmes — the third semester of the two-year MBA and the second semester of the one-year MBA. Speak to the programme office about individual circumstances.' },
          { q: 'What does the tour cost cover?', a: 'Coverage varies by cohort and year. Contact the admissions office at info@asmibschool.com for the current cost structure and what the programme fee includes.' },
          { q: 'Do I need a passport before I enrol?', a: 'Not before enrolling, but you should begin the passport process early in your first year so visa processing is comfortable.' },
          { q: 'Is the study tour part of the Executive MBA?', a: 'No. The study tour is for the two-year MBA and the one-year MBA cohorts only.' },
        ]}
      />

      <CtaBand heading="Your MBA includes a passport stamp" sub="Applications for the 2026 batch are open across MBA, BBA and Executive MBA." />
    </>
  );
}
