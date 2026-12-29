import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  Home,
  TrendingUp,
  Building2,
  Briefcase,
  Heart,
  Truck,
  Shield,
  RefreshCcw,
} from 'lucide-react';

const services = [
  { icon: Home, title: 'Home loans', desc: "First home or next home — I'll match you with a loan that suits your goals, not the lender's.", link: 'Find out more →', href: '/services/home-loans', dark: false },
  { icon: TrendingUp, title: 'Investment loans', desc: "Structure your borrowing properly from day one, whether it's your first investment or your fifth.", link: 'Find out more →', href: '/services/investment-loans', dark: false },
  { icon: Building2, title: 'Construction loans', desc: "Building or knocking down and rebuilding? I'll guide you from application to final progress payment.", link: 'Find out more →', href: '/services/construction-loans', dark: false },
  { icon: Briefcase, title: 'Commercial finance', desc: 'Funding for commercial property and growing businesses, with options well beyond the big four.', link: 'Find out more →', href: '/services/commercial-finance', dark: false },
  { icon: Heart, title: 'Personal loans', desc: 'Holidays, renovations, weddings or consolidating debt — sensible terms, explained plainly.', link: 'Find out more →', href: '/services/personal-loans', dark: false },
  { icon: Truck, title: 'Vehicle & equipment', desc: 'Fast, competitive finance for cars, utes, trucks and the equipment that keeps your business moving.', link: 'Find out more →', href: '/services/vehicle-equipment-finance', dark: false },
  { icon: Shield, title: 'SMSF lending', desc: 'Buying property through your self-managed super fund, with the right structure and the right specialists.', link: 'Find out more →', href: '/services/smsf-lending', dark: false },
  { icon: RefreshCcw, title: 'Refinancing', desc: "Been with your lender a while? A quick review could mean a sharper rate — I'll check for free.", link: 'Get a loan health check →', href: '/services/refinancing', dark: true },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1200px] px-6 pt-[72px] pb-26">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Finance solutions</Eyebrow>
          <SectionHeading>What I can help with</SectionHeading>
        </div>
        <a href="#contact" className="font-semibold text-ink hover:text-brass-text">
          Not sure where you fit? Let&apos;s talk &rarr;
        </a>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
        {services.map((s) => (
          <a
            key={s.title}
            href={s.href}
            className={`group flex flex-col gap-3 rounded-[20px] border p-[30px] no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(28,43,41,.10)] motion-reduce:hover:translate-y-0 ${
              s.dark
                ? 'border-ink bg-ink text-on-dark'
                : 'border-line bg-card text-ink'
            }`}
          >
            <s.icon
              aria-hidden
              size={36}
              strokeWidth={1.5}
              className={s.dark ? 'text-brass-light' : 'text-brass-text'}
            />
            <div
              className={`font-serif text-[26px] ${s.dark ? 'text-on-dark' : 'text-ink'}`}
            >
              {s.title}
            </div>
            <div className={`text-[15px] ${s.dark ? 'text-on-dark-muted' : 'text-muted'}`}>
              {s.desc}
            </div>
            <div
              className={`mt-auto pt-2 text-sm font-semibold ${
                s.dark ? 'text-brass-light' : 'text-ink'
              }`}
            >
              {s.link}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
