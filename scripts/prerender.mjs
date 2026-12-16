import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`找不到 build 輸出模板：${templatePath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`找不到 SSR bundle：${ssrEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { getPrerenderRoutes, renderRoute } = await import(
    pathToFileURL(ssrEntryPath).href
  );

  const routes = getPrerenderRoutes();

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
