# 品牌修改本機核驗版

工作分支為 `codex/brand-review-20261205`。12 月 5–6 日的版本基於 `main` 的 `54b3205276447a7c9ef10393a9c888433e202730`，12 月 6 日的發布記錄見下方。12 月 7 日的修改僅供本機預覽。

## 2026-12-07 本機預覽與驗收

| 打開哪一頁 | 可以直接驗收的內容 |
| --- | --- |
| [首頁](http://127.0.0.1:4331/zh-hant) | 首屏、生活情境、「找到屬於你的 LUMIQ」、家庭場景、「用心設計」與影片區均有繁中、英文及日文版本。產品輪播加入六位角色同框的 Friends 卡。房間圖六個標註各連到對應的產品頁。影片移近中央，中央播放鍵與左下按鈕均可在頁內開片。從頁尾進「關於我們」會先看到主要介紹，影片由訪客開啟。 |
| [產品總覽](http://127.0.0.1:4331/zh-hant/products#lineup) | 手機產品選單首項是「全部產品」。總覽只保留一排產品名稱作切換，可用手指、滑鼠拖曳或觸控板橫滑。卡片部分露出時就能切換，選定後可進詳情。下方六列對照各款的適用對象和用途，品牌填入上市狀態後才顯示該欄。 |
| [Ola](http://127.0.0.1:4331/zh-hant/products/ola#ola-character-preview) · [Tablet](http://127.0.0.1:4331/zh-hant/products/tablet#product-introduction) | 兩頁均可從介紹直達功能與規格。Ola 先看完整機身，再點開投影、對話或個人形象。居家照片已調整比例。訪客可選照片或在支援的裝置拍照，並與兩款已有角色對照。Tablet 先顯示正面，點選經典故事、ImagiMe、Retale 或純淨體驗後才開演示。 |
| [OlaGo](http://127.0.0.1:4331/zh-hant/products/ola-go#olago-voice-note) · [Orb](http://127.0.0.1:4331/zh-hant/products/nest#orb-photo-frame) | OlaGo 可錄音、回聽、輸入文字筆記，切換角色在 Ola 或 OlaGo 的狀態，並試餵寵物。Orb 可加入及切換相框照片，自訂打卡項目、勾選並查看完成數。廚房裝置內顯示引導烹飪畫面。這些示範的個人輸入留在當前瀏覽器頁面。 |
| [會員專區](http://127.0.0.1:4331/zh-hant/members) · 購物車 | 訪客首次進入可選登入或註冊。真正過期的驗證連結才顯示過期提示。購物按鈕依可訂購品項切換「加入購物車」與「立即購買」。購物車內品項均可下單且幣別一致時才開放結帳，直接進入結帳頁也會看見產品名稱。 |

公開頁的標準網址、語言對照、分享網址、網站地圖與 robots 已指向展會物料上的 `https://www.lumiq.studio`。新文字、十二個素材位置與舊草稿相容。日文角色名已改為「キビ（Kibi）」。繁中五款產品卡依圖 14 填寫，英日文未附定稿的卡片短句與按鈕使用工作譯文。

**待品牌補件**　Ola 與 Tablet 的規格區先收錄已有資料。Ola、OlaGo、Tablet、Orb、Print 的完整硬體或成品規格與盒內清單，以及 Friends 商品包裝，待品牌逐款提供。訂閱價格、台日售價、上市地區與到貨通知去向、聯絡信箱、最終片源及其餘角色譯名仍待核定。照片生成角色、語音轉寫、照片動態效果與打卡獎勵規則也待確認。

**本機核驗**　網站正式版編譯、網站及後台型別檢查通過。網站 324 項單元測試、後台 179 項單元測試與 4 項邊界檢查通過。Chromium 桌機及手機尺寸共 34 項頁面測試通過，另以本機驗證服務測通有效驗證信、過期連結及會話失效。錄音使用模擬音源。購物車以可下單與暫不可下單兩種測試資料驗證，實際付款仍待開售後驗收。內容與素材資料庫測試共 62 項，測後已回滾。

## 2026-12-06 Vercel 發布

- [線上方案總表](https://lumiq-parallax-collab-public.vercel.app/zh-hant/plans#plans-overview)，對應專案 `lumiq-parallax-collab-public`，團隊 `team_DC7oN1DCAY8xx5gvn9NwUCLr`。
- 發布原始碼：`9b4f590c680d1730c85a836e80abbbf38b94e84c`。部署 `dpl_5RuwhUxT6Xi9wfhrwxiMrNgxfErf` 狀態 READY，兩個既有 Vercel 網域別名均已指向新版。
- [本次固定部署網址](https://lumiq-parallax-collab-public-mdc951xbo-cccircccle-s-projects.vercel.app/zh-hant/plans#plans-overview) · [GitHub 原始碼與素材包](https://github.com/huangshaotai737-collab/lumiqwebsite/releases/tag/delivery-brand-review-20261206)。來源包共 1,703 個檔案、714 個真實 LFS 素材；SHA-256 為 `6b1a8e3367e572935fd28e58862e51307e889a587db83cdbf589449f48ad45ce`，GitHub 上傳後摘要與雲端下載摘要均已核對。
- 沿用既有來源包部署方式，網站檔案解包至 Vercel 實際工作目錄。首輪因舊解包位置導致安裝找不到鎖定檔；修正後，生產編譯排除僅供本機使用的單元／E2E 測試檔及跨目錄測試 fixture，保留網站應用的 TypeScript 檢查。本機完整類型檢查與 264 項單元測試已通過；雲端應用編譯、類型檢查與 119 個靜態頁面生成均完成。
- 正式 Vercel 網址的三語 × 1440／390 px 六組、48 項總表與購物車檢查通過。涵蓋整欄對應、Orb USD 289、八格 VIP 留白、原有訂閱價格、產品頁價格及兩件合計 USD 578。
- 三語「關於我們」與 Friends 共六個頁面核驗通過：宣傳片可播放、時長 96.2 秒，Friends 圖片與新商標正常載入。18 個新素材的線上檔案均與來源 SHA-256 一致；核驗報告為 `online-verification/results.json` 與 `online-verification/media-results.json`。
- 本次沒有合併 GitHub main、部署獨立後臺、改動 CMS／資料庫或設定自有網域；`www.lumiq.studio` 由品牌方既有對接方部署。

完整來源清單、部署請求、解包與編譯設定、失敗及成功部署記錄與線上截圖保存在 `/Users/huangshaotai/Documents/outputs/lumiq-brand-release-20261206/`。之後重用部署方式時，以本目錄的 `create-deployment-production.json` 為準，更新來源提交、來源包與校驗值，不沿用舊的 `.vercel` 連結。

## 2026-12-06 品牌價格與欄位確認

- 依使用者確認，方案總表的 LumiqOrb 與 LumiqPrint 整欄對調；末三欄依序為 LumiqOne、LumiqOrb、LumiqPrint，產品名稱、說明與價格同步對應。
- LumiqOrb 建議售價由待公布更新為 USD 289，方案硬體卡片、總表、產品頁與購物車共用相同價格。內容相容處理只替換原本待公布的值，保留另行編輯過的價格與已存歷史快照。
- 保留「裝置 VIP 起價」列，八個價格儲存格全部留白，不以破折號或其他文字替代。一般售價與訂閱月費、年費維持原值。

核驗通過：production build、TypeScript、範圍內 ESLint、合約同步、內容來源清單及 264 項現有單元測試。Chromium 三語 × 1440／390 px 共六組、48 項檢查通過，涵蓋整欄對應、八格 VIP 留白、既有訂閱費用、Orb 硬體卡片／產品頁／購物車價格與兩件合計 USD 578。首輪腳本誤用通用產品頁選擇器，改為核對 Orb 實際售價元素後完整重跑通過。截圖與最終結果保存在 `/Users/huangshaotai/Documents/outputs/lumiq-pricing-review-20261206/`，彙整為 `results.json`。

## 2026-12-06 本機畫面回饋

- 「關於我們」影片下方取消重複的段落留白，影片至首段正文的實測間距由桌面約 305 px 調整為 48 px，390 px 手機版為 32 px。
- 產品輪播主卡片縮至寬螢幕上限 960 × 560 px；961–1200 px 較窄電腦版保留 620 px 高度，避免長文字被截斷。原字級、圖片比例、六款切換及手機自動高度版型保留。
- 方案總表按實際溢位情況顯示提示：欄位完整可見時為「上下滾動查看完整內容」與上下箭頭，窄螢幕則為「左右滑動比較所有方案」與左右箭頭。
- 移除方案頁、方案總表、產品比較列表、購物車、結帳／訂單頁中的固定「上市前預覽」「不會建立訂單或產生費用」等提示，以及產品頁與 FAQ 的上市前公告占位內容。產品消息頁及中繼資料同步清除舊上市預告用語。三語同步處理，沿用既有產品、價格、試用與取消訂閱規則；實際無法下單及儲存失敗等功能狀態仍據實顯示。
- 歷史 CMS 欄位及已存快照不重寫，顯示層只清除已辨識的舊公告，保留獨立編輯過的其他內容。

本輪核驗：production build、TypeScript、內容來源清單、合約同步及差異格式檢查通過；264 項單元測試、4 項既有輪播 E2E 通過。單元測試中舊 sitemap 數量斷言仍為 39，已更新為包含 Friends 三語頁的 42，並增加三個實際網址的確認。範圍內 ESLint 無錯誤，保留既有結帳內部導覽寫法的一條警告。

Chromium 核驗包括三語 × 六款產品 × 六種視窗寬度（390／1024／1200／1440／1710／1856 px），文字無裁切；三語 × 桌面／手機的影片間距與總表捲動正常；60 個公開頁面與頁面標題／描述未發現本次清除的舊上市提示；三語購物車加購、數量調整與結帳入口正常。取消訂閱後停止自動扣款的正常條款經人工核對保留，未作為舊公告刪除。本輪未重做真機或正式支付驗收。

截圖與核驗結果位於 `/Users/huangshaotai/Documents/outputs/lumiq-review-followup-20261206/`，最終彙整為 `verified-final.json`；預覽仍使用下列 4315 連接埠網址。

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

當次建置提示 Next.js 16.4.2 需要安全升級；後續已依使用者要求修補網站至 16.4.5，詳見 [關於我們正式頁與安全修補記錄](about-release-2026-12-06.md)。現有 middleware 慣例也有棄用提示。此記錄不代表正式支付、後台全功能或手機真機重新驗收。

本機重啟方式（於 `related/website/`）：

```sh
LUMIQ_NEXT_DIST_DIR=.next-review-20261205 LUMIQ_STATIC_IMAGES=1 NEXT_PUBLIC_SUPABASE_URL='' NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='' npm run build
LUMIQ_NEXT_DIST_DIR=.next-review-20261205 LUMIQ_STATIC_IMAGES=1 NEXT_PUBLIC_SUPABASE_URL='' NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='' npm run start -- --hostname 127.0.0.1 --port 4315
```
