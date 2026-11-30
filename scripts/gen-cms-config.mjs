/**
 * Generates public/admin/config.yml (the Decap CMS form) from the data files, so
 * every person, club, event, etc. gets an upload field with its real name.
 * Run after adding or renaming records:  npm run cms:config
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const nodeRequire = createRequire(import.meta.url);
const cache = new Map();

function resolve(spec, from) {
  const base = spec.startsWith('@/') ? path.join(ROOT, spec.slice(2)) : path.resolve(path.dirname(from), spec);
  for (const c of [base, base + '.ts', base + '.json', path.join(base, 'index.ts')]) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  throw new Error(`Cannot resolve ${spec} from ${from}`);
}
function load(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const mod = { exports: {} };
  cache.set(file, mod);
  if (file.endsWith('.json')) { mod.exports = JSON.parse(fs.readFileSync(file, 'utf8')); return mod.exports; }
  const out = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  const req = (s) => (s.startsWith('.') || s.startsWith('@/') ? load(resolve(s, file)) : nodeRequire(s));
  vm.runInThisContext(`(function(exports, require, module){${out}\n})`)(mod.exports, req, mod);
  return mod.exports;
}
const data = (f) => load(path.join(ROOT, 'data', f));

// Only offer slots the site actually renders: a field with no effect just confuses editors.
const siteSource = (function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const f = path.join(dir, d.name);
    return d.isDirectory() ? walk(f) : /\.tsx?$/.test(d.name) ? [fs.readFileSync(f, 'utf8')] : [];
  });
})(path.join(ROOT, 'app')).concat((function walk(dir) {
  return fs.readdirSync(dir).filter((n) => /\.tsx$/.test(n)).map((n) => fs.readFileSync(path.join(dir, n), 'utf8'));
})(path.join(ROOT, 'components'))).join('\n');
const used = (rec, re) => Object.fromEntries(Object.entries(rec).filter(([k]) => re(k).test(siteSource)));

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const q = (s) => JSON.stringify(String(s)); // JSON strings are valid YAML scalars

const image = (name, label, hint, indent, multiple = false, extra = '') =>
  `${indent}- { label: ${q(label)}, name: ${q(name)}, widget: image, required: false, ` +
  `${multiple ? 'allow_multiple: true, ' : ''}${extra}hint: ${q(hint)} }\n`;
const file = (name, label, hint, indent, extra = '') =>
  `${indent}- { label: ${q(label)}, name: ${q(name)}, widget: file, required: false, ${extra}hint: ${q(hint)} }\n`;
const now = (src) => (src ? ` Built-in until replaced: ${src}` : '');

function fileEntry({ name, label, file, folder, fields }) {
  return (
    `      - label: ${q(label)}\n        name: ${q(name)}\n        file: ${q(file)}\n` +
    `        media_folder: ${q('/public/photos/' + folder)}\n        public_folder: ${q('/photos/' + folder)}\n` +
    `        fields:\n${fields}`
  );
}
const collection = (name, label, entries) =>
  `  - name: ${q(name)}\n    label: ${q(label)}\n    files:\n${entries}`;

const { PEOPLE } = data('people.ts');
const { CLUBS, EVENTS } = data('campus.ts');
const { SPECIALIZATIONS, PROGRAMS } = data('programs.ts');
const { PLACED, TESTIMONIALS } = data('site.ts');
const { INTERNSHIPS } = data('internships.ts');
const { GALLERY_ITEMS } = data('gallery.ts');
const { HERO, SECTION, FACILITIES, CAMPUS_PHOTOS, BUILDING_PHOTOS, TOUR_SLIDES, TOUR_2024 } = data('photos.ts');
const { POSTS } = data('posts.ts');
const { SESSIONS, SCHEDULED, speakerSlug } = data('speakers.ts');
const { ORGS } = data('logos.ts');
const { BRAND_SLOTS } = data('brand.ts');
const { DOWNLOADS } = data('absat.ts');
// Icon.tsx is JSX, so read its icon names rather than executing it.
const ICONS = [...fs.readFileSync(path.join(ROOT, 'components/Icon.tsx'), 'utf8')
  .split('export const PATHS')[1].split('};')[0].matchAll(/^\s+([a-z]+):\s*</gm)].map((m) => m[1]);

const F = '        ';
const flat = (rows) => rows.map(([n, l, h]) => image(n, l, h, F)).join('');

const people = flat(PEOPLE.map((p) => [p.slug, `${p.name}, ${p.role}`, 'Portrait, 4:5, eyes in the upper third. 1200px on the long edge.']));
const clubs = flat(CLUBS.map((c) => [c.slug, c.name, '16:10 landscape. 1600px on the long edge.']));
const specs = flat(SPECIALIZATIONS.map((s) => [s.slug, s.name, '16:7 banner. 1900px on the long edge.']));
const progs = flat(PROGRAMS.map((p) => [p.slug, p.name, 'Landscape, about 16:9. 1600px on the long edge. Shown on the home and programs pages.']));
const students =
  flat(PLACED.map((p) => [`placed-${slugify(p.name)}`, `Placed: ${p.name}, ${p.company}`, 'Square or 4:5. 800px on the long edge.'])) +
  flat(TESTIMONIALS.map((t) => [`testimonial-${slugify(t.name)}`, `Testimonial: ${t.name}, ${t.batch}`, 'Square or 4:5. 800px on the long edge.'])) +
  flat(INTERNSHIPS.map((i) => [`intern-${slugify(i.name)}`, `Intern: ${i.name}, ${i.company}`, 'Square headshot, face centred. 480px or larger.']));

const gallery = flat(GALLERY_ITEMS.map((g) => [g.id, `${g.category}: ${g.title}`, '16:10 landscape (square crop for speakers). 1600px on the long edge. Shown on the Gallery page card.' + now(g.image)]));

const brand = Object.entries(BRAND_SLOTS).map(([k, s]) =>
  k === 'heroVideo'
    ? file(k, s.label, s.hint + now(s.default), F, 'media_folder: "/public/videos", public_folder: "/videos", ')
    : image(k, s.label, s.hint + now(s.default), F)).join('');
const blog = flat(POSTS.map((p) => [p.slug, p.title, 'Cover photo, 16:9 landscape. 1600px on the long edge. Shown on the blog list and the article.' + now(p.image.startsWith('/') ? p.image : '/assets/' + p.image)]));
const seen = new Set();
const speakers = flat([...SESSIONS, ...SCHEDULED].filter((s) => !seen.has(speakerSlug(s.name)) && seen.add(speakerSlug(s.name)))
  .map((s) => [speakerSlug(s.name), `${s.name}, ${s.designation}${s.org ? ', ' + s.org : ''}`, 'Headshot, square, face centred. 600px. Shown in the Events speaker directory.' + now(s.photo)]));
const logos = flat(Object.entries(ORGS).map(([k, n]) => [k, n, 'Logo on a transparent background (SVG or PNG), wide format, at least 400px wide. Replaces the name in partner strips, recruiter lists and accreditation cards.']));
const icons = flat(ICONS.map((n) => [n, `Icon: ${n}`, 'Square SVG or PNG on a transparent background, single colour. Replaces the built-in line icon everywhere it is used (feature cards, campus facilities, ABSAT).']));
const downloads = DOWNLOADS.filter((d) => d.kind === 'PDF').map((d) => file(slugify(d.title), d.title, 'PDF. Upload to make the ABSAT Downloads link go live; empty shows "Available soon".', F)).join('');

const events = EVENTS.map(
  (e) =>
    `${F}- label: ${q(e.title)}\n${F}  name: ${q(e.slug)}\n${F}  widget: object\n${F}  collapsed: true\n${F}  fields:\n` +
    image('photo', 'Cover photo', '16:10 landscape. 1600px on the long edge.', F + '    ') +
    image('gallery', 'Gallery photos (added after any built-in ones)', 'Select several at once. 16:10 preferred.', F + '    ', true),
).join('');

const group = (name, label, rows) =>
  `${F}- label: ${q(label)}\n${F}  name: ${q(name)}\n${F}  widget: object\n${F}  collapsed: true\n${F}  fields:\n` +
  rows.map(([n, l, h]) => image(n, l, h, F + '    ')).join('');
const slotRows = (rec, size) => Object.entries(rec).map(([k, s]) => [k, `${k}: ${s.alt}`, s.brief ? `${s.brief} ${size}` : size]);
const pages =
  group('hero', 'Page heroes', slotRows(HERO, '16:7, dark or dimmable. 2400px.')) +
  group('section', 'Section images', slotRows(used(SECTION, (k) => new RegExp(`SECTION\\.${k}\\b`)), 'Landscape. 1900px.')) +
  group('facility', 'Campus facilities', slotRows(FACILITIES, '16:10. 1600px.')) +
  group('campus', 'Campus gallery', CAMPUS_PHOTOS.map((s, i) => [`gallery-${i + 1}`, s.caption ?? s.alt, '16:10. 1600px.'])) +
  group('building', 'The building', BUILDING_PHOTOS.map((s, i) => [`building-${i + 1}`, s.caption ?? s.alt, '16:10. 1600px.'])) +
  group('tourSlides', 'Home: study tour slideshow', TOUR_SLIDES.map((s, i) => [`slide-${i + 1}`, `Slide ${i + 1}: ${s.alt}`, 'Landscape 4:3 or wider, 1600px. Slides behind the study tour copy on the homepage.' + now(s.src)])) +
  group('tour2024', 'Study tour page: 2024 photos', TOUR_2024.map((s, i) => [`photo-${i + 1}`, s.caption ?? s.alt, (i === 1 ? 'Portrait. ' : i === 0 || i === 5 ? 'Wide landscape. ' : 'Any orientation, cropped to fit. ') + '1600px.' + now(s.src)]));

const yml = `# GENERATED by scripts/gen-cms-config.mjs — edit that script, not this file.
backend:
  name: github
  repo: AritraBose10/asmi
  branch: main
  # base_url is set at runtime in public/admin/index.html (location.origin).
  auth_endpoint: api/decap/auth

# Lets you run the CMS against local files at http://localhost:3000/admin
# (start the proxy with: npx decap-server).
local_backend: true

# Every save is a commit to main, which rebuilds the site.
publish_mode: simple
media_folder: public/photos
public_folder: /photos

collections:
${collection('people', 'People', fileEntry({ name: 'people', label: 'People photos', file: 'data/media/people.json', folder: 'people', fields: people }))}${collection('clubs', 'Clubs', fileEntry({ name: 'clubs', label: 'Club photos', file: 'data/media/clubs.json', folder: 'clubs', fields: clubs }))}${collection('events', 'Events', fileEntry({ name: 'events', label: 'Event photos', file: 'data/media/events.json', folder: 'events', fields: events }))}${collection('specializations', 'Specializations', fileEntry({ name: 'specializations', label: 'Specialization photos', file: 'data/media/specializations.json', folder: 'specializations', fields: specs }))}${collection('programs', 'Programs', fileEntry({ name: 'programs', label: 'Program card photos', file: 'data/media/programs.json', folder: 'programs', fields: progs }))}${collection('students', 'Students', fileEntry({ name: 'students', label: 'Student photos', file: 'data/media/students.json', folder: 'students', fields: students }))}${collection('pages', 'Pages, heroes & campus', fileEntry({ name: 'pages', label: 'Page photos', file: 'data/media/pages.json', folder: 'pages', fields: pages }))}${collection('gallery', 'Gallery', fileEntry({ name: 'gallery', label: 'Gallery card photos', file: 'data/media/gallery.json', folder: 'gallery', fields: gallery }))}${collection('speakers', 'Speakers', fileEntry({ name: 'speakers', label: 'Speaker headshots', file: 'data/media/speakers.json', folder: 'speakers', fields: speakers }))}${collection('blog', 'Blog', fileEntry({ name: 'blog', label: 'Blog cover photos', file: 'data/media/blog.json', folder: 'blog', fields: blog }))}${collection('site', 'Site & brand', fileEntry({ name: 'site', label: 'Logos, favicon, share image, hero video', file: 'data/media/site.json', folder: 'brand', fields: brand }))}${collection('logos', 'Partner & recruiter logos', fileEntry({ name: 'logos', label: 'Organisation logos', file: 'data/media/logos.json', folder: 'logos', fields: logos }))}${collection('icons', 'Icons', fileEntry({ name: 'icons', label: 'Feature icons', file: 'data/media/icons.json', folder: 'icons', fields: icons }))}${collection('downloads', 'ABSAT downloads', fileEntry({ name: 'downloads', label: 'ABSAT PDF downloads', file: 'data/media/downloads.json', folder: 'downloads', fields: downloads }).replace('/public/photos/downloads', '/public/downloads').replace('"/photos/downloads"', '"/downloads"'))}`;

fs.writeFileSync(path.join(ROOT, 'public/admin/config.yml'), yml);
console.log(`config.yml: ${GALLERY_ITEMS.length} gallery cards, ${seen.size} speakers, ${POSTS.length} blog posts, ${Object.keys(BRAND_SLOTS).length} brand slots, ${Object.keys(ORGS).length} logos, ${ICONS.length} icons, ${DOWNLOADS.filter((d) => d.kind === 'PDF').length} downloads`);
console.log(`config.yml: ${PEOPLE.length} people, ${CLUBS.length} clubs, ${EVENTS.length} events, ${SPECIALIZATIONS.length} specializations, ${PLACED.length + TESTIMONIALS.length} students, ${Object.keys(HERO).length + Object.keys(SECTION).length + Object.keys(FACILITIES).length + CAMPUS_PHOTOS.length + BUILDING_PHOTOS.length} page slots`);
