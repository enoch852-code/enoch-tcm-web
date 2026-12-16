import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getLatestArticles } from '@/content/articles';
import { trackEvent } from '@/lib/analytics';
import { formatDateDot } from '@/lib/utils';

export function LatestArticles() {
  const latest = getLatestArticles(4);

  return (
    <section
      aria-labelledby="latest-articles-heading"
      className="bg-canvas py-16 md:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="latest-articles-heading"
          eyebrow="診症手記"
          title="最新文章"
          align="center"
        />

        {/* 四欄等寬卡片（低調圖位＋標題＋日期），對稱整齊 */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {latest.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link
                to={`/articles/${article.slug}/`}
                onClick={() =>
                  trackEvent('article_card_click', {
                    location: 'home_latest_articles',
                    label: article.title,
                    category: article.category,
                    target_path: `/articles/${article.slug}/`,
                  })
                }
                className="block"
              >
                <MediaPlaceholder
                  asset={{
                    src: '',
                    alt: article.title,
                    caption: article.coverCaption,
                    aspectRatio: '16/10',
                    status: 'placeholder',
                  }}
                />
                <p className="mt-4 text-xs tracking-[0.14em] text-ink-soft">
                  {formatDateDot(article.updatedAt)}
                </p>
                <h3 className="mt-2 text-[17.5px] font-semibold leading-snug text-ink group-hover:text-goji transition-colors">
                  {article.title}
                </h3>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/articles/"
            className="inline-flex items-center gap-1.5 text-[16px] font-medium text-goji hover:text-goji-hover transition-colors"
          >
            <span>瀏覽全部文章</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
