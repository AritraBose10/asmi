import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { MetadataRoute } from 'next';
import { PROGRAMS, SPECIALIZATIONS } from '@/data/programs';
import { PEOPLE } from '@/data/people';
import { CLUBS, EVENTS } from '@/data/campus';
import { POSTS } from '@/data/posts';
import { COURSES } from '@/data/courses';
import { GALLERY_ITEMS } from '@/data/gallery';
import { assetSrc } from '@/data/media';
import { PUBLISHED as ABSAT_PUBLISHED } from '@/data/absat';

const BASE = 'https://www.asmibschool.com';

type Freq = 'daily' | 'weekly' | 'monthly' | 'yearly';

/**
 * Absolute URLs for the images a page shows, for the sitemap's image extension.
 * Only files that actually exist under public/ are listed, so a photo slot that
 * is still empty (the page falls back to a monogram) never points crawlers at a 404.
 */
function images(...srcs: (string | undefined)[]): string[] {
  const out = new Set<string>();
  for (const s of srcs) {
    if (!s) continue;
    const src = assetSrc(s);
    if (/^https?:/.test(src)) continue; // only our own files
    if (!existsSync(join(process.cwd(), 'public', decodeURI(src)))) continue;
    out.add(`${BASE}${encodeURI(decodeURI(src))}`);
  }
  return [...out];
}

/** A post's '12 Mar 2026' style date, or undefined if it doesn't parse. */
function postDate(date: string): Date | undefined {
  const d = new Date(`${date} UTC`);
  return isNaN(d.getTime()) ? undefined : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified is set only where the content carries a real date (blog posts).
  // Stamping every page with the build time teaches search engines to ignore
  // lastmod for the whole site, so undated pages leave it out.
  const entry = (
    path: string,
    priority: number,
    changeFrequency: Freq,
    extra: { lastModified?: Date; images?: string[] } = {},
  ): MetadataRoute.Sitemap[number] => ({
    url: `${BASE}${path}`,
    ...(extra.lastModified && { lastModified: extra.lastModified }),
    changeFrequency,
    priority,
    ...(extra.images?.length && { images: extra.images }),
  });

  const pages: MetadataRoute.Sitemap = [
    entry('/', 1.0, 'weekly'),
    // listed only once cleared for indexing (data/absat.ts)
    ...(ABSAT_PUBLISHED
      ? [
          entry('/absat', 0.9, 'weekly'),
          entry('/absat/about-us', 0.5, 'yearly'),
          entry('/absat/contact-us', 0.5, 'yearly'),
          entry('/absat/privacy-policy', 0.3, 'yearly'),
          entry('/absat/terms-and-conditions', 0.3, 'yearly'),
          entry('/absat/refund-and-cancellation-policy', 0.3, 'yearly'),
        ]
      : []),
    entry('/programs', 0.9, 'monthly', { images: images(...PROGRAMS.map((p) => p.image)) }),
    entry('/specializations', 0.8, 'monthly'),
    entry('/placements', 0.8, 'monthly'),
    entry('/faculty', 0.7, 'monthly', { images: images(...PEOPLE.map((p) => p.photo)) }),
    entry('/campus-life', 0.6, 'monthly'),
    entry('/clubs', 0.6, 'monthly', { images: images(...CLUBS.map((c) => c.photo)) }),
    entry('/events', 0.6, 'monthly', { images: images(...EVENTS.map((e) => e.photo)) }),
    entry('/gallery', 0.7, 'weekly', { images: images(...GALLERY_ITEMS.map((g) => g.image)) }),
    entry('/study-tour', 0.6, 'monthly'),
    entry('/apply', 0.9, 'monthly'),
    entry('/blog', 0.7, 'weekly', {
      lastModified: POSTS.map((p) => postDate(p.date)).filter((d): d is Date => !!d).sort((a, b) => +b - +a)[0],
    }),
    entry('/forum', 0.5, 'weekly'),
    entry('/citations', 0.5, 'monthly'),
    entry('/faq', 0.6, 'monthly'),
    entry('/privacy', 0.3, 'yearly'),
    ...PROGRAMS.map((p) => entry(`/programs/${p.slug}`, 0.9, 'monthly', { images: images(p.image) })),
    ...COURSES.map((c) => entry(`/courses/${c.slug}`, 0.7, 'monthly')),
    ...SPECIALIZATIONS.map((s) => entry(`/specializations/${s.slug}`, 0.7, 'monthly')),
    ...PEOPLE.map((p) => entry(`/faculty/${p.slug}`, 0.5, 'yearly', { images: images(p.photo) })),
    ...CLUBS.map((c) => entry(`/clubs/${c.slug}`, 0.5, 'yearly', { images: images(c.photo) })),
    ...EVENTS.map((e) => entry(`/events/${e.slug}`, 0.5, 'yearly', { images: images(e.photo, ...(e.gallery ?? [])) })),
    ...POSTS.map((p) =>
      entry(`/blog/${p.slug}`, 0.6, 'yearly', { lastModified: postDate(p.date), images: images(p.image) }),
    ),
  ];

  return pages;
}
