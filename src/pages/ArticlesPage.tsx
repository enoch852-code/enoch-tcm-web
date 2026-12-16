import { SimpleComingPage } from '@/components/sections/SimpleComingPage';

export function ArticlesPage() {
  return (
    <SimpleComingPage
      path="/articles/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '文章' }]}
      title="診症手記與文章"
      subtitle="從日常問題出發的健康判斷整理"
      summary="文章分類系統及講座記錄正在整理上線，將陸續刊載痛症、婦科、備孕與失眠的判斷框架專文。"
    />
  );
}
