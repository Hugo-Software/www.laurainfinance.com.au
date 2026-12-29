import type { Metadata } from 'next';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'How Much Can I Borrow for a Home Loan? | Laura in Finance',
  description:
    'Find out how lenders calculate your borrowing power, what factors affect it, and how to estimate how much you could borrow for a home loan in Australia.',
};

export default function Article() {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-20">
      <Eyebrow>Guides</Eyebrow>
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        How much can I borrow for a home loan?
      </h1>
      <p className="mt-4 text-lg text-muted">
        The factors lenders look at and how to estimate your borrowing power.
      </p>

      <div className="mt-12 space-y-8 text-[17px] leading-relaxed">
        <p>
          &ldquo;How much can I borrow?&rdquo; is usually the first question people ask when they
          start thinking about buying a home. The answer depends on your income, your expenses, your
          existing debts, and the interest rate — but every lender weighs these factors slightly
          differently, which is why the same person can get different answers from different banks.
        </p>

        <h2 className="font-serif text-2xl font-normal">How lenders calculate your borrowing power</h2>
        <p>
          At a high level, lenders want to know that you can comfortably afford the repayments —
          not just at today&apos;s rate, but at a higher &ldquo;assessment rate&rdquo; that includes
          a buffer of around 2.5% to 3% above the actual rate. This protects you (and them) if
          rates rise after you take out the loan.
        </p>
        <p>The key inputs are:</p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>
            <strong>Your gross income</strong> — salary, rental income, bonuses, overtime and any
            other regular earnings. Lenders may &ldquo;shade&rdquo; some types of income (for
            example, only counting 80% of overtime or bonus income).
          </li>
          <li>
            <strong>Your partner&apos;s income</strong> — if you&apos;re applying jointly, both
            incomes count toward your borrowing capacity.
          </li>
          <li>
            <strong>Living expenses</strong> — lenders use the higher of your declared expenses or
            a benchmark figure (the Household Expenditure Measure, or HEM). If your spending is
            below HEM, the lender uses HEM. If it&apos;s above, they use your actual figure.
          </li>
          <li>
            <strong>Existing debts</strong> — any car loans, personal loans, HECS/HELP, buy now pay
            later accounts, and credit card limits (even if you pay them off in full each month —
            lenders assume you could draw the full limit at any time).
          </li>
          <li>
            <strong>The interest rate plus a buffer</strong> — most lenders assess at around 3%
            above the actual rate. So if the product rate is 6%, they test whether you could afford
            repayments at 9%.
          </li>
          <li>
            <strong>Loan term</strong> — typically 30 years. A shorter term means higher repayments
            and a lower borrowing capacity.
          </li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">A rough formula</h2>
        <p>
          A simplified version of what lenders do:
        </p>
        <ol className="list-decimal space-y-2 pl-6 text-muted">
          <li>Take your combined after-tax income per month</li>
          <li>Subtract your living expenses and existing debt repayments</li>
          <li>The surplus is what you have available for mortgage repayments</li>
          <li>Work backwards from that monthly payment at the assessment rate to get the loan amount</li>
        </ol>
        <p>
          You can run this yourself with the{' '}
          <a href="/calculators?calc=borrow" className="text-ink underline hover:text-brass-text">
            borrowing power calculator
          </a>
          . It uses the same approach and gives you a rough estimate in seconds.
        </p>

        <h2 className="font-serif text-2xl font-normal">What can increase your borrowing power?</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>Paying off credit cards and closing unused accounts</li>
          <li>Reducing buy now pay later balances and limits</li>
          <li>Applying with a partner (two incomes, shared expenses)</li>
          <li>Choosing a longer loan term (lower monthly repayments)</li>
          <li>Demonstrating genuine savings over three months or more</li>
          <li>Switching to a lender with more favourable servicing criteria</li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">What can reduce it?</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>High credit card limits (even if you don&apos;t use them)</li>
          <li>Large HECS/HELP debts</li>
          <li>High declared living expenses</li>
          <li>Short employment history or casual/contract income</li>
          <li>Existing investment loans or guarantees</li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">Why different lenders give different answers</h2>
        <p>
          Every lender has their own credit policy, expense benchmarks, and income-shading rules.
          One bank might cap overtime at 50% while another accepts 80%. One might count rental
          income at face value while another discounts it by 20% for vacancies. That&apos;s why a
          broker who knows the policies across 40+ lenders can often find you more borrowing
          capacity than going to a single bank.
        </p>

        <h2 className="font-serif text-2xl font-normal">Pre-approval: locking in your number</h2>
        <p>
          Once you have a rough idea of your borrowing power, the next step is a formal
          pre-approval (also called conditional approval). This is a written indication from a
          lender that they&apos;re prepared to lend you a specific amount, subject to conditions
          like a satisfactory property valuation. Pre-approvals typically last 60 to 90 days.
        </p>
        <p>
          Having a pre-approval makes you a more confident buyer — you know your budget, and agents
          and sellers take you more seriously.
        </p>

        <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
          <p className="font-serif text-2xl">Want to know your exact borrowing power?</p>
          <p className="mt-2 text-muted">
            I&apos;ll run the numbers across multiple lenders and find the best fit for your situation.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Book a free chat</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
