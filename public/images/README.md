# 圖片素材清單（Placeholder 規格與替換指引）

> 原則：只使用經同意之真人相、診所實景或手法示意相；**切勿使用圖庫假醫生相、前後對比圖或可識別病人相片**。

| 檔名 (`public/images/...`) | 用途位置 | 建議尺寸與比例 | 格式建議 | 內容建議 | 狀態 |
| --- | --- | --- | --- | --- | --- |
| `enoch-hero-portrait.webp` | 首頁 Hero 醫師專業相 | `800 × 1000 px` (4:5 直向) | WebP / JPG (< 150 KB) | 黃醫師自然專業半身相，背景簡潔柔和（白／暖米調） | [待提供] |
| `og-default.jpg` | 網站預設 Open Graph 分享圖 | `1200 × 630 px` (1.91:1 橫向) | JPG (< 200 KB) | 白底或暖米底配姓名、定位與網址 | [待提供] |
| `pain-assessment.webp` | 痛症頁評估／柔式正骨示意 | `960 × 640 px` (3:2 橫向) | WebP / JPG (< 150 KB) | 醫師示範關節活動評估或溫和觸診動作（經同意模型或診所實景） | [待提供] |
| `clinic-consultation.webp` | 駐診環境／問診空間（選用） | `960 × 640 px` (3:2 橫向) | WebP / JPG (< 150 KB) | 上環杞子中醫診所實際診室（待確認是否使用） | [待提供] |
| `about-lineage.webp` | 關於頁師承或講座實景 | `960 × 640 px` (3:2 橫向) | WebP / JPG (< 150 KB) | 講座分享或練功／臨床實景（經機構及當事人同意） | [待提供] |

## 替換方法

1. 將壓縮後圖片放入 `public/images/`，檔名對應上表（或於對應內容檔案更新 `src` 路徑）。
2. 於 `src/content/practitioner.ts` 或 `src/content/conditions.ts` 將圖片設定嘅 `status: 'placeholder'` 改為 `'ready'`（或將 `src` 設為實際路徑並設 `available: true`）。
3. 重新執行 `npm run build` 驗證圖片載入同靜態輸出。
