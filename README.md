# 黃歷恒中醫師個人專業網站（enochwongtcm.com）

## 1. 項目簡介

專為香港註冊中醫師 **黃歷恒（Enoch Wong）** 建立嘅多頁面靜態預渲染（SSG Prerender）專業網站，技術棧為 **Vite + React + TypeScript + Tailwind CSS**。  
目前已完成**首頁 `/`** 同**痛症與運動損傷頁 `/pain/`**（「白、靜、準」對稱置中格局）；其餘未完成頁面暫設 `noindex, nofollow` 並移出 `sitemap.xml`，確認設計及口吻方向後再按同一系統展開。

- **GitHub Repository**：<https://github.com/enoch852-code/enoch-tcm-web>
- **GitHub Pages 預覽網址**：<https://enoch852-code.github.io/enoch-tcm-web/>
- **將來正式域名**：`enochwongtcm.com`

---

## 2. 本地運行指令

```bash
# 安裝依賴
npm install

# 本地開發伺服器（注意：開發預覽路徑為 http://localhost:5173/enoch-tcm-web/）
npm run dev

# TypeScript 檢查＋Vite 打包＋SSG 預渲染全部靜態頁面＋生成 sitemap.xml
npm run build

# 預覽建置後靜態輸出
npm run preview
```

---

## 3. 項目結構與內容檔案位置

```text
.github/workflows/deploy.yml  每次 push 至 main 自動建置並部署 dist/ 到 GitHub Pages
index.html                    HTML 根模板（lang="zh-Hant-HK"、Noto Serif / Sans TC）
vite.config.ts                Vite 設定（支援 VITE_BASE_PATH 切換子路徑或根目錄）
public/
  images/README.md            相片規格與替換清單
  _redirects                  舊 WordPress 網址 301 轉址設定
scripts/
  prerender.mjs               預先渲染每個路由成獨立靜態 index.html（直接開啟與重新整理唔會 404）
  generate-sitemap.mjs        生成 dist/sitemap.xml 與 dist/robots.txt
  wp-redirects.json           舊 WordPress 網址轉址參考表
src/
  content/                    所有網站文案與資料（改內容唔使改 component）
    site.ts                   站名、主導航、診所地點／時段、免責聲明
    practitioner.ts           理念句、「身體如城市」四步、簡介、資格清單
    conditions.ts             四大範疇摘要＋痛症頁詳細內容
    articles.ts               文章分類及示範文章資料
    faq.ts                    常見問題（自動產生 FAQPage JSON-LD）
  lib/
    seo.ts                    每頁 title / meta / canonical / noindex / JSON-LD
    analytics.ts              GA4 點擊事件佔位（唔收集病歷）
  styles/globals.css            「白、靜、準」CSS 變量與字體層級
```

---

## 4. Placeholder 清單位置

所有待黃醫師最後確認嘅項目（不顯示於公開訪客畫面）集中記錄於以下位置：

1. **相片規格與檔案位置**：[`public/images/README.md`](./public/images/README.md)（醫師半身相、痛症評估示意相、OG 分享圖）。
2. **文案與資料 `TODO(黃醫師確認)` 標記**：
   - [`src/content/site.ts`](./src/content/site.ts)：上環駐診具體地址、應診日子及時段、`+852` WhatsApp／電話及預約連結。
   - [`src/content/practitioner.ts`](./src/content/practitioner.ts)：註冊編號、華夏書院講師現況、臧舒秀醫師師承稱謂寫法核實、運動員項目水平、講座公開機構授權，以及 `heroPortrait.status` 改為 `'ready'`。
   - [`src/content/conditions.ts`](./src/content/conditions.ts)：痛症常見求診情況與紅旗轉介清單增刪、`assessmentImage.status` 改為 `'ready'`。
   - [`src/content/articles.ts`](./src/content/articles.ts)：文章詳盡內文與其餘題目。
3. **未展開頁面清單**（[`src/lib/seo.ts`](./src/lib/seo.ts)、[`src/entry-server.tsx`](./src/entry-server.tsx)）：待完成 `/gynaecology/`、`/fertility/`、`/insomnia/`、`/method/`、`/about/`、`/articles/`、`/contact/` 後，移除 `noindex` 並加入 `getIndexableRoutes()`。

---

## 5. 將來切換自訂域名 `enochwongtcm.com` 改回 `base: '/'` 方法

目前為配合 GitHub Pages 子路徑預覽，預設 `base` 為 `/enoch-tcm-web/`。將來綁定自訂域名 `https://enochwongtcm.com` 時，只需以下三步：

1. **新增 CNAME 檔**：建立 `public/CNAME`，內容只寫一行 `enochwongtcm.com`（建置時會自動複製入 `dist/CNAME`）。
2. **更改 Workflow 環境變量**：打開 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)，將 `build` step 嘅環境變量改為：
   ```yaml
   env:
     VITE_BASE_PATH: /
     VITE_SITE_ORIGIN: https://enochwongtcm.com
   ```
3. **更新預設值（可選，方便本地建置一致）**：將 [`vite.config.ts`](./vite.config.ts) 入面 `const basePath = process.env.VITE_BASE_PATH || '/enoch-tcm-web/';` 改為 `'/'`。

改完 push 去 `main` 後，所有資源路徑、React Router `basename`、SSG 靜態連結、canonical URL、`sitemap.xml` 及 `robots.txt` 會自動切換至根路徑 `/` 與 `https://enochwongtcm.com/`。
