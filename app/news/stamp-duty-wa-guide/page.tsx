import type { Metadata } from 'next';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Stamp Duty in WA: What You Need to Know | Laura in Finance',
  description:
    'A complete guide to transfer duty (stamp duty) in Western Australia — how it works, the rates, first home buyer exemptions, and how to calculate what you\'ll pay.',
};

export default function Article() {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-20">
      <Eyebrow>Buying</Eyebrow>
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        Stamp duty in WA: what you need to know
      </h1>
      <p className="mt-4 text-lg text-muted">
        How transfer duty works, what you&apos;ll pay, and how to reduce it.
      </p>

      <div className="mt-12 space-y-8 text-[17px] leading-relaxed">
        <p>
          Stamp duty — officially called &ldquo;transfer duty&rdquo; in Western Australia — is a
          state government tax you pay when you buy property. It&apos;s one of the biggest upfront
          costs when purchasing a home, and it can catch buyers off guard if they haven&apos;t
          budgeted for it.
        </p>

        <h2 className="font-serif text-2xl font-normal">How much is stamp duty in WA?</h2>
        <p>
          Transfer duty is calculated on a sliding scale based on the property&apos;s value. The
          higher the purchase price, the higher the rate. Here are the current general rates:
        </p>
        <div className="overflow-x-auto">
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-3 font-semibold">Property value</th>
                <th className="pb-3 font-semibold">Duty rate</th>
              </tr>
            </thead>
            <tbody className="text-muted">
              <tr className="border-b border-line">
                <td className="py-3">Up to $120,000</td>
                <td className="py-3">$1.90 per $100</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-3">$120,001 – $150,000</td>
                <td className="py-3">$2,280 + $2.85 per $100 above $120,000</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-3">$150,001 – $360,000</td>
                <td className="py-3">$3,135 + $3.80 per $100 above $150,000</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-3">$360,001 – $725,000</td>
                <td className="py-3">$11,115 + $4.75 per $100 above $360,000</td>
              </tr>
              <tr>
                <td className="py-3">$725,001+</td>
                <td className="py-3">$28,453 + $5.15 per $100 above $725,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          For example, on a $650,000 home, the general duty is approximately <strong>$24,890</strong>.
          On a $500,000 home, it&apos;s around <strong>$17,765</strong>.
        </p>

        <h2 className="font-serif text-2xl font-normal">First home buyer exemptions</h2>
        <p>
          Since 7 May 2026, first home buyers in WA get significant stamp duty relief:
        </p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li><strong>Homes up to $600,000:</strong> No stamp duty at all</li>
          <li><strong>Homes $600,001 – $800,000:</strong> Reduced rate ($16.15 per $100 above $600,000)</li>
          <li><strong>Vacant land up to $450,000:</strong> No stamp duty</li>
          <li><strong>Vacant land $450,001 – $550,000:</strong> Reduced rate ($20.14 per $100 above $450,000)</li>
          <li><strong>Above these thresholds:</strong> General rates apply</li>
        </ul>
        <p>
          This can save a first home buyer <strong>tens of thousands of dollars</strong>. On a
          $550,000 home, for example, a first home buyer pays zero duty — a saving of around
          $20,140 compared to the general rate.
        </p>

        <h2 className="font-serif text-2xl font-normal">Owner-occupier concession</h2>
        <p>
          If you&apos;re buying a home to live in (not invest) and the property is valued at
          $200,000 or less, you may qualify for the residential concession rate, which is lower
          than the general rate. While this threshold is low for today&apos;s market, it can still
          apply to some units, apartments and regional properties.
        </p>

        <h2 className="font-serif text-2xl font-normal">When do you pay stamp duty?</h2>
        <p>
          Stamp duty is payable at settlement — your conveyancer or settlement agent handles the
          payment. It&apos;s important to budget for it alongside your deposit, as it can&apos;t
          usually be added to your home loan (though some lenders allow it in specific
          circumstances).
        </p>

        <h2 className="font-serif text-2xl font-normal">Other upfront costs to budget for</h2>
        <p>Stamp duty is the biggest one, but don&apos;t forget:</p>
        <ul className="list-disc space-y-2 pl-6 text-muted">
          <li>Landgate transfer fee (~$340)</li>
          <li>Landgate mortgage registration fee (~$198)</li>
          <li>Conveyancing/settlement agent fees ($800–$1,500)</li>
          <li>Building and pest inspection ($300–$600)</li>
          <li>Lenders Mortgage Insurance if your deposit is below 20%</li>
        </ul>

        <h2 className="font-serif text-2xl font-normal">Calculate your stamp duty</h2>
        <p>
          Use the{' '}
          <a href="/calculators?calc=stamp" className="text-ink underline hover:text-brass-text">
            WA stamp duty calculator
          </a>{' '}
          to estimate your transfer duty based on the purchase price, property type and whether
          you&apos;re a first home buyer, owner-occupier or investor.
        </p>

        <div className="mt-12 rounded-2xl bg-sand p-8 text-center">
          <p className="font-serif text-2xl">Need help with the numbers?</p>
          <p className="mt-2 text-muted">
            I&apos;ll walk you through all the upfront costs so there are no surprises on settlement day.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Book a free chat</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
