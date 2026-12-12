import Image from 'next/image';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section id="top" className="bg-ink text-on-dark">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-[88px] pb-[72px]">
        {/* Text column */}
        <div className="min-w-0 flex-[999_1_520px]">
          <Eyebrow className="text-brass-light">Laura Cayford &middot; Mortgage Broker</Eyebrow>
          <h1 className="m-0 font-serif font-normal text-[clamp(44px,6vw,76px)] leading-[1.02] tracking-[-0.015em]">
            Your home loan,
            <br />
            handled <em className="not-italic text-brass-light">honestly.</em>
          </h1>
          <p className="mt-7 max-w-[540px] text-[19px] text-on-dark-muted">
            I do the hard work with the lenders, so you don&apos;t have to. Straight-talking
            mortgage advice for first home buyers, upgraders, investors and anyone ready for a
            better rate.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button variant="primary-dark" href="#contact">
              Book a free chat
            </Button>
            <Button variant="secondary-dark" href="#calculators">
              Try the calculators
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid max-w-[400px] grid-cols-2 gap-5 border-t border-dark-line pt-8">
            <div>
              <div className="font-serif text-[40px] leading-none">40+</div>
              <div className="mt-1.5 text-sm text-on-dark-muted">Lenders compared</div>
            </div>
            <div>
              <div className="font-serif text-[40px] leading-none">10+</div>
              <div className="mt-1.5 text-sm text-on-dark-muted">Years in lending</div>
            </div>
          </div>
        </div>

        {/* Image column */}
        <div className="relative min-w-0 flex-[1_1_340px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[220px_220px_20px_20px] border border-[#3B504C] bg-[#2A3D3A]">
            <Image
              src="/images/laura-hero.jpg"
              alt="Laura Cayford, mortgage broker, smiling at home"
              fill
              priority
              className="object-cover object-[50%_22%]"
              sizes="(max-width: 900px) 100vw, 400px"
            />
          </div>
          {/* Floating card */}
          <div className="absolute -left-6 bottom-10 max-w-[230px] rounded-2xl bg-ground p-4 px-5 text-ink shadow-[0_18px_40px_rgba(0,0,0,.25)]">
            <div className="text-[13px] text-muted">Creating relationships</div>
            <div className="font-serif text-[22px] leading-[1.15]">that last a lifetime.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
