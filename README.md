# ASMi Business School

Next.js 15 (App Router, TypeScript) rebuild of the ASMi Business School site.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — every page prerenders to static HTML
npm start
```

## How it is organised

```
app/                  routes (App Router)
  layout.tsx          chrome: loader, cursor, hamburger nav, footer, motion
  page.tsx            landing page
  programs/[slug]     MBA · BBA · Executive MBA
  specializations/    six MBA tracks + detail pages
  faculty/[slug]      leadership, faculty and industry mentor profiles
  clubs/[slug]        eight student clubs
  events/[slug]       ten event formats
  blog/[slug]         articles
  styles/             base.css (original design system) + pages.css + menu.css
components/
  Nav.tsx             hamburger + full-screen overlay menu
  SiteMotion.tsx      reveal / text-split / counters / parallax / tilt / FAQ
  Loader.tsx          branded preloader (once per session)
  Chrome.tsx          PageHero, SecHead, CtaBand, FaqBlock, Footer, Ladder…
data/                 ALL CONTENT LIVES HERE
  site.ts             contact, placements, press, accreditation, sources
  programs.ts         programmes + specializations
  people.ts           leadership, faculty, mentors
  campus.ts           clubs + events
  posts.ts            blog articles
legacy/               the previous static site, kept for reference
```

**To change content, edit `data/*.ts`** — pages, listings, detail routes, nav and
footer all read from it. Adding an entry creates its page automatically.

## Content status

Facts (names, titles, placement figures, partners, programme structure) come from
`asmi_website_data.md`. Marked PLACEHOLDER in each data file: club details, event
descriptions, extended biographies, blog articles and forum threads. Blog bylines
name real people — get sign-off before publishing.

The discussion forum and blog subscribe box are UI only; both tell the user they
need a backend rather than failing silently.

## Media in the CMS (/admin)

Every image, logo, icon, video and download on the site has a field in the CMS.
An empty field keeps the built-in file (or the monogram), so uploads can land in
any order. The form is generated — after adding or renaming records run
`npm run cms:config`.

| CMS collection | Covers | Saved to |
|---|---|---|
| People | leadership, faculty and mentor headshots | `data/media/people.json` |
| Clubs · Events · Specializations · Programs | card / cover photos, event galleries | `data/media/<name>.json` |
| Students | placed-student and testimonial photos | `data/media/students.json` |
| Pages, heroes & campus | page hero backgrounds, section images, facilities, campus + building galleries | `data/media/pages.json` |
| Gallery | every Gallery page card, including speaker cards | `data/media/gallery.json` |
| Speakers | headshots in the Events speaker directory | `data/media/speakers.json` |
| Blog | article cover photos | `data/media/blog.json` |
| Site & brand | white + dark logo, favicon, social share image, home hero video + poster | `data/media/site.json` |
| Partner & recruiter logos | replaces names in the partner ticker, logo pills, recruiter lists, accreditation cards | `data/media/logos.json` |
| Icons | the 12 line icons on feature cards, campus facilities and ABSAT | `data/media/icons.json` |
| ABSAT downloads | the PDF downloads on /absat | `data/media/downloads.json` |
