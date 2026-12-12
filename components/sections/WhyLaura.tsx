import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

const reasons = [
  { n: '01', title: 'The big picture', body: 'I look at your whole situation and where you want to be, not just this loan.' },
  { n: '02', title: 'A wide lender panel', body: 'Major banks, non-banks and specialists, so you see more than one option.' },
  { n: '03', title: 'A streamlined process', body: 'I handle the paperwork and chase the lender, keeping you posted at every step.' },
  { n: '04', title: 'Tailored advice', body: 'Recommendations built around your circumstances, explained in plain English.' },
  { n: '05', title: 'Ongoing reviews', body: 'Regular market updates and rate reviews long after your loan settles.' },
  { n: '06', title: 'Confidence through knowledge', body: "I'll make sure you understand every decision before you make it." },
];

export function WhyLaura() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-26">
      <div className="flex flex-wrap gap-x-20 gap-y-12">
        <div className="min-w-0 flex-[1_1_340px]">
          <Eyebrow>Why Laura</Eyebrow>
          <SectionHeading>
            Clear advice.
            <br />
            <em className="not-italic text-brass-text">Real care.</em>
          </SectionHeading>
          <p className="mt-5 mb-7 text-[17px] text-muted">
            No jargon, no hard sell. Just clear advice, a lot of legwork behind the scenes, and
            someone who picks up the phone.
          </p>
          <Button href="#contact">Book a free chat</Button>
        </div>

        <div className="min-w-0 flex-[999_1_560px] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-10">
          {reasons.map((r) => (
            <div key={r.n} className="border-t border-[#D6CDBE] pt-6 pb-7">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[22px] text-brass-text">{r.n}</span>
                <div>
                  <div className="text-lg font-bold">{r.title}</div>
                  <div className="mt-1.5 text-[15px] text-muted">{r.body}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
