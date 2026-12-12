import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { articles } from '@/content/articles';

export function News() {
  return (
    <section id="news" className="mx-auto max-w-[1200px] px-6 py-26">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Latest news</Eyebrow>
          <SectionHeading>Market updates &amp; guides</SectionHeading>
        </div>
        <a href="/news/first-home-buyer-schemes-wa" className="font-semibold text-ink hover:text-brass-text">
          View all articles &rarr;
        </a>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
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
    </section>
  );
}
