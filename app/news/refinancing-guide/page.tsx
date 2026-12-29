import type { Metadata } from 'next';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Should I Refinance My Home Loan? | Laura in Finance',
  description:
    'A guide to refinancing your mortgage in Australia: when it makes sense, what it costs, how the process works, and how much you could save.',
};

export default function Article() {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-20">
      <Eyebrow>Refinancing</Eyebrow>
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        Should I refinance my home loan?
      </h1>
      <p className="mt-4 text-lg text-muted">
        When switching lenders makes sense, what it costs and how the process works.
      </p>

      <div className="mt-12 space-y-8 text-[17px] leading-relaxed">
        <p>
          If you haven&apos;t looked at your home loan in a while, there&apos;s a good chance
          you&apos;re paying more than you need to. Lenders save their sharpest rates for new
          customers, which means loyal borrowers often end up on higher rates over time. Refinancing
          — switching your loan to a new lender — can fix that.
        </p>

        <h2 className="font-serif text-2xl font-normal">When refinancing makes sense</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>
            <strong>Your rate has crept up.</strong> If you&apos;ve been with the same lender for
            two or more years, compare your rate to what&apos;s on offer for new customers. Even a
            0.25% difference adds up to thousands over the life of the loan.
          </li>
          <li>
            <strong>Your fixed term is about to end.</strong> When a fixed rate expires, you&apos;ll
            typically revert to the lender&apos;s standard variable rate — which is often higher
            than the market. This is a natural time to shop around.
          </li>
          <li>
            <strong>Your circumstances have changed.</strong> A pay rise, a new partner, paying off
            a car loan — anything that strengthens your financial position could qualify you for a
            better deal.
          </li>
          <li>
            <strong>You want better features.</strong> An offset account, a redraw facility, the
            ability to make extra repayments without penalty — if your current loan doesn&apos;t
            offer what you need, refinancing can get you a product that does.
          </li>
          <li>
            <strong>You want to consolidate debt.</strong> Rolling higher-interest debts (credit
            cards, personal loans) into your mortgage can reduce your total monthly payments —
            though you&apos;ll pay more interest over time if you don&apos;t maintain the higher
            payments.
          </li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">When it might not be worth it</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>
            <strong>You&apos;re on a fixed rate with break costs.</strong> Breaking a fixed loan
            early can cost thousands. Run the numbers to make sure the saving outweighs the cost.
          </li>
          <li>
            <strong>Your loan is very small.</strong> On a $100,000 balance, a 0.3% rate difference
            saves about $25 a month — the switching costs might take years to recoup.
          </li>
          <li>
            <strong>Your property value has dropped.</strong> If your loan-to-value ratio (LVR) has
            increased, you might face Lenders Mortgage Insurance on the new loan, which could wipe
            out the savings.
          </li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">What does refinancing cost?</h2>
        <p>Typical costs include:</p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>Discharge fee from your current lender: $150–$400</li>
          <li>Application or establishment fee with the new lender: $0–$600 (many waive this)</li>
          <li>Government registration fees: $150–$300 depending on the state</li>
          <li>Valuation fee: $0–$300 (often waived or covered by the new lender)</li>
          <li>Break costs if you&apos;re on a fixed rate: varies widely</li>
        </ul>
        <p>
          Many lenders offer cashback or fee waivers to attract refinancers, so the net cost can be
          minimal or even zero.
        </p>

        <h2 className="font-serif text-2xl font-normal">How the process works</h2>
        <ol className="list-decimal space-y-2 pl-6 text-muted">
          <li>
            <strong>Get a rate check.</strong> I&apos;ll review your current loan, compare it to
            what&apos;s available, and tell you whether switching is worth it. This costs nothing.
          </li>
          <li>
            <strong>Choose a new loan.</strong> I&apos;ll recommend the best options from 40+
            lenders based on your rate, features and situation.
          </li>
          <li>
            <strong>Apply.</strong> I prepare and lodge the application. You&apos;ll need recent
            payslips, bank statements and ID — I&apos;ll tell you exactly what&apos;s needed.
          </li>
          <li>
            <strong>Approval and settlement.</strong> The new lender pays out your old loan. You
            don&apos;t need to do anything on settlement day — it all happens between the lenders.
          </li>
        </ol>
        <p>
          The whole process typically takes two to four weeks from application to settlement.
        </p>

        <h2 className="font-serif text-2xl font-normal">How much could you save?</h2>
        <p>
          Use the{' '}
          <a href="/calculators?calc=compare" className="text-ink underline hover:text-brass-text">
            loan comparison calculator
          </a>{' '}
          to see the difference between your current rate and a new one, including fees, over the
          full term. You might be surprised.
        </p>

        <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
          <p className="font-serif text-2xl">Not sure if your rate still stacks up?</p>
          <p className="mt-2 text-muted">
            I&apos;ll review your loan for free and let you know if there&apos;s a better deal out there.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Get a free rate review</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
