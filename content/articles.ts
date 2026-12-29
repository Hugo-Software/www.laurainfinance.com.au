export interface Article {
  slug: string;
  category: string;
  title: string;
  summary: string;
  image?: string;
}

export const articles: Article[] = [
  {
    slug: 'first-home-buyer-schemes-wa',
    category: 'First home buyers',
    title: 'First home buyer schemes in WA, explained',
    summary: "What's available, who qualifies and how to make the most of it.",
  },
  {
    slug: 'rba-meeting-dates',
    category: 'Rates',
    title: 'When does the RBA meet next?',
    summary: 'The dates to watch and what a rate move could mean for your repayments.',
  },
  {
    slug: 'fixed-variable-or-split',
    category: 'Guides',
    title: 'Fixed, variable or split?',
    summary: "How to choose a rate type that fits your plans — and your nerves.",
  },
  {
    slug: 'how-much-can-i-borrow',
    category: 'Guides',
    title: 'How much can I borrow for a home loan?',
    summary: 'The factors lenders look at and how to estimate your borrowing power.',
  },
  {
    slug: 'refinancing-guide',
    category: 'Refinancing',
    title: 'Should I refinance my home loan?',
    summary: 'When switching lenders makes sense, what it costs and how the process works.',
  },
  {
    slug: 'stamp-duty-wa-guide',
    category: 'Buying',
    title: 'Stamp duty in WA: what you need to know',
    summary: 'How transfer duty works, what you\'ll pay, and how to reduce it.',
  },
];
