export interface Testimonial {
  name: string;
  initials: string;
  quote: string;
  loanType: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Joe Amato',
    initials: 'JA',
    quote: 'Laura made the whole process so easy. She explained everything clearly, found us a great rate and kept us updated at every step. Couldn\u2019t recommend her more highly.',
    loanType: 'First home buyer',
  },
  {
    name: 'Jaid Martin',
    initials: 'JM',
    quote: 'I wasn\u2019t sure if I was ready to buy, but Laura walked me through everything and gave me the confidence to take the leap. So glad I did.',
    loanType: 'First home buyer',
  },
  {
    name: 'Gemma Martin',
    initials: 'GM',
    quote: 'We were with our old lender for years and had no idea how much we could save. Laura reviewed our loan, handled the switch and saved us thousands. Wish we\u2019d called her sooner.',
    loanType: 'Refinance',
  },
];
