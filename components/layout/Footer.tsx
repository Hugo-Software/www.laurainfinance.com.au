import { site } from '@/lib/site';

const financeLinks = [
  { label: 'Home loans', href: '/services/home-loans' },
  { label: 'Investment loans', href: '/services/investment-loans' },
  { label: 'Construction loans', href: '/services/construction-loans' },
  { label: 'Refinancing', href: '/services/refinancing' },
  { label: 'Commercial finance', href: '/services/commercial-finance' },
];

const exploreLinks = [
  { label: 'Calculators', href: '/calculators' },
  { label: 'About Laura', href: '/#about' },
  { label: 'Testimonials', href: '/#reviews' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/#contact' },
];

const locationLinks = [
  { label: 'Perth', href: '/mortgage-broker/perth' },
  { label: 'Joondalup', href: '/mortgage-broker/joondalup' },
  { label: 'Fremantle', href: '/mortgage-broker/fremantle' },
  { label: 'Rockingham', href: '/mortgage-broker/rockingham' },
  { label: 'Mandurah', href: '/mortgage-broker/mandurah' },
  { label: 'Albany', href: '/mortgage-broker/albany' },
  { label: 'Bunbury', href: '/mortgage-broker/bunbury' },
];

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-ink-deep text-on-dark-muted">
      <div className="mx-auto max-w-[1200px] px-6 pt-[72px] pb-10">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          {/* Brand */}
          <div className="min-w-0 flex-1 basis-[280px]">
            <div className="font-serif text-[32px] leading-none text-on-dark">
              Laura <span className="italic text-brass-light">in</span> Finance
            </div>
            <p className="mt-4 max-w-[320px] text-[15px]">
              {site.person}, {site.role}. Stress-free lending advice for Perth and all of Western
              Australia.
            </p>
          </div>

          {/* Link columns */}
          <div className="flex flex-wrap gap-x-16 gap-y-10 text-[15px]">
            <div className="flex flex-col gap-2.5">
              <div className="font-bold text-on-dark">Finance</div>
              {financeLinks.map((l) => (
                <a key={l.label} href={l.href} className="text-on-dark-muted no-underline hover:text-brass-light">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="font-bold text-on-dark">Explore</div>
              {exploreLinks.map((l) => (
                <a key={l.label} href={l.href} className="text-on-dark-muted no-underline hover:text-brass-light">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="font-bold text-on-dark">Areas</div>
              {locationLinks.map((l) => (
                <a key={l.label} href={l.href} className="text-on-dark-muted no-underline hover:text-brass-light">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="font-bold text-on-dark">Contact</div>
              <a href={site.phoneHref} className="text-on-dark-muted no-underline hover:text-brass-light">
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="text-on-dark-muted no-underline hover:text-brass-light"
              >
                {site.email}
              </a>
              <a href={site.social.facebook} className="text-on-dark-muted no-underline hover:text-brass-light">
                Facebook
              </a>
              <a href={site.social.instagram} className="text-on-dark-muted no-underline hover:text-brass-light">
                Instagram
              </a>
              <a href={site.social.linkedin} className="text-on-dark-muted no-underline hover:text-brass-light">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-14 flex flex-col gap-2.5 border-t border-[#2E3F3C] pt-6 text-[13px] text-[#A9B5B2]">
          <p className="m-0">
            {site.person} is a Credit Representative ({site.creditRep.crNumber}) of {site.creditRep.licensee}, Australian Credit Licence {site.creditRep.acl}.
          </p>
          <p className="m-0">
            The information on this website is general in nature and doesn&apos;t take into account
            your personal objectives, financial situation or needs. Please seek personalised advice
            before acting on it.
          </p>
          <p className="m-0">
            &copy; {year} {site.name} &middot;{' '}
            <a href="/privacy" className="text-[#A9B5B2] hover:text-brass-light">
              Privacy policy
            </a>{' '}
            &middot;{' '}
            <a href="/credit-guide" className="text-[#A9B5B2] hover:text-brass-light">
              Credit guide
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
