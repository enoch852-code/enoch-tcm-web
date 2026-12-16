import { SimpleComingPage } from '@/components/sections/SimpleComingPage';

export function FertilityPage() {
  return (
    <SimpleComingPage
      path="/fertility/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '備孕・不孕' }]}
      title="備孕・不孕調理"
      subtitle="整理周期資料與雙方身體狀態"
      summary="備孕是兩個人的事。先整理月經、排卵及雙方既往檢查資料，釐清中醫體質調理及西醫檢查協作方向。本頁詳細內容正在整理中，歡迎預約面談。"
    />
  );
}
