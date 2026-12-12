import { site } from '@/lib/site';

export function TopBar() {
  return (
    <div className="bg-ink-deep text-on-dark-muted text-[13px]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2.5">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={site.phoneHref} className="text-on-dark-muted no-underline hover:text-brass-light">
            {site.phoneDisplay}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-on-dark-muted no-underline hover:text-brass-light"
          >
            {site.email}
          </a>
        </div>
        <div>
          {site.locationShort} &middot; {site.serviceArea}
        </div>
      </div>
    </div>
  );
}
