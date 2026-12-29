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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.laurainfinance.com.au';

export const metadata: Metadata = {
  title: `${site.name} | ${site.role} in ${site.locationShort} WA`,
  description: `${site.person} is a Perth mortgage broker helping first home buyers, upgraders, investors and refinancers compare home loans from 40+ lenders. Free, no-obligation chat.`,
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} | ${site.role} in ${site.locationShort} WA`,
    description: `${site.person} is a Perth mortgage broker helping first home buyers, upgraders, investors and refinancers compare home loans. Free, no-obligation chat.`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.role} in ${site.locationShort} WA`,
    description: `Perth mortgage broker. Compare home loans from 40+ lenders. Free chat.`,
  },
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    'mortgage broker Perth',
    'mortgage broker Woodlands',
    'mortgage broker WA',
    'home loan broker Perth',
    'first home buyer Perth',
    'refinance Perth',
    'investment loan Perth',
    'Laura Cayford',
    'Laura in Finance',
    'best mortgage broker Perth',
    'mortgage broker near me',
    'home loan comparison Perth',
  ],
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    '@id': `${siteUrl}/#business`,
    name: site.name,
    description: `${site.person} is a mortgage broker in ${site.locationShort}, WA helping first home buyers, upgraders, investors and refinancers compare home loans from 40+ lenders.`,
    telephone: '+61423569432',
    email: site.email,
    url: siteUrl,
    image: `${siteUrl}/images/laura-hero.jpg`,
    priceRange: 'Free',
    areaServed: [
      { '@type': 'State', name: 'Western Australia' },
      { '@type': 'City', name: 'Perth' },
      { '@type': 'City', name: 'Joondalup' },
      { '@type': 'City', name: 'Fremantle' },
      { '@type': 'City', name: 'Rockingham' },
      { '@type': 'City', name: 'Mandurah' },
      { '@type': 'City', name: 'Albany' },
      { '@type': 'City', name: 'Bunbury' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Woodlands',
      addressRegion: 'WA',
      postalCode: '6018',
      addressCountry: 'AU',
    },
    founder: {
      '@type': 'Person',
      name: site.person,
      jobTitle: site.role,
    },
    serviceType: [
      'Home Loans',
      'Investment Loans',
      'Construction Loans',
      'Refinancing',
      'Commercial Finance',
      'Vehicle Finance',
      'SMSF Lending',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: site.name,
    url: siteUrl,
    publisher: { '@id': `${siteUrl}/#business` },
  },
];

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
