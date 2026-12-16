/**
 * GA4 / 事件追蹤佔位模組
 * - 只追蹤匿名互動（預約點擊、WhatsApp 點擊、文章閱讀／分享點擊）
 * - 嚴禁上載或收集任何個人病歷或敏感醫療資料
 */

export type AnalyticsEventName =
  | 'booking_cta_click'
  | 'whatsapp_click'
  | 'article_card_click'
  | 'article_share_click'
  | 'condition_card_click';

export interface AnalyticsParams {
  location?: string;
  label?: string;
  target_path?: string;
  category?: string;
}

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrName: string | Date,
      params?: Record<string, unknown>,
    ) => void;
    dataLayer?: unknown[];
  }
}

export const GA4_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID || '[GA4_ID_待確認]';

export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsParams = {},
): void {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      ...params,
      page_path: window.location.pathname,
    });
  }
}
