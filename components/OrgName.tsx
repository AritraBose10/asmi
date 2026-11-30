import { orgLogo } from '@/data/logos';

/**
 * An organisation's name, or its logo once one is uploaded in the CMS
 * (/admin → Logos). The name stays as the alt text, so the strip still reads
 * correctly to screen readers and search engines.
 */
export default function OrgName({ name }: { name: string }) {
  const src = orgLogo(name);
  return src ? <img src={src} alt={name} className="org-logo" loading="lazy" /> : <>{name}</>;
}
