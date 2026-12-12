import type { Metadata } from 'next';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'First Home Buyer Schemes in WA, Explained | Laura in Finance',
  description:
    "A guide to the grants, concessions and stamp duty savings available to first home buyers in Western Australia.",
};

export default function Article() {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-20">
      <Eyebrow>First home buyers</Eyebrow>
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        First home buyer schemes in WA, explained
      </h1>
      <p className="mt-4 text-lg text-muted">
        What&apos;s available, who qualifies and how to make the most of it.
      </p>

      <div className="mt-12 space-y-8 text-[17px] leading-relaxed">
        <p>
          Buying your first home in Western Australia comes with a few significant financial
          advantages — if you know where to look. The state and federal governments offer grants,
          duty concessions and savings schemes specifically designed to help first home buyers get
          onto the property ladder sooner. Here&apos;s a plain-English breakdown of the main ones.
        </p>

        <h2 className="font-serif text-2xl font-normal">First Home Owner Grant (FHOG)</h2>
        <p>
          The WA First Home Owner Grant is a one-off payment of <strong>$10,000</strong> for
          eligible buyers purchasing or building a brand-new home valued at up to $750,000 (or
          $750,000 for land and building contracts combined). It doesn&apos;t apply to established
          homes — only new builds, off-the-plan purchases, and owner-builder projects.
        </p>
        <p>
          To qualify you need to be an Australian citizen or permanent resident, be at least 18, and
          neither you nor your partner can have previously owned a home in Australia. You must also
          move into the property within 12 months and live there for at least six months.
        </p>

        <h2 className="font-serif text-2xl font-normal">Transfer duty concessions</h2>
        <p>
          Since 7 May 2026, first home buyers in WA pay <strong>no stamp duty</strong> on homes
          valued up to $600,000, and a reduced rate on homes between $600,001 and $800,000. For
          vacant land, the threshold is $450,000 (nil duty) and $550,000 (reduced rate). Above
          these caps, the standard general rate applies.
        </p>
        <p>
          This concession alone can save a first home buyer tens of thousands of dollars. On a
          $650,000 home, for example, the saving compared to the general rate is roughly $8,700.
          You can estimate your duty using the{' '}
          <a href="/calculators?calc=stamp&buyer=first" className="text-ink underline hover:text-brass-text">
            stamp duty calculator
          </a>{' '}
          on this site.
        </p>

        <h2 className="font-serif text-2xl font-normal">First Home Super Saver Scheme (FHSSS)</h2>
        <p>
          The federal First Home Super Saver Scheme lets you make voluntary contributions to your
          super fund — up to $15,000 per financial year and $50,000 in total — and then withdraw
          them (plus associated earnings) to put towards a home deposit. Because super contributions
          are taxed at just 15%, this can be a more tax-effective way to save than a standard bank
          account, particularly if you&apos;re on a marginal rate of 30% or more.
        </p>
        <p>
          You&apos;ll need to apply to the ATO to have the funds released, and there are timing
          requirements around when you sign a contract, so it pays to plan ahead.
        </p>

        <h2 className="font-serif text-2xl font-normal">Family Home Guarantee and other federal schemes</h2>
        <p>
          The federal government also offers the <strong>First Home Guarantee</strong> (formerly the
          First Home Loan Deposit Scheme), which allows eligible buyers to purchase a home with as
          little as a 5% deposit — without paying Lenders Mortgage Insurance (LMI). There are
          income caps and property price thresholds, and places are limited each financial year.
        </p>
        <p>
          The <strong>Family Home Guarantee</strong> is aimed at single parents and
          <strong> Regional First Home Buyer Guarantee</strong> at buyers in regional areas, both
          offering similar deposit reductions.
        </p>

        <h2 className="font-serif text-2xl font-normal">Keystart loans</h2>
        <p>
          Keystart is a WA government initiative offering low-deposit home loans (from 2%) to buyers
          who meet income and asset criteria. It&apos;s worth checking whether you qualify,
          especially if saving a full 20% deposit feels a long way off. The rates aren&apos;t always
          the cheapest on the market, but the low entry point and no LMI can make it a smart
          stepping stone.
        </p>

        <h2 className="font-serif text-2xl font-normal">How to make the most of it</h2>
        <p>
          These schemes can be combined — for example, you could use the FHSSS to build your
          deposit, apply for the First Home Guarantee to avoid LMI, and claim the stamp duty
          concession and FHOG on settlement. The key is understanding the eligibility requirements
          and timing for each one.
        </p>
        <p>
          That&apos;s where I come in. I help first home buyers in Perth navigate all of these
          options, work out exactly what you qualify for, and structure your application to get the
          best possible result. It costs you nothing — I&apos;m paid by the lender.
        </p>

        <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
          <p className="font-serif text-2xl">Ready to buy your first home?</p>
          <p className="mt-2 text-muted">
            Book a free chat and I&apos;ll walk you through every scheme you&apos;re eligible for.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Book a free chat</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
