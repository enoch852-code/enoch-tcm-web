import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from '@/app/App';
import { articles } from '@/content/articles';
import { siteConfig } from '@/content/site';
import { getSEOMetaForPath, serializeHeadTags } from '@/lib/seo';
import { getNormalizedBasePath, withBasePath } from '@/lib/utils';

export interface PrerenderRouteEntry {
  path: string;
  lastmod?: string;
}

// 供靜態路由預渲染（全部頁面均生成乾淨 HTML）
export function getPrerenderRoutes(): PrerenderRouteEntry[] {
  const staticRoutes: PrerenderRouteEntry[] = [
    { path: '/' },
    { path: '/about/' },
    { path: '/pain/' },
    { path: '/gynaecology/' },
    { path: '/fertility/' },
    { path: '/insomnia/' },
    { path: '/method/' },
    { path: '/articles/' },
    { path: '/contact/' },
  ];

  const articleRoutes: PrerenderRouteEntry[] = articles.map((item) => ({
    path: `/articles/${item.slug}/`,
    lastmod: item.updatedAt,
  }));

  return [...staticRoutes, ...articleRoutes];
}

// 未完成頁面已設 noindex 並移出 sitemap；確認展開其餘頁面後再補回
export function getIndexableRoutes(): PrerenderRouteEntry[] {
  return [{ path: '/' }, { path: '/pain/' }];
}

export function getSiteUrl(): string {
  return siteConfig.siteUrl;
}

export function renderRoute(url: string): {
  html: string;
  headTags: string;
} {
  const basePath = getNormalizedBasePath();
  const routerBasename = basePath === '/' ? '/' : basePath.replace(/\/$/, '');
  const fullLocation = withBasePath(url);

  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={routerBasename} location={fullLocation}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  const meta = getSEOMetaForPath(url);
  const headTags = serializeHeadTags(meta);

  return { html, headTags };
}
