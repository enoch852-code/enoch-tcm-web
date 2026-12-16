import { SimpleComingPage } from '@/components/sections/SimpleComingPage';

export function GynaecologyPage() {
  return (
    <SimpleComingPage
      path="/gynaecology/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '婦科' }]}
      title="婦科調理"
      subtitle="月經周期節奏與整體體質調理"
      summary="針對月經失調、痛經及經前不適，按月經周期記錄與階段檢討配合中藥及針灸調整身體節奏。本頁詳細指引正在編排中，如有查詢歡迎預約面診評估。"
    />
  );
}
