import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ArticleItem } from '@/content/articles';
import { trackEvent } from '@/lib/analytics';
import { formatDateDot } from '@/lib/utils';

export interface ArticleCardProps {
  article: ArticleItem;
  location: string;
}

const categoryEnglishMap: Record<ArticleItem['category'], string> = {
  pain: 'PAIN & SPORTS',
  gynaecology: 'GYNAECOLOGY',
  fertility: 'FERTILITY',
  insomnia: 'INSOMNIA',
  method: 'METHOD',
};

export function ArticleCard({ article, location }: ArticleCardProps) {
  return (
    <article className="group flex flex-col justify-between border-t border-border pt-5 transition-colors hover:border-gold">
      <Link
        to={`/articles/${article.slug}/`}
        onClick={() =>
          trackEvent('article_card_click', {
            location,
            label: article.title,
            category: article.category,
            target_path: `/articles/${article.slug}/`,
          })
        }
        className="flex h-full flex-col justify-between"
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">
            {categoryEnglishMap[article.category]} · {article.categoryLabel}
          </p>

          <h3 className="mt-3 font-serif text-[19px] font-semibold leading-[1.45] text-ink transition-colors group-hover:text-goji">
            {article.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-[15.5px] leading-[1.75] text-ink-muted">
            {article.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-3.5 text-xs tracking-[0.14em] text-ink-soft">
          <time dateTime={article.updatedAt}>{formatDateDot(article.updatedAt)}</time>
          <span className="inline-flex items-center gap-1 font-medium text-ink-muted transition-colors group-hover:text-goji">
            閱讀
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
