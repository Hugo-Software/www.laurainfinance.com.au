import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';

const stages = [
  { n: '01', title: 'Saving a deposit', body: 'A plan for how much you need, and the government schemes that can help.' },
  { n: '02', title: 'Your first home', body: 'Pre-approval, the right loan and support all the way to settlement.' },
  { n: '03', title: 'Upgrading', body: 'Bridging, selling and buying, and making the move without the stress.' },
  { n: '04', title: 'Investing', body: 'Structuring loans to protect your cash flow and grow your portfolio.' },
  { n: '05', title: 'Reviewing', body: 'Regular check-ins to make sure your rate still stacks up.' },
];

export function Stages() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-26 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <div className="min-w-0 flex-[1_1_480px]">
          <Eyebrow>Every stage of life</Eyebrow>
          <SectionHeading>
            Your guide from first deposit to forever home — and beyond.
          </SectionHeading>
        </div>
        <p className="m-0 flex-[1_1_360px] text-[17px] text-muted">
          Whether you&apos;re still saving or ready to grow a portfolio, I&apos;ll help you
          understand your options, feel confident about your numbers, and stay on the right loan as
          life changes.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] border-t-2 border-ink">
        {stages.map((s) => (
          <div key={s.n} className="pr-5 pt-6 pb-2">
            <div className="font-serif text-xl text-brass-text">{s.n}</div>
            <div className="mt-2 text-lg font-bold">{s.title}</div>
            <div className="mt-1.5 text-[15px] text-muted">{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
