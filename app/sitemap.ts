import type { MetadataRoute } from 'next';
import { PROGRAMS, SPECIALIZATIONS } from '@/data/programs';
import { PEOPLE } from '@/data/people';
import { CLUBS, EVENTS } from '@/data/campus';
import { POSTS } from '@/data/posts';
import { COURSES } from '@/data/courses';
import { PUBLISHED as ABSAT_PUBLISHED } from '@/data/absat';

const BASE = 'https://www.asmibschool.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly', lastModified: Date = now) => ({
    url: `${BASE}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  const pages: MetadataRoute.Sitemap = [
    entry('/', 1.0, 'weekly'),
    entry('/programs', 0.9, 'monthly'),
    entry('/specializations', 0.8, 'monthly'),
    entry('/placements', 0.8, 'monthly'),
    entry('/faculty', 0.7, 'monthly'),
    entry('/campus-life', 0.6, 'monthly'),
    entry('/clubs', 0.6, 'monthly'),
    entry('/events', 0.6, 'monthly'),
    entry('/gallery', 0.7, 'weekly'),
    entry('/study-tour', 0.6, 'monthly'),
    entry('/apply', 0.9, 'monthly'),
    entry('/blog', 0.7, 'weekly'),
    entry('/forum', 0.5, 'weekly'),
    entry('/citations', 0.5, 'monthly'),
    entry('/faq', 0.6, 'monthly'),
    entry('/privacy', 0.3, 'yearly'),
    ...PROGRAMS.map((p) => entry(`/programs/${p.slug}`, 0.9, 'monthly')),
    ...COURSES.map((c) => entry(`/courses/${c.slug}`, 0.7, 'monthly')),
    ...SPECIALIZATIONS.map((s) => entry(`/specializations/${s.slug}`, 0.7, 'monthly')),
    ...PEOPLE.map((p) => entry(`/faculty/${p.slug}`, 0.5, 'yearly')),
    ...CLUBS.map((c) => entry(`/clubs/${c.slug}`, 0.5, 'yearly')),
    ...EVENTS.map((e) => entry(`/events/${e.slug}`, 0.5, 'yearly')),
    ...POSTS.map((p) => {
      const d = new Date(`${p.date} UTC`); // posts carry a '12 Mar 2026' style date
      return entry(`/blog/${p.slug}`, 0.6, 'yearly', isNaN(d.getTime()) ? now : d);
    }),
  ];

  // Listed only once the page is cleared for indexing (data/absat.ts).
  if (ABSAT_PUBLISHED) pages.splice(1, 0, entry('/absat', 0.9, 'weekly'));

  return pages;
}
