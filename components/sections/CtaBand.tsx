import { Button } from '@/components/ui/Button';
import { site } from '@/lib/site';

export function CtaBand() {
  return (
    <section className="bg-ink text-on-dark">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-16 gap-y-8 px-6 py-24">
        <div className="min-w-0 flex-[999_1_520px]">
          <h2 className="m-0 font-serif font-normal text-[clamp(36px,4.5vw,60px)] leading-[1.05]">
            Ready to take the{' '}
            <em className="not-italic text-brass-light">next step?</em>
          </h2>
          <p className="mt-[18px] max-w-[560px] text-lg text-on-dark-muted">
            A 20-minute chat costs nothing and could save you thousands. I&apos;ll come to you, meet
            you online, or catch up over coffee.
          </p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <Button variant="primary-dark" href="#contact">
            Book a free chat
          </Button>
          <Button variant="secondary-dark" href={site.phoneHref}>
            Call {site.phoneDisplay}
          </Button>
        </div>
      </div>
    </section>
  );
}
