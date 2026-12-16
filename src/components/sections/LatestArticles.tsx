import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getLatestArticles } from '@/content/articles';

export function LatestArticles() {
  const latest = getLatestArticles(4);

  return (
    <section
      aria-labelledby="latest-articles-heading"
      className="bg-canvas py-16 md:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            headingId="latest-articles-heading"
            eyebrow="CLINICAL NOTES"
            title="診症手記與文章"
            align="left"
          />
          <Link
            to="/articles/"
            className="inline-flex shrink-0 items-center gap-1.5 text-[15.5px] font-medium text-goji hover:text-goji-hover transition-colors"
          >
            <span>瀏覽全部文章</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 純文字編輯卡四欄，無空圖框 */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {latest.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              location="home_latest_articles"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
