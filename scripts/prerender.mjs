import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');
const redirectsPath = path.join(rootDir, 'scripts', 'wp-redirects.json');

function buildStaticRedirectHtml({ targetPath, canonicalUrl, isTargetIndexable }) {
  const safePath = targetPath.replace(/"/g, '&quot;');
  const safeCanonical = canonicalUrl.replace(/"/g, '&quot;');

  const seoTags = isTargetIndexable
    ? `<meta name="robots" content="noindex, follow" />\n    <link rel="canonical" href="${safeCanonical}" />`
    : `<meta name="robots" content="noindex, nofollow" />`;

  return `<!doctype html>
<html lang="zh-Hant-HK">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>頁面已遷移｜黃歷恒中醫師 Enoch Wong</title>
    ${seoTags}
    <meta http-equiv="refresh" content="0; url=${safePath}" />
    <script>
      window.location.replace(${JSON.stringify(targetPath)});
    </script>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Noto Sans TC', sans-serif; padding: 2.5rem 1.5rem; color: #211916; background: #ffffff; line-height: 1.8;">
    <p>此頁面已遷至新網址，若未自動跳轉請點擊：<a href="${safePath}" style="color: #7E3327; text-decoration: underline;">${safeCanonical}</a></p>
  </body>
</html>
`;
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`找不到 build 輸出模板：${templatePath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`找不到 SSR bundle：${ssrEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { getPrerenderRoutes, getIndexableRoutes, getSiteUrl, renderRoute } =
    await import(pathToFileURL(ssrEntryPath).href);

  const routes = getPrerenderRoutes();
  const indexableSet = new Set(getIndexableRoutes().map((r) => r.path));
  const siteUrl = getSiteUrl();

  for (const route of routes) {
    const { html, headTags } = renderRoute(route.path);
    const outputHtml = template
      .replace(
        /<!--head-tags-->[\s\S]*?<!--\/head-tags-->/,
        `<!--head-tags-->\n    ${headTags}\n    <!--/head-tags-->`,
      )
      .replace('<!--app-html-->', html);

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.replace(/^\/|\/$/g, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outputHtml, 'utf-8');
    console.log(`[prerender] ${route.path} -> ${path.relative(rootDir, outPath)}`);
  }

  // 生成舊 WordPress 網址靜態 Redirect 頁面（供 GitHub Pages 直接訪問）
  if (fs.existsSync(redirectsPath)) {
    const rawRedirects = JSON.parse(fs.readFileSync(redirectsPath, 'utf-8'));
    const rules = Array.isArray(rawRedirects.redirects)
      ? rawRedirects.redirects
      : [];
    const seenDirs = new Set();

    for (const rule of rules) {
      const slugDir = String(rule.from || '').replace(/^\/|\/$/g, '');
      if (!slugDir || seenDirs.has(slugDir)) continue;
      seenDirs.add(slugDir);

      const targetPath = rule.to.startsWith('/') ? rule.to : `/${rule.to}`;
      const canonicalUrl = `${siteUrl}${targetPath}`;
      const isTargetIndexable = indexableSet.has(targetPath);

      const outPath = path.join(distDir, slugDir, 'index.html');
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(
        outPath,
        buildStaticRedirectHtml({
          targetPath,
          canonicalUrl,
          isTargetIndexable,
        }),
        'utf-8',
      );
      console.log(
        `[redirect] /${slugDir}/ -> ${targetPath} (${path.relative(rootDir, outPath)})`,
      );
    }
  }

  // 生成 404.html
  const notFound = renderRoute('/404/');
  const notFoundHtml = template
    .replace(
      /<!--head-tags-->[\s\S]*?<!--\/head-tags-->/,
      `<!--head-tags-->\n    ${notFound.headTags}\n    <!--/head-tags-->`,
    )
    .replace('<!--app-html-->', notFound.html);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('[prerender] /404/ -> dist/404.html');
}

prerender().catch((err) => {
  console.error('[prerender] 失敗：', err);
  process.exit(1);
});
