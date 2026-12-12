import type { Metadata } from 'next';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Fixed, Variable or Split? | Laura in Finance',
  description:
    'How to choose between a fixed rate, variable rate or split loan — and what suits your situation.',
};

export default function Article() {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-20">
      <Eyebrow>Guides</Eyebrow>
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        Fixed, variable or split?
      </h1>
      <p className="mt-4 text-lg text-muted">
        How to choose a rate type that fits your plans — and your nerves.
      </p>

      <div className="mt-12 space-y-8 text-[17px] leading-relaxed">
        <p>
          One of the first questions I get from borrowers is: &ldquo;Should I fix my rate?&rdquo;
          It&apos;s a fair question, and the answer depends entirely on your situation, your plans
          and how you feel about uncertainty. Let&apos;s break down the three main options.
        </p>

        <h2 className="font-serif text-2xl font-normal">Variable rate</h2>
        <p>
          A variable rate moves up and down with the market. When the RBA raises or lowers the cash
          rate, your lender will typically pass on some or all of the change. This means your
          repayments can go up or down during the life of your loan.
        </p>
        <p><strong>Pros:</strong></p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>You benefit immediately when rates drop</li>
          <li>Most variable loans allow unlimited extra repayments without penalty</li>
          <li>You can usually access a 100% offset account, which reduces your interest</li>
          <li>No break costs — you can refinance or pay off the loan any time</li>
        </ul>
        <p><strong>Cons:</strong></p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>Your repayments increase when rates rise</li>
          <li>Harder to budget when you don&apos;t know what next month&apos;s repayment will be</li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">Fixed rate</h2>
        <p>
          A fixed rate locks in your interest rate — and your repayments — for a set period,
          typically one to five years. After the fixed term ends, the loan reverts to the
          lender&apos;s variable rate (unless you re-fix).
        </p>
        <p><strong>Pros:</strong></p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>Repayment certainty — you know exactly what you&apos;ll pay each month</li>
          <li>Protection against rate rises during the fixed period</li>
          <li>Easier to budget, especially for first home buyers</li>
        </ul>
        <p><strong>Cons:</strong></p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>You won&apos;t benefit if rates drop</li>
          <li>Most fixed loans limit extra repayments (often to $10,000–$20,000 per year)</li>
          <li>Break costs can be significant if you need to refinance, sell or pay off early</li>
          <li>Offset accounts are rarely available on fixed loans, or only partial offsets</li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">Split loan</h2>
        <p>
          A split loan divides your borrowing into two portions — one fixed and one variable. You
          choose the ratio (say 50/50, or 70/30 either way). This gives you a foot in both camps:
          some repayment certainty and some flexibility.
        </p>
        <p><strong>Pros:</strong></p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>Partial protection against rate rises</li>
          <li>You still benefit from rate drops on the variable portion</li>
          <li>You can make extra repayments and use an offset on the variable side</li>
          <li>A good middle ground if you&apos;re not sure which way rates will go</li>
        </ul>
        <p><strong>Cons:</strong></p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>More complex to manage — you effectively have two loans</li>
          <li>Break costs still apply to the fixed portion</li>
          <li>You only partially benefit from rate movements in either direction</li>
        </ul>

        <p>
          You can model a split loan using the{' '}
          <a href="/calculators?calc=split" className="text-ink underline hover:text-brass-text">
            split loan calculator
          </a>{' '}
          to see how different ratios and rates affect your total repayment.
        </p>

        <h2 className="font-serif text-2xl font-normal">So which should you choose?</h2>
        <p>Here are some general guidelines — but every situation is different:</p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>
            <strong>You value certainty and are on a tight budget:</strong> consider fixing all or
            most of your loan
          </li>
          <li>
            <strong>You want to pay off your loan faster with extra repayments or an offset:</strong>{' '}
            variable is usually better
          </li>
          <li>
            <strong>You might sell or refinance within a few years:</strong> avoid a long fixed term
            to dodge break costs
          </li>
          <li>
            <strong>You&apos;re not sure and want a bit of both:</strong> a split loan is a sensible
            compromise
          </li>
        </ul>

        <p>
          The &ldquo;right&rdquo; answer also depends on where rates are now, where they&apos;re
          expected to go, and your lender&apos;s specific product features. That&apos;s why it&apos;s
          worth talking it through with someone who watches the market every day.
        </p>

        <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
          <p className="font-serif text-2xl">Not sure which rate type suits you?</p>
          <p className="mt-2 text-muted">
            I&apos;ll walk you through the numbers for your situation — no obligation.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Book a free chat</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
