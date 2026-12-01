/**
 * Site-wide brand media: logos, favicon, social share image, home hero video.
 * Each can be replaced from the CMS (/admin → Site & brand), which writes
 * data/media/site.json. Anything left empty keeps the default below.
 */
// Imported directly (not via ./media) so client components such as the nav
// and loader do not pull every media file into the browser bundle.
import site from './media/site.json';

const cms = (k: string) => {
  const v = (site as Record<string, unknown>)[k];
  return typeof v === 'string' && v.startsWith('/') ? v : undefined;
};

export const BRAND_SLOTS = {
  logoLight: { default: '/assets/logo-white.png', label: 'Logo, white (header over photos, footer, loader)', hint: 'Transparent PNG or SVG, light artwork for dark backgrounds. About 1014×170.' },
  logoDark: { default: '/assets/logo-black.png', label: 'Logo, dark (header once scrolled)', hint: 'Transparent PNG or SVG, dark artwork for light backgrounds. About 1014×170.' },
  favicon: { default: '/logos/companies/logo.png', label: 'Favicon (browser tab icon)', hint: 'Square PNG or SVG, at least 512×512.' },
  shareImage: { default: '/assets/campus-life.png', label: 'Social share image (link previews)', hint: '1200×630 JPG or PNG. Shown when a page is shared on WhatsApp, LinkedIn etc.' },
  heroVideo: { default: '/videos/campus-tour.mp4', label: 'Home hero video', hint: 'MP4 (H.264), muted loop, under 8 MB. Plays behind the homepage headline.' },
  heroPoster: { default: '/videos/campus-tour-poster.jpg', label: 'Home hero video poster', hint: 'First frame of the video as a JPG, 1920px wide. Shown while the video loads.' },
} as const;

export type BrandKey = keyof typeof BRAND_SLOTS;

export const BRAND = Object.fromEntries(
  (Object.keys(BRAND_SLOTS) as BrandKey[]).map((k) => [k, cms(k) ?? BRAND_SLOTS[k].default]),
) as Record<BrandKey, string>;
