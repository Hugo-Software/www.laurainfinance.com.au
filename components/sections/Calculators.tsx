'use client';

import { Suspense } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CalculatorShell } from '@/components/calculators/CalculatorShell';

export function CalculatorsSection() {
  return (
    <section id="calculators" className="border-t border-b border-line bg-sand">
      <div className="mx-auto max-w-[1200px] px-6 py-26">
        <div className="max-w-[720px]">
          <Eyebrow>Calculators</Eyebrow>
          <SectionHeading>Run the numbers before we chat.</SectionHeading>
          <p className="mt-[18px] text-[17px] text-muted">
            Quick estimates to get you started. When you&apos;re ready, I&apos;ll work out exactly
            what lenders will offer you.
          </p>
        </div>

        <Suspense>
          <CalculatorShell />
        </Suspense>

        <p className="mt-[18px] max-w-[900px] text-[13px] text-muted">
          These calculators give estimates only, are a guide and don&apos;t constitute a loan offer
          or credit advice. Results don&apos;t include fees, charges or lender-specific policy. Stamp
          duty uses Western Australian rates for agreements from 7 May 2026; income tax uses ATO
          resident rates for 2025–26 and 2026–27. Rates current as at November 2026. Speak with
          Laura for a personalised assessment.
        </p>
      </div>
    </section>
  );
}
