import { SimpleComingPage } from '@/components/sections/SimpleComingPage';
import { siteConfig } from '@/content/site';

export function ContactPage() {
  return (
    <SimpleComingPage
      path="/contact/"
      breadcrumbItems={[{ label: '首頁', to: '/' }, { label: '預約・聯絡' }]}
      title="預約・聯絡"
      subtitle={`${siteConfig.clinic.name}（${siteConfig.clinic.district}）`}
      summary={`${siteConfig.clinic.address}。${siteConfig.clinic.hours}。首次求診建議帶備近期檢查報告、正在服用藥物清單及相關記錄。${siteConfig.disclaimers.emergency}`}
    />
  );
}
