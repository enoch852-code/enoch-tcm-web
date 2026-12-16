import { useEffect } from 'react';
import { articles } from '@/content/articles';
import { faqByCondition } from '@/content/faq';
import { practitioner } from '@/content/practitioner';
import { siteConfig } from '@/content/site';

export interface PageSEOMeta {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
  jsonLd?: Array<Record<string, unknown>>;
}

const DEFAULT_OG_IMAGE = `${siteConfig.siteUrl}/images/og-default.jpg`;

export function buildPractitionerPersonSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${practitioner.nameZh} (${practitioner.nameEn})`,
    jobTitle: '香港註冊中醫師',
    url: `${siteConfig.siteUrl}/`,
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: '香港大學',
      },
    ],
    knowsAbout: [
      '痛症與運動損傷',
      '柔式正骨',
      '理筋調氣',
      '中醫婦科',
      '備孕調理',
      '失眠（不寐）',
    ],
  };
}

export function buildClinicSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: `${siteConfig.clinic.name}（${siteConfig.clinic.district}）— ${practitioner.nameZh}`,
    url: `${siteConfig.siteUrl}/`,
    medicalSpecialty: 'TraditionalChineseMedicine',
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.clinic.district,
      addressRegion: 'Hong Kong',
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

export function buildFAQSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export const routeSEOMap: Record<string, PageSEOMeta> = {
  '/': {
    path: '/',
    title: '黃歷恒中醫師 Enoch Wong｜先正骨，後通絡，再養氣血',
    description:
      '黃歷恒中醫師（香港註冊中醫師，港大中醫學碩士）。專注痛症與運動損傷、婦科、備孕不孕與失眠，以柔式正骨、理筋調氣配合針灸中藥，先判斷根源，再決定治療。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: false,
    jsonLd: [buildPractitionerPersonSchema(), buildClinicSchema()],
  },
  '/pain/': {
    path: '/pain/',
    title: '痛症與運動損傷｜柔式正骨・理筋調氣｜黃歷恒中醫師',
    description:
      '黃歷恒中醫師處理痛症與運動損傷，以柔式正骨、理筋調氣配合針灸中藥，從筋骨結構、動作負荷、經絡氣血到內因逐層判斷，重視功能恢復。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: false,
    jsonLd: [
      buildBreadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '痛症與運動損傷', path: '/pain/' },
      ]),
      ...(buildFAQSchema(faqByCondition.pain)
        ? [buildFAQSchema(faqByCondition.pain)!]
        : []),
    ],
  },
  '/gynaecology/': {
    path: '/gynaecology/',
    title: '婦科調理｜黃歷恒中醫師',
    description: '黃歷恒中醫師婦科調理：按月經周期記錄與階段檢討調整身體節奏。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/fertility/': {
    path: '/fertility/',
    title: '備孕・不孕調理｜黃歷恒中醫師',
    description: '黃歷恒中醫師備孕調理：先整理周期與雙方檢查資料，再訂立調理方向。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/insomnia/': {
    path: '/insomnia/',
    title: '失眠（不寐）調理｜黃歷恒中醫師',
    description: '黃歷恒中醫師失眠調理：區分入睡困難、淺眠與早醒型態，配合日間功能檢討。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/method/': {
    path: '/method/',
    title: '診症方法｜黃歷恒中醫師',
    description: '先正骨，後通絡，再養氣血：「身體如城市」四步次序與三層判斷框架。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/about/': {
    path: '/about/',
    title: '關於黃歷恒中醫師｜師承與資歷',
    description: '認識黃歷恒中醫師的學術背景、南少林柔式正骨師承與運動訓練理解。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/articles/': {
    path: '/articles/',
    title: '診症手記與文章｜黃歷恒中醫師',
    description: '從日常問題出發的中醫判斷框架文章。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
  '/contact/': {
    path: '/contact/',
    title: '預約・聯絡｜黃歷恒中醫師',
    description: '上環駐診資料、預約查詢與首次求診準備。',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  },
};

export function getSEOMetaForPath(pathname: string): PageSEOMeta {
  const normalized =
    pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;

  if (routeSEOMap[normalized]) {
    return routeSEOMap[normalized];
  }

  const articleMatch = normalized.match(/^\/articles\/([^/]+)\/$/);
  if (articleMatch) {
    const slug = articleMatch[1];
    const article = articles.find((item) => item.slug === slug);
    if (article) {
      return {
        path: `/articles/${article.slug}/`,
        title: `${article.title}｜黃歷恒中醫師`,
        description: article.summary,
        ogType: 'article',
        ogImage: DEFAULT_OG_IMAGE,
        noindex: true,
      };
    }
  }

  return {
    path: normalized,
    title: '找不到頁面｜黃歷恒中醫師 Enoch Wong',
    description: siteConfig.metaDescription,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    noindex: true,
  };
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function serializeHeadTags(meta: PageSEOMeta): string {
  const canonicalUrl = `${siteConfig.siteUrl}${meta.path}`;
  const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;

  const lines = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex, nofollow" />`
      : `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    `<meta property="og:locale" content="zh_HK" />`,
    `<meta property="og:type" content="${meta.ogType || 'website'}" />`,
    `<meta property="og:site_name" content="${escapeAttr(siteConfig.siteName)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  ];

  if (!meta.noindex && meta.jsonLd && meta.jsonLd.length > 0) {
    for (const schema of meta.jsonLd) {
      lines.push(
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
      );
    }
  }

  return lines.join('\n    ');
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSEO(meta: PageSEOMeta): void {
  useEffect(() => {
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', `${siteConfig.siteUrl}${meta.path}`);
    upsertMeta('property', 'og:type', meta.ogType || 'website');
    upsertMeta('property', 'og:image', meta.ogImage || DEFAULT_OG_IMAGE);

    const robotsEl = document.head.querySelector('meta[name="robots"]');
    let canonicalEl = document.head.querySelector('link[rel="canonical"]');

    if (meta.noindex) {
      upsertMeta('name', 'robots', 'noindex, nofollow');
      if (canonicalEl) canonicalEl.remove();
    } else {
      if (robotsEl) robotsEl.remove();
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', `${siteConfig.siteUrl}${meta.path}`);
    }

    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    if (!meta.noindex && meta.jsonLd && meta.jsonLd.length > 0) {
      for (const schema of meta.jsonLd) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    }
  }, [meta]);
}
