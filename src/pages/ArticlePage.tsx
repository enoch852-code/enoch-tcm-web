import { useParams } from 'react-router-dom';
import { SimpleComingPage } from '@/components/sections/SimpleComingPage';
import { articles } from '@/content/articles';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <SimpleComingPage
      path={`/articles/${article.slug}/`}
      breadcrumbItems={[
        { label: '首頁', to: '/' },
        { label: '文章', to: '/articles/' },
        { label: article.title },
      ]}
      title={article.title}
      subtitle={`${article.author}｜${article.categoryLabel}`}
      summary={`${article.summary} 完整專文正在排版校對中，如有相關疑問歡迎預約面診評估。`}
    />
  );
}
