import { SimpleComingPage } from '@/components/sections/SimpleComingPage';

export function InsomniaPage() {
  return (
    <SimpleComingPage
      path="/insomnia/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '失眠' }]}
      title="失眠（不寐）調理"
      subtitle="區分睡眠型態與日間功能"
      summary="難入睡、淺眠與早醒成因各有不同。診症時會綜合睡眠型態、日間精神及生活作息訂立調理方向。詳細指引正在整理中，歡迎預約查詢。"
    />
  );
}
