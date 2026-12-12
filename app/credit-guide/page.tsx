import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Credit Guide | Laura in Finance',
};

export default function CreditGuidePage() {
  return (
    <div className="mx-auto max-w-[800px] px-6 py-20">
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        Credit guide
      </h1>

      <div className="mt-10 space-y-8 text-[17px] leading-relaxed text-ink">
        <section>
          <h2 className="font-serif text-2xl font-normal">About this guide</h2>
          <p className="mt-3 text-muted">
            This credit guide provides you with information about {site.person} and the credit
            assistance services we provide. It is designed to help you decide whether to use our
            services before we begin providing credit assistance.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">About us</h2>
          <p className="mt-3 text-muted">
            {site.person} is a Credit Representative (CR {site.creditRep.crNumber}) of{' '}
            {site.creditRep.licensee}, which holds Australian Credit Licence {site.creditRep.acl}.
            We are authorised to provide credit assistance in relation to credit contracts and
            consumer leases.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">What we do</h2>
          <p className="mt-3 text-muted">
            We help you find a home loan, investment loan, commercial loan, or other finance product
            that suits your needs. We compare products from a panel of lenders and recommend options
            based on your circumstances. Our service is free to you — we are paid a commission by
            the lender when your loan settles.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">How we are paid</h2>
          <p className="mt-3 text-muted">
            We receive commissions from the lenders on our panel when a loan settles. This includes
            an upfront commission (a percentage of the loan amount) and an ongoing trail commission
            (a smaller percentage paid over the life of the loan). The commissions do not affect the
            interest rate or fees you pay. We will disclose the specific commissions to you before
            you enter into any loan agreement.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Your obligations</h2>
          <p className="mt-3 text-muted">
            To help us find the right loan for you, we need you to provide accurate and complete
            information about your financial situation, requirements and objectives. This includes
            details about your income, expenses, assets and liabilities.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Complaints</h2>
          <p className="mt-3 text-muted">
            If you have a complaint about our services, please contact us first so we can try to
            resolve it. You can reach us at{' '}
            <a href={`mailto:${site.email}`} className="text-ink underline">
              {site.email}
            </a>{' '}
            or{' '}
            <a href={site.phoneHref} className="text-ink underline">
              {site.phoneDisplay}
            </a>
            . If you are not satisfied with our response, you can lodge a complaint with the
            Australian Financial Complaints Authority (AFCA) at{' '}
            <span className="font-semibold">1800 931 678</span> or afca.org.au.
          </p>
        </section>
      </div>
    </div>
  );
}
