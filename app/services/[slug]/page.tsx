import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services } from '@/content/services';
import { site } from '@/lib/site';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CheckCircle } from 'lucide-react';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | ${site.name} — ${site.role} Perth`,
    description: `${service.shortDesc} ${site.person}, mortgage broker in ${site.locationShort}.`,
    openGraph: {
      title: `${service.title} | ${site.name}`,
      description: service.shortDesc,
      url: `https://www.laurainfinance.com.au/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDesc,
    provider: {
      '@type': 'FinancialService',
      name: site.name,
      telephone: '+61423569432',
      areaServed: 'Western Australia',
    },
    url: `https://www.laurainfinance.com.au/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-ink text-on-dark">
        <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-16">
          <Eyebrow className="text-brass-light">Finance solutions</Eyebrow>
          <h1 className="m-0 max-w-[700px] font-serif font-normal text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.015em]">
            {service.title}
          </h1>
          <p className="mt-6 max-w-[600px] text-lg text-on-dark-muted">
            {service.shortDesc}
          </p>
          <div className="mt-8">
            <Button variant="primary-dark" href="/#contact">
              {service.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="max-w-[760px]">
          <p className="text-lg leading-relaxed">{service.intro}</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-t border-line bg-sand">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <Eyebrow>What you get</Eyebrow>
          <SectionHeading>How I can help</SectionHeading>
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
            {service.benefits.map((b) => (
              <div key={b} className="flex items-start gap-3 rounded-2xl border border-line bg-card p-6">
                <CheckCircle size={20} strokeWidth={1.5} className="mt-0.5 flex-none text-brass-text" />
                <span className="text-[15px]">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <Eyebrow>The process</Eyebrow>
        <SectionHeading>How it works</SectionHeading>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
          {service.howItWorks.map((step, i) => (
            <div key={i} className="rounded-[20px] border border-line bg-card p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-serif text-xl text-brass-light">
                {i + 1}
              </div>
              <div className="mt-5 text-[15px] text-muted">{step}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-on-dark">
        <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
          <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-normal leading-[1.08]">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-[500px] text-lg text-on-dark-muted">
            A quick chat costs nothing and could save you thousands.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="primary-dark" href="/#contact">
              {service.cta}
            </Button>
            <Button variant="secondary-dark" href={site.phoneHref}>
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
