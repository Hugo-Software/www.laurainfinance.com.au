import type { Metadata } from 'next';
import { CalculatorsSection } from '@/components/sections/Calculators';

export const metadata: Metadata = {
  title: 'Loan Calculators | Laura in Finance',
  description:
    'Free mortgage calculators: repayments, borrowing power, extra repayments, offset, split loan, stamp duty (WA), income tax and more.',
};

export default function CalculatorsPage() {
  return <CalculatorsSection />;
}
