# Laura in Finance — www.laurainfinance.com.au

Marketing website for Laura Cayford, mortgage broker based in Woodlands, Perth WA.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in your values
pnpm dev                     # http://localhost:3000
```

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes (for email) | Resend API key |
| `ENQUIRY_TO_EMAIL` | Yes | Where enquiry emails are sent |
| `ENQUIRY_FROM_EMAIL` | Yes | Sender address for Resend |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL |
| `TURNSTILE_SECRET_KEY` | No | Cloudflare Turnstile (optional) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | Turnstile site key (optional) |

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | TypeScript type checking |
| `pnpm test` | Run Vitest unit tests |
| `pnpm check:placeholders` | Fail if any `[PLACEHOLDER` or `TODO` remain in source |

## Updating rate tables

### Income tax (usually from 1 July each year)

Edit `lib/rates/au-income-tax.ts`. Add a new entry to the `AU_INCOME_TAX` array with the new year's brackets. Update `lastVerified`. Add matching tests in `lib/finance/__tests__/incomeTax.test.ts`.

### WA stamp duty (usually with the state budget in May)

Edit `lib/rates/wa-duty.ts`. Update the bracket tables and/or first home owner rates. Update `lastVerified` and `effectiveFrom`. Add matching tests in `lib/finance/__tests__/stampDuty.test.ts`.

## Adding testimonials

Edit `content/testimonials.ts`. Add a new object to the array with `name`, `initials`, `quote`, `loanType`, and set `placeholder: false`. Testimonials must be genuine and used with written permission.

## Adding articles

Edit `content/articles.ts`. Add a new article object with `slug`, `category`, `title`, and `summary`.

## Tech stack

- **Next.js 15** (App Router, RSC)
- **TypeScript** (strict)
- **Tailwind CSS v4** with CSS variable design tokens
- **Zod** for form validation
- **Resend** for email
- **Vitest** for unit tests
- **DM Serif Display** + **Manrope** fonts
