import type { Metadata } from 'next';
import { DM_Serif_Display, Manrope } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TopBar } from '@/components/layout/TopBar';
import { site } from '@/lib/site';
import './globals.css';

const dmSerif = DM_Serif_Display({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.role} in ${site.locationShort} WA`,
  description: `${site.person} is a Perth mortgage broker helping first home buyers, upgraders, investors and refinancers compare home loans. Free, no-obligation chat.`,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laurainfinance.com.au'),
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: site.name,
  telephone: '+61423569432',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laurainfinance.com.au',
  areaServed: 'Western Australia',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Woodlands',
    addressRegion: 'WA',
    postalCode: '6018',
    addressCountry: 'AU',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${dmSerif.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
