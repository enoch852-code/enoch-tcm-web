import { SimpleComingPage } from '@/components/sections/SimpleComingPage';

export function MethodPage() {
  return (
    <SimpleComingPage
      path="/method/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '診症方法' }]}
      title="診症方法"
      subtitle="先正骨，後通絡，再養氣血"
      summary="以「身體如城市」四步次序配合三層評估（筋骨動作負荷、經絡氣血、臟腑生活），按面診判斷靈活選用柔式正骨、理筋、針灸與中藥。詳細流程介紹正在整理中。"
    />
  );
}
