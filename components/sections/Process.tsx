import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';

const steps = [
  { n: '1', title: 'Free chat', body: 'We talk about your goals, your situation and what you can comfortably afford.' },
  { n: '2', title: 'Compare & recommend', body: 'I compare loans across my panel and walk you through the best fits.' },
  { n: '3', title: 'Apply & approve', body: 'I prepare and lodge your application and deal with the lender for you.' },
  { n: '4', title: 'Settle & review', body: 'Keys in hand — then I check in regularly to keep your loan competitive.' },
];

export function Process() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-26">
      <Eyebrow>How it works</Eyebrow>
      <SectionHeading className="max-w-[720px]">
        Four steps from first chat to keys in hand.
      </SectionHeading>

      <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
        {steps.map((s) => (
          <div key={s.n} className="rounded-[20px] border border-line bg-card p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-serif text-xl text-brass-light">
              {s.n}
            </div>
            <div className="mt-5 text-[19px] font-bold">{s.title}</div>
            <div className="mt-2 text-[15px] text-muted">{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
