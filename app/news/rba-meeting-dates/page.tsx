import type { Metadata } from 'next';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'When Does the RBA Meet Next? | Laura in Finance',
  description:
    'The Reserve Bank of Australia meeting dates for 2027 and what a rate move could mean for your home loan repayments.',
};

export default function Article() {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-20">
      <Eyebrow>Rates</Eyebrow>
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        When does the RBA meet next?
      </h1>
      <p className="mt-4 text-lg text-muted">
        The dates to watch and what a rate move could mean for your repayments.
      </p>

      <div className="mt-12 space-y-8 text-[17px] leading-relaxed">
        <p>
          The Reserve Bank of Australia (RBA) sets the official cash rate — the benchmark that
          influences the interest rates banks and lenders charge on home loans. The RBA Board meets
          eight times a year to review economic conditions and decide whether to raise, lower or
          hold the rate.
        </p>

        <h2 className="font-serif text-2xl font-normal">2027 RBA meeting dates</h2>
        <p>The RBA Board is scheduled to meet on:</p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>17&ndash;18 February 2027</li>
          <li>31 March &ndash; 1 April 2027</li>
          <li>19&ndash;20 May 2027</li>
          <li>7&ndash;8 July 2027</li>
          <li>11&ndash;12 August 2027</li>
          <li>29&ndash;30 September 2027</li>
          <li>3&ndash;4 November 2027</li>
          <li>8&ndash;9 December 2027</li>
        </ul>
        <p>
          Decisions are typically announced at 2:30 pm AEDT on the second day of each meeting,
          followed by a press conference from the Governor.
        </p>

        <h2 className="font-serif text-2xl font-normal">What does the cash rate actually do?</h2>
        <p>
          The cash rate is the interest rate that banks pay to borrow money from each other
          overnight. When the RBA raises it, banks pass on the higher cost to borrowers through
          higher mortgage rates. When it drops, variable rates usually come down too — though not
          always by the full amount, and not always immediately.
        </p>
        <p>
          Fixed rates, on the other hand, are priced off swap rates and bond yields — they reflect
          where the market thinks the cash rate is <em>heading</em>, not where it is today. That&apos;s
          why fixed rates can move independently of RBA decisions.
        </p>

        <h2 className="font-serif text-2xl font-normal">How much difference does a rate change make?</h2>
        <p>
          Every 0.25% move in the cash rate changes your monthly repayment by roughly <strong>$150
          per $500,000 borrowed</strong> over a 30-year loan. On a $600,000 mortgage, that&apos;s
          about $180 a month — or over $2,100 a year.
        </p>
        <p>
          You can model the exact impact on your loan using the{' '}
          <a href="/calculators?calc=repay" className="text-ink underline hover:text-brass-text">
            repayments calculator
          </a>
          . Just adjust the interest rate up or down by 0.25% to see the difference.
        </p>

        <h2 className="font-serif text-2xl font-normal">Should you fix or stay variable?</h2>
        <p>
          There&apos;s no universal answer. If you want certainty and you think rates will stay the
          same or rise, fixing part or all of your loan can lock in your repayments. If you think
          rates will come down, staying variable means you&apos;ll benefit from any cuts.
        </p>
        <p>
          Many borrowers split their loan — fixing a portion for stability and keeping the rest
          variable for flexibility. I walk through the pros and cons in my guide to{' '}
          <a href="/news/fixed-variable-or-split" className="text-ink underline hover:text-brass-text">
            fixed, variable or split
          </a>
          .
        </p>

        <h2 className="font-serif text-2xl font-normal">What should you do before a rate decision?</h2>
        <p>
          If you&apos;re on a variable rate that&apos;s crept up, an RBA meeting is a good prompt to
          review your loan. Even without a rate change, switching lenders or renegotiating with your
          current one could save you thousands.
        </p>
        <p>
          I monitor the market for my clients and reach out when I spot a better deal. If you&apos;d
          like a free rate review, get in touch.
        </p>

        <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
          <p className="font-serif text-2xl">Not sure if your rate still stacks up?</p>
          <p className="mt-2 text-muted">
            I&apos;ll review your loan for free and let you know if there&apos;s a better option.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Get a free rate review</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
