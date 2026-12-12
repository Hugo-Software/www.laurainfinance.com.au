import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { testimonials } from '@/content/testimonials';

export function Testimonials() {
  return (
    <section id="reviews" className="border-t border-b border-line bg-sand">
      <div className="mx-auto max-w-[1200px] px-6 py-26">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Testimonials</Eyebrow>
            <SectionHeading>In their words.</SectionHeading>
          </div>
        </div>

        <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="m-0 flex flex-col gap-5 rounded-3xl border border-[#DDD4C5] bg-card p-10"
            >
              <div
                aria-hidden
                className="font-serif text-[80px] leading-[0.6] text-brass h-9"
              >
                &ldquo;
              </div>
              <blockquote className="m-0 font-serif text-2xl leading-[1.35]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3.5 border-t border-line pt-5">
                <span
                  aria-hidden
                  className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-ink text-base font-bold text-brass-light"
                >
                  {t.initials}
                </span>
                <span>
                  <span className="block text-[17px] font-bold">{t.name}</span>
                  <span className="block text-sm text-muted">{t.loanType}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
