import { SimpleComingPage } from '@/components/sections/SimpleComingPage';

export function AboutPage() {
  return (
    <SimpleComingPage
      path="/about/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '關於黃醫師' }]}
      title="關於黃歷恒中醫師"
      subtitle="香港註冊中醫師｜香港大學中醫學碩士（婦科）"
      summary="結合香港大學中醫訓練、南少林柔式正骨、上海曙光醫院實習、程派八卦掌及逾十年運動員經驗，從結構與整體氣血同步評估身體狀況。完整介紹頁面正在整理中，歡迎先致電或預約查詢。"
    />
  );
}
