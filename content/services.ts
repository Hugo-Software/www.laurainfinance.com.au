export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  intro: string;
  benefits: string[];
  howItWorks: string[];
  cta: string;
}

export const services: Service[] = [
  {
    slug: 'home-loans',
    title: 'Home loans',
    shortDesc: "First home or next home — I'll match you with a loan that suits your goals, not the lender's.",
    intro: "Whether you're buying your first home or upgrading to your next, finding the right home loan can feel overwhelming. With hundreds of products across dozens of lenders, how do you know which one is right for you? That's where I come in. I compare home loans from over 40 lenders and recommend the ones that fit your situation — not the ones that pay the highest commission.",
    benefits: [
      'Access to 40+ lenders including major banks, non-banks and specialists',
      'Help with pre-approval so you can shop with confidence',
      'Guidance through the entire process from application to settlement',
      'Support for first home buyers, upgraders and downsizers',
      'Advice on government grants and stamp duty concessions you may be eligible for',
      'No cost to you — I\'m paid by the lender when your loan settles',
    ],
    howItWorks: [
      'We have a free chat about your goals, budget and timeline',
      'I compare loans across my panel and shortlist the best options',
      'You choose the loan that suits you and I handle the application',
      'I liaise with the lender, your conveyancer and your agent through to settlement',
    ],
    cta: 'Get started on your home loan',
  },
  {
    slug: 'investment-loans',
    title: 'Investment loans',
    shortDesc: "Structure your borrowing properly from day one, whether it's your first investment or your fifth.",
    intro: "Property investment is one of the most popular wealth-building strategies in Australia — but the way you structure your loan matters just as much as the property you buy. The wrong structure can cost you tax deductions, limit your borrowing power for the next purchase, or put your family home at risk. I help investors get the structure right from day one.",
    benefits: [
      'Advice on interest-only vs principal and interest repayments',
      'Loan structuring to protect your cash flow and maximise tax benefits',
      'Cross-collateralisation advice — when to avoid it and when it makes sense',
      'Help with portfolio planning for your second, third and beyond',
      'Access to lenders with favourable investment lending policies',
      'Guidance on rental yield and borrowing capacity calculations',
    ],
    howItWorks: [
      'We discuss your investment strategy and financial position',
      'I recommend a loan structure that supports your long-term goals',
      'I find the right lender and product for your investment property',
      'I manage the application and keep you posted through to settlement',
    ],
    cta: 'Chat about your investment loan',
  },
  {
    slug: 'construction-loans',
    title: 'Construction loans',
    shortDesc: "Building or knocking down and rebuilding? I'll guide you from application to final progress payment.",
    intro: "Construction loans work differently to standard home loans. Instead of receiving the full loan amount upfront, funds are drawn down in stages as your build progresses — and each drawdown needs to be managed carefully. I guide you through the whole process, from initial approval to the final progress payment, so you can focus on your build.",
    benefits: [
      'Expert guidance on how progress drawdowns work',
      'Help choosing between fixed price and cost-plus contracts',
      'Access to lenders experienced with construction lending',
      'Advice on land-and-build packages vs buying land separately',
      'Support with council approvals, builder contracts and insurance requirements',
      'Regular check-ins at each stage of the build',
    ],
    howItWorks: [
      'We review your building contract, plans and budget',
      'I find a lender that suits your build type and timeline',
      'I manage the approval process and set up the progress payment schedule',
      'As each stage is completed, I coordinate the drawdown with your lender and builder',
    ],
    cta: 'Talk about your build',
  },
  {
    slug: 'commercial-finance',
    title: 'Commercial finance',
    shortDesc: 'Funding for commercial property and growing businesses, with options well beyond the big four.',
    intro: "Commercial finance is a different world to residential lending. The criteria are more complex, the products are more varied, and the right lender can make a significant difference to your terms. Whether you're buying commercial property, funding a business acquisition or looking for working capital, I have access to specialist lenders most borrowers never hear about.",
    benefits: [
      'Commercial property purchase and refinancing',
      'Business acquisition and expansion funding',
      'Working capital and cash flow solutions',
      'Access to specialist commercial lenders beyond the big four',
      'Advice on loan structures, security requirements and LVR limits',
      'Support for self-employed and business owner applications',
    ],
    howItWorks: [
      'We discuss your commercial finance needs and business situation',
      'I source options from specialist lenders suited to your deal',
      'I prepare a strong application with the right supporting documents',
      'I negotiate terms and manage the process through to settlement',
    ],
    cta: 'Discuss your commercial finance needs',
  },
  {
    slug: 'personal-loans',
    title: 'Personal loans',
    shortDesc: 'Holidays, renovations, weddings or consolidating debt — sensible terms, explained plainly.',
    intro: "Sometimes you need finance for something other than property — a renovation, a wedding, a holiday, or to consolidate a few smaller debts into one manageable payment. I help you find a personal loan with competitive terms and no nasty surprises, explained in plain English so you know exactly what you're signing up for.",
    benefits: [
      'Competitive rates from a range of personal loan providers',
      'Secured and unsecured loan options',
      'Debt consolidation to simplify multiple repayments',
      'Fixed and variable rate options available',
      'Clear explanation of fees, terms and total cost',
      'Fast turnaround on applications',
    ],
    howItWorks: [
      'We chat about what you need the funds for and your repayment capacity',
      'I compare personal loan options and recommend the best fit',
      'I prepare and lodge your application',
      'Funds are typically available within days of approval',
    ],
    cta: 'Ask about a personal loan',
  },
  {
    slug: 'vehicle-equipment-finance',
    title: 'Vehicle & equipment finance',
    shortDesc: 'Fast, competitive finance for cars, utes, trucks and the equipment that keeps your business moving.',
    intro: "Whether it's a new car for the family, a ute for the job site, or heavy equipment for your business, I can arrange competitive finance quickly. I work with specialist asset finance lenders who often beat what the dealership offers — and I handle the paperwork so you can get on the road sooner.",
    benefits: [
      'Cars, utes, trucks, trailers and heavy equipment',
      'New and used vehicle finance',
      'Chattel mortgage, lease and hire purchase options',
      'Often better rates than dealership finance',
      'Advice on the tax implications for business use vehicles',
      'Fast pre-approval so you can negotiate with confidence',
    ],
    howItWorks: [
      'Tell me what you\'re looking to buy and your budget',
      'I compare finance options from specialist asset lenders',
      'I arrange pre-approval so you can shop with confidence',
      'Once you\'ve found your vehicle or equipment, I finalise the finance',
    ],
    cta: 'Get a vehicle finance quote',
  },
  {
    slug: 'smsf-lending',
    title: 'SMSF lending',
    shortDesc: 'Buying property through your self-managed super fund, with the right structure and the right specialists.',
    intro: "Buying property through a Self-Managed Super Fund (SMSF) is a powerful strategy — but the lending rules are strict and the structure has to be exactly right. Not all lenders offer SMSF loans, and the ones that do have very specific requirements around bare trusts, LVR limits and property types. I work with specialist SMSF lenders and can connect you with the right accountant and solicitor to make sure everything is set up properly.",
    benefits: [
      'Access to specialist SMSF lenders',
      'Guidance on bare trust and corporate trustee structures',
      'Advice on eligible property types and LVR requirements',
      'Coordination with your SMSF accountant and solicitor',
      'Help with both residential and commercial SMSF property purchases',
      'Clear explanation of the rules and restrictions',
    ],
    howItWorks: [
      'We discuss your SMSF structure and investment goals',
      'I check your fund\'s borrowing capacity with specialist lenders',
      'I coordinate with your accountant and solicitor on the structure',
      'I manage the loan application through to settlement',
    ],
    cta: 'Ask about SMSF lending',
  },
  {
    slug: 'refinancing',
    title: 'Refinancing',
    shortDesc: "Been with your lender a while? A quick review could mean a sharper rate — I'll check for free.",
    intro: "If you haven't reviewed your home loan in the last year or two, there's a good chance you're paying more than you need to. Lenders reserve their best rates for new customers, which means loyal borrowers often end up on higher rates over time. A quick review costs nothing — I'll compare your current loan to what's on offer and let you know if switching could save you money.",
    benefits: [
      'Free, no-obligation loan health check',
      'Compare your current rate against 40+ lenders',
      'I handle the entire switching process for you',
      'No cost to you — I\'m paid by the new lender',
      'Potential savings of thousands per year',
      'Access to cashback and fee waiver offers from lenders',
    ],
    howItWorks: [
      'Send me your current loan details and I\'ll run a comparison',
      'I let you know if there\'s a better deal and how much you could save',
      'If you decide to switch, I prepare and lodge the application',
      'The new lender pays out your old loan — you don\'t need to do anything on settlement day',
    ],
    cta: 'Get a free rate review',
  },
];
