import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

async function generateSitemap() {
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`找不到 SSR bundle：${ssrEntryPath}`);
  }

  const { getIndexableRoutes, getSiteUrl } = await import(
    pathToFileURL(ssrEntryPath).href
  );
  const siteUrl = getSiteUrl();
  const routes = getIndexableRoutes();
  const today = new Date().toISOString().slice(0, 10);

  const urlEntries = routes
    .map((route) => {
      const loc = `${siteUrl}${route.path}`;
      const lastmod = route.lastmod || today;
      const priority = route.path === '/' ? '1.0' : '0.8';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`[sitemap] 已生成 dist/sitemap.xml (${routes.length} 條已確認網址，根網址：${siteUrl})`);

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /404/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

generateSitemap().catch((err) => {
  console.error('[sitemap] 生成失敗：', err);
  process.exit(1);
});
