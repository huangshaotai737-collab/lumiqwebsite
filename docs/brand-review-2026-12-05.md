# 品牌修改本機核驗版

本次依使用者與品牌方溝通內容實作，基於 `main` 的 `54b3205276447a7c9ef10393a9c888433e202730`，工作分支為 `codex/brand-review-20261205`。僅本機預覽，未推送 GitHub、未部署 Vercel、未寫入正式 CMS 或資料庫。

## 本機入口

- [方案總表](http://127.0.0.1:4315/zh-hant/plans#plans-overview)
- [關於我們及新宣傳片](http://127.0.0.1:4315/zh-hant/about)
- [產品陣容](http://127.0.0.1:4315/zh-hant/products#lineup)
- [LUMIQ Friends](http://127.0.0.1:4315/zh-hant/products/friends)
- [首頁商標與載入動畫](http://127.0.0.1:4315/zh-hant)

將路徑中的 `zh-hant` 換為 `en` 或 `ja` 可核驗英文與日文。

## 已實作內容

1. **商標**：使用素材包內核准版本的原生向量 PDF，裁去留白後輸出 SVG；導覽、頁尾、產品總覽、首頁載入動畫統一使用新商標。瀏覽器圖示直接裁取核准商標的 Q。保留原載入動效，首頁三款產品的視差開場程式未改。
2. **產品頁**：移除頂部「上市前預覽／供貨與配送資訊」公告。現有產品陣容、產品比較清單、產品下拉選單與頁尾產品入口加入 LUMIQ Friends，沒有新增頂級導覽欄目。既有六款切換共用原卡片動效，計數隨產品數量產生。原本已移除的導覽候補按鈕維持不顯示。
3. **Friends**：提供的橙色絨毛掛件照片去背後用於產品入口。品牌 Companions V2 頁面整合至站內 `/products/friends`，包含六位角色、六座島嶼、二十四處場景及七張 App 畫面。三語正文與圖片順序逐項比對原素材包，不使用 iframe 或外部跳轉。
4. **宣傳片**：依使用者確認，放在「關於我們」頂部介紹下方、正文上方；沿用品牌故事頁的影片元件與版型。原片只移動 MP4 索引以便串流，不重新壓縮。原品牌故事影片仍保留。
5. **方案總表**：位於 LumiqOne／LumiqTablet／LumiqOla 三個子表的完整區域下方，保留原切換與子表。單一表格收納硬體售價、VIP 起價、月費、全年費用、試用、各方案完整功能、LumiqOne 包含內容，以及現有試用／付款說明。訂閱與權益直接重用子表資料；未提供的價格沒有自行補值。採用圓角、適合表格閱讀的字級、固定表頭與項目欄；手機可於表格內橫向滑動。

## 素材來源與處理

- 商標：`LUMIQ_Companions_OnePage_V2/Original_Materials/LUMIQ-LOGO-正確版.pdf`，與使用者提供的核准 JPG 核對。網站檔案為 `related/website/public/assets/brand/review-20261205/lumiq-logo.svg`。
- Companions：`LUMIQ_Companions_OnePage_V2_Source_and_Assets(1).zip`。原包 SHA-256：`6e01c3b55214a91545c41b77eae2bbff170a5e05507db56ef0acbc2d5cbc71b6`。已核對參考站的程式、資料、樣式與圖片；頁面包裝的差異為託管平台附加程式。
- 宣傳片：使用者提供的 `1d8558a5a4b974f68bb9caf80f9340f0.mp4`。原片 SHA-256：`456b7a977c84f65879292c12f070579ec73018b473b12d1ec2239c178b66ad4c`，96.2 秒、1280 × 720、25 fps、H.264／AAC；完整解碼檢查通過。網站檔案位於 `public/assets/story/review-20261205/`。
- 去背產品圖：以內建 `image_gen` 圖片編輯工具處理使用者提供的橙色掛件照片，輸出透明 WebP，網站檔案為 `public/assets/companions-20261205/friends-product.webp`。生成原檔留存於本機 `.codex/generated_images/01a13132-7aa0-7d01-8889-c18bbc65ccec/exec-b5729b20-0233-4f23-99e6-12d7dd313899.png`。

去背提示內容：

> Background extraction: remove only the beige stone background and cast shadow, including the stone visible through the carabiner, chain and ring holes. Keep the entire orange furry LUMIQ plush, gold carabiner, chains, ring, cream enamel star charm, orange leather LUMIQ STUDIO tag, eyes, mouth, paws, fur and gold button. Preserve geometry, colours, perspective, layout and lettering. Do not redesign or add anything. Keep the product uncropped with a small transparent margin and real alpha transparency.

## 核驗結果

- Production build 及 TypeScript 檢查通過；變更範圍 ESLint、內容來源清單核驗及 `git diff --check` 通過。
- 原單元測試：37 個檔案，264 項通過。
- 產品輪播：4 項既有 E2E 測試通過，包含桌面、320／390／430／767 px、六款循環切換、卡片動效與下方置中控制列。
- Chromium 151 與 WebKit 26.5：1440／390 px × 英文／繁中／日文，12 組情境核驗方案、Friends、關於我們與產品頁。涵蓋所有子表價格及權益一致性、原素材包正文與圖片一致性、影片播放／拖曳／音訊與控制列、產品切換與選單、頁面寬度及 JavaScript 錯誤。
- 上述首輪有一組 WebKit 390 px 日文影片在 5 秒內未推進播放時間；未修改或放寬斷言，獨立重跑該組完整流程後通過。保留首輪與重跑記錄，不將此結果等同 iPhone 真機測試。
- 320／768 px 邊界檢查：總表、Friends、關於我們均無頁面橫向溢位；桌面及手機切換語言保留 Friends 路徑；品牌故事原影片路徑未變。
- 首頁載入：7 項行為皆完成核驗，涵蓋快取、串流、延遲、失敗重試、減少動態效果、停用 JavaScript 與其他路由。延遲測試原本固定等待兩次圖片解碼，核准 SVG 現同時供導覽及頁尾使用，實際有五次；修正測試的次數假設後，單獨重跑通過，未改動載入門檻。
- 新載入商標於 Chromium／WebKit 的 1440／390 px 截圖核對；12 個動畫分片涵蓋完整商標，無遺漏的不透明像素。

本機截圖、腳本與 JSON 報告保存在 `/Users/huangshaotai/Documents/outputs/lumiq-brand-review-20261205/`；原素材核驗在相鄰的 `lumiq-material-audit-20261205/`。測試使用本機隨站內容，未連接正式 Supabase。

## 已知提示及發布邊界

建置工具提示現有 Next.js 16.4.2 需要安全升級；重試後建置完成。本次為品牌內容與介面修改，未升級框架，正式發布前需另行處理。現有 middleware 慣例也有棄用提示。此記錄不代表正式支付、後台全功能或手機真機重新驗收。

本機重啟方式（於 `related/website/`）：

```sh
LUMIQ_NEXT_DIST_DIR=.next-review-20261205 LUMIQ_STATIC_IMAGES=1 NEXT_PUBLIC_SUPABASE_URL='' NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='' npm run build
LUMIQ_NEXT_DIST_DIR=.next-review-20261205 LUMIQ_STATIC_IMAGES=1 NEXT_PUBLIC_SUPABASE_URL='' NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='' npm run start -- --hostname 127.0.0.1 --port 4315
```
