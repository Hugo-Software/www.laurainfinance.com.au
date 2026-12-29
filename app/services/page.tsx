import type { Metadata } from 'next';
import { services } from '@/content/services';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Finance Solutions | Laura in Finance — Mortgage Broker Perth',
  description:
    'Home loans, investment loans, construction loans, refinancing, commercial finance, vehicle finance and SMSF lending. Compare 40+ lenders with Laura Cayford.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-on-dark">
        <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-16">
          <Eyebrow className="text-brass-light">Finance solutions</Eyebrow>
          <h1 className="m-0 max-w-[700px] font-serif font-normal text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.015em]">
            What I can help with
          </h1>
          <p className="mt-6 max-w-[540px] text-lg text-on-dark-muted">
            From your first home to your fifth investment property — I compare loans from over 40
            lenders and handle the whole process for you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`/services/${s.slug}`}
              className={`group flex flex-col gap-4 rounded-[20px] border p-8 no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(28,43,41,.10)] motion-reduce:hover:translate-y-0 ${
                s.slug === 'refinancing'
                  ? 'border-ink bg-ink text-on-dark'
                  : 'border-line bg-card text-ink'
              }`}
            >
              <div className={`font-serif text-[26px] ${s.slug === 'refinancing' ? 'text-on-dark' : 'text-ink'}`}>
                {s.title}
              </div>
              <div className={`text-[15px] ${s.slug === 'refinancing' ? 'text-on-dark-muted' : 'text-muted'}`}>
                {s.shortDesc}
              </div>
              <div className={`mt-auto pt-2 text-sm font-semibold ${s.slug === 'refinancing' ? 'text-brass-light' : 'text-ink'}`}>
                {s.slug === 'refinancing' ? 'Get a loan health check →' : 'Find out more →'}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted">Not sure where you fit?</p>
          <div className="mt-4">
            <Button href="/#contact">Book a free chat</Button>
          </div>
        </div>
      </section>
    </>
  );
}
