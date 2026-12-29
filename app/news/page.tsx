import type { Metadata } from 'next';
import { articles } from '@/content/articles';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'News & Guides | Laura in Finance',
  description:
    'Market updates, rate news and home loan guides from Laura Cayford, mortgage broker in Perth WA.',
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <Eyebrow>Latest news</Eyebrow>
      <SectionHeading>Market updates &amp; guides</SectionHeading>
      <p className="mt-4 max-w-[600px] text-[17px] text-muted">
        Practical guides and market updates to help you make smarter decisions about your home loan.
      </p>

      <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        {articles.map((a) => (
          <a
            key={a.slug}
            href={`/news/${a.slug}`}
            className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-card no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(28,43,41,.10)] motion-reduce:hover:translate-y-0"
          >
            <div className="flex aspect-[16/10] items-center justify-center bg-sand text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
              {a.category}
            </div>
            <div className="px-[26px] pt-6 pb-7">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
                {a.category}
              </div>
              <div className="mt-2.5 font-serif text-2xl leading-[1.2] text-ink">{a.title}</div>
              <div className="mt-2.5 text-[15px] text-muted">{a.summary}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
