import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import SiteMotion from '@/components/SiteMotion';
import Loader from '@/components/Loader';
import { Footer } from '@/components/Chrome';
import { BRAND } from '@/data/brand';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.asmibschool.com'),
  // Relative canonical: every page resolves to its own www URL unless it sets one explicitly.
  alternates: { canonical: './' },
  title: {
    default: 'ASMi Business School | Best Business School in Kolkata',
    template: '%s | ASMi Business School',
  },
  description:
    'ASMi Business School — Best Business School in Kolkata, Eastern India. AICTE-approved MBA, BBA and Executive MBA programmes powered by IBM.',
  verification: { google: 'qwgFgSd07ya56wJ2X4kPwoZ0o3qJ2uWMp0j_qCjEkic' },
  icons: {
    // /favicon.ico is what browsers and Google request by default; the PNG is the CMS-editable slot.
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: BRAND.favicon, type: 'image/png', sizes: '512x512' },
    ],
    apple: '/logos/apple-touch-icon.png',
  },
  openGraph: { images: [{ url: BRAND.shareImage, width: 1200, height: 630 }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {/* Google tag (GTM container GTM-WP8ZS2RJ). Keep this first in <head>, and only one per page. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WP8ZS2RJ"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400;1,9..40,700&family=Fraunces:ital,opsz,wght@1,9..144,300;1,9..144,400;1,9..144,500&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Loader />
        <div className="scroll-progress" id="scrollProgress" />
        <div className="cursor-dot" id="cursorDot" />
        <div className="cursor-ring" id="cursorRing" />
        <Nav />
        <main>{children}</main>
        <Footer />
        <SiteMotion />
      </body>
    </html>
  );
}
