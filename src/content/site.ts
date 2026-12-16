import { getNormalizedBasePath } from '@/lib/utils';

export interface NavItem {
  label: string;
  to: string;
}

export interface ClinicInfo {
  name: string;
  district: string;
  address: string;
  hours: string;
  whatsappHref: string;
  bookingHref: string;
}

export interface SiteConfig {
  siteName: string;
  siteNameEn: string;
  practitionerTitle: string;
  domain: string;
  basePath: string;
  siteUrl: string;
  locale: string;
  shortPositioning: string;
  metaDescription: string;
  navItems: NavItem[];
  ctaNav: {
    label: string;
    to: string;
  };
  clinic: ClinicInfo;
  disclaimers: {
    footer: string;
    emergency: string;
  };
  copyrightName: string;
}

const basePath = getNormalizedBasePath();
const siteOrigin =
  import.meta.env.VITE_SITE_ORIGIN ||
  (basePath === '/'
    ? 'https://enochwongtcm.com'
    : 'https://enoch852-code.github.io');
const computedSiteUrl = `${siteOrigin.replace(/\/$/, '')}${
  basePath === '/' ? '' : basePath.replace(/\/$/, '')
}`;

// TODO(黃醫師確認): 補回上環具體地址、應診時段、+852 WhatsApp 連結與網上預約網址
export const siteConfig: SiteConfig = {
  siteName: '黃歷恒中醫師',
  siteNameEn: 'ENOCH WONG TCM',
  practitionerTitle: '香港註冊中醫師｜香港大學中醫學碩士（婦科）',
  domain: 'enochwongtcm.com',
  basePath,
  siteUrl: computedSiteUrl,
  locale: 'zh-Hant-HK',
  shortPositioning:
    '黃歷恒中醫師｜痛症・運動損傷・婦科・備孕不孕・失眠。先正骨，後通絡，再養氣血。',
  metaDescription:
    '黃歷恒中醫師（香港註冊中醫師，港大中醫學碩士）。專注痛症與運動損傷、婦科、備孕不孕與失眠，以柔式正骨、理筋調氣配合針灸中藥，先判斷根源，再決定治療。',
  // 簡化導航：痛症｜婦科｜備孕・不孕｜失眠｜方法｜文章｜關於
  navItems: [
    { label: '痛症', to: '/pain/' },
    { label: '婦科', to: '/gynaecology/' },
    { label: '備孕・不孕', to: '/fertility/' },
    { label: '失眠', to: '/insomnia/' },
    { label: '方法', to: '/method/' },
    { label: '文章', to: '/articles/' },
    { label: '關於', to: '/about/' },
  ],
  ctaNav: {
    label: '預約',
    to: '/contact/',
  },
  clinic: {
    name: '杞子中醫診所',
    district: '上環',
    address: '上環駐診（預約時提供詳細地址及交通指引）',
    hours: '敬請預約查詢應診時段',
    whatsappHref: '/contact/',
    bookingHref: '/contact/',
  },
  disclaimers: {
    footer:
      '本網站提供健康教育資訊，不代替註冊中醫師或西醫面診診斷；如遇急症請即時求醫。',
    emergency:
      '網站及即時訊息不處理急症，亦不作網上診斷或處方；出現急性創傷、劇痛、進行性麻痺或異常出血請即時求醫。',
  },
  copyrightName: '黃歷恒中醫師 Enoch Wong',
};
