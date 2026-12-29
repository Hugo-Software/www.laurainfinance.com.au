import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { locations } from '@/content/locations';
import { site } from '@/lib/site';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);
  if (!location) return {};

  return {
    title: `Mortgage Broker ${location.name} | ${site.name}`,
    description: `${site.person} is a mortgage broker servicing ${location.name} and ${location.region}. Compare home loans from 40+ lenders. Free, no-obligation chat.`,
    openGraph: {
      title: `Mortgage Broker ${location.name} | ${site.name}`,
      description: `${site.person} is a mortgage broker servicing ${location.name}. Compare home loans from 40+ lenders.`,
      url: `https://www.laurainfinance.com.au/mortgage-broker/${location.slug}`,
    },
  };
}

const services = [
  'First home buyer loans',
  'Upgrader and next home loans',
  'Investment property loans',
  'Refinancing and rate reviews',
  'Construction loans',
  'Commercial and business finance',
  'Vehicle and equipment finance',
  'SMSF lending',
];

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);
  if (!location) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `${site.name} — ${location.name}`,
    description: location.description,
    telephone: '+61423569432',
    email: site.email,
    url: `https://www.laurainfinance.com.au/mortgage-broker/${location.slug}`,
    areaServed: {
      '@type': 'City',
      name: location.name,
      containedInPlace: {
        '@type': 'State',
        name: 'Western Australia',
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Woodlands',
      addressRegion: 'WA',
      postalCode: '6018',
      addressCountry: 'AU',
    },
    provider: {
      '@type': 'Person',
      name: site.person,
      jobTitle: site.role,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How much does a mortgage broker in ${location.name} cost?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Nothing. Laura is paid by the lender when your loan settles, so her service is free to you. There are no upfront fees or hidden charges.",
        },
      },
      {
        '@type': 'Question',
        name: `Can Laura help first home buyers in ${location.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes. Laura helps first home buyers across ${location.name} and ${location.region} understand their borrowing power, navigate government grants and stamp duty concessions, and find the right loan from over 40 lenders.`,
        },
      },
      {
        '@type': 'Question',
        name: `Does Laura offer online appointments for ${location.name} clients?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Absolutely. Laura meets clients in person across Perth, online via video call, or over coffee — whatever suits you. ${location.region !== 'Perth Metro' ? `For clients in ${location.name} and the ${location.region}, online appointments make the process simple and convenient.` : ''}`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-ink text-on-dark">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-20 pb-16">
          <div className="min-w-0 flex-[999_1_520px]">
            <Eyebrow className="text-brass-light">
              {site.role} &middot; {location.name}, WA
            </Eyebrow>
            <h1 className="m-0 font-serif font-normal text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.015em]">
              Mortgage broker
              <br />
              in {location.name}
            </h1>
            <p className="mt-6 max-w-[540px] text-lg text-on-dark-muted">
              {location.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button variant="primary-dark" href="/#contact">
                Book a free chat
              </Button>
              <Button variant="secondary-dark" href="/calculators">
                Try the calculators
              </Button>
            </div>
          </div>
          <div className="relative min-w-0 flex-[1_1_300px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[220px_220px_20px_20px] border border-[#3B504C] bg-[#2A3D3A]">
              <Image
                src="/images/laura-hero.jpg"
                alt={`Laura Cayford, mortgage broker servicing ${location.name}`}
                fill
                className="object-cover object-[50%_22%]"
                sizes="(max-width: 900px) 100vw, 360px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <Eyebrow>What I can help with in {location.name}</Eyebrow>
        <SectionHeading>Home loan services</SectionHeading>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {services.map((s) => (
            <div key={s} className="flex items-start gap-3 rounded-2xl border border-line bg-card p-5">
              <CheckCircle size={20} strokeWidth={1.5} className="mt-0.5 flex-none text-brass-text" />
              <span className="font-medium">{s}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-sand">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <Eyebrow>FAQs</Eyebrow>
          <SectionHeading>
            Common questions about mortgage broking in {location.name}
          </SectionHeading>
          <div className="mt-10 space-y-6 max-w-[800px]">
            <div className="rounded-2xl border border-line bg-card p-8">
              <h3 className="text-lg font-bold">How much does a mortgage broker in {location.name} cost?</h3>
              <p className="mt-3 text-muted">
                Nothing. I&apos;m paid by the lender when your loan settles, so my service is completely free to you. There are no upfront fees or hidden charges.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-8">
              <h3 className="text-lg font-bold">Can you help first home buyers in {location.name}?</h3>
              <p className="mt-3 text-muted">
                Absolutely. I help first home buyers across {location.name} and {location.region} understand their borrowing power, navigate government grants and stamp duty concessions, and find the right loan from over 40 lenders.{' '}
                <a href="/news/first-home-buyer-schemes-wa" className="text-ink underline hover:text-brass-text">
                  Read more about WA first home buyer schemes.
                </a>
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-8">
              <h3 className="text-lg font-bold">Do you offer online appointments?</h3>
              <p className="mt-3 text-muted">
                Yes. I meet clients in person across Perth, online via video call, or over coffee — whatever works best.
                {location.region !== 'Perth Metro' && ` For clients in ${location.name} and the ${location.region}, online appointments make the whole process simple and convenient.`}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-8">
              <h3 className="text-lg font-bold">How many lenders do you compare?</h3>
              <p className="mt-3 text-muted">
                I compare home loans from over 40 lenders — including major banks, non-banks and specialists. That means more options and a better chance of finding a rate and product that suits your situation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby suburbs */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <Eyebrow>Areas I service</Eyebrow>
        <SectionHeading>
          Suburbs near {location.name}
        </SectionHeading>
        <p className="mt-4 max-w-[600px] text-muted">
          I help home buyers, investors and refinancers across {location.name} and surrounding areas including:
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {location.nearby.map((suburb) => (
            <span key={suburb} className="rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium">
              {suburb}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-on-dark">
        <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-normal leading-[1.08]">
            Ready to chat about your home loan?
          </h2>
          <p className="mx-auto mt-4 max-w-[500px] text-lg text-on-dark-muted">
            A quick call costs nothing and could save you thousands.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="primary-dark" href="/#contact">
              Book a free chat
            </Button>
            <Button variant="secondary-dark" href={site.phoneHref}>
              Call {site.phoneDisplay}
            </Button>
          </div>
          <div className="mx-auto mt-12 flex max-w-[500px] flex-wrap justify-center gap-6 text-sm text-on-dark-muted">
            <div className="flex items-center gap-2">
              <Phone size={16} strokeWidth={1.5} className="text-brass-light" />
              <a href={site.phoneHref} className="text-on-dark-muted no-underline hover:text-brass-light">{site.phoneDisplay}</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} strokeWidth={1.5} className="text-brass-light" />
              <a href={`mailto:${site.email}`} className="text-on-dark-muted no-underline hover:text-brass-light">{site.email}</a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} strokeWidth={1.5} className="text-brass-light" />
              <span>Based in Woodlands, Perth</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
