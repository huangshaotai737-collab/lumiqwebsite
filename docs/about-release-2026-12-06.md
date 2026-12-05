# 關於我們正式頁與網站安全修補

使用者已確認本機「關於我們」樣例，並要求套用至正式頁、同步 GitHub 與部署 Vercel；後續補充要求修復 Next.js 安全提示。

## 頁面內容

- `/zh-hant/about` 使用核准樣例的完整文案、版面與原背景，包含「記得你，關心你，陪著你。」、宣傳片、初衷、四項理念、家庭日常、相連體驗與結尾。
- `/en/about`、`/ja/about` 同步對應內容與版型，影片、原有導航及產品入口沿用現有資源。
- 正式頁與樣例共用 `AboutContent`，避免版面分歧。`/about-sample` 仍只在本機開發模式開放，生產環境回傳 404。
- 新文案放入 `BrandAbout` 三語內容命名空間，加入既有 CMS 欄位清單與兩站共用合約；頁面標題及搜尋描述一併更新。歷史快照與資料庫不重寫，既有獨立後臺不在本次部署範圍。

## 安全修補

- 網站 `next`、`eslint-config-next` 從 16.4.2 升級至 16.4.5，保留原 React 19.2.7 與 Webpack 建置方式。
- 官方公告將本次掃描命中的 Next.js 問題修復於 16.4.5，例如 [GHSA-mfr8-8qww-v76h](https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h)。原升級指令無法取得安全更新資料後，依官方公告選擇同系列修補版本並核對 npm 稽核結果。
- 同時更新稽核命中的開發工具依賴；Vitest 與 coverage-v8 為 4.1.12，更新鎖定檔內相容的 cross-spawn、TypeScript ESLint、Vite 依賴。沒有強制跨越應用框架主版本。
- 網站完整 `npm audit`：修補前 13 項，修補後 **0 項已知漏洞**。此結果是本次網站依賴掃描，並非對整個系統的安全保證。
- 本機 4316 開發服務已以 Next.js 16.4.5 重啟。獨立後臺的框架版本不屬於本次網站升級。

## 已完成核驗

- 正式建置、完整 TypeScript、三語鍵值、內容欄位生成與合約同步通過。
- 37 個測試檔、264 項單元測試通過。內容衛生測試原先將核准產品 LumiqPrint 列為禁用名稱，已修正這項過時斷言，仍檢查已停用的 LumiqPal／LumiqKobi。
- 全站 ESLint 無錯誤，保留 4 條既有警告；middleware 慣例的棄用提示仍存在，不影響本次建置。
- Chromium：三語 × 1440／390／320 px，9 組完整介紹、SEO、文字與頁面寬度、影片比例／播放／控制列、產品入口與 JavaScript 錯誤檢查通過；生產樣例路由 404 通過。繁中桌面與手機全頁截圖已人工核對。
- 三語 × 1440／390 px 共 48 項既有方案／購物車回歸檢查通過：LumiqOne → LumiqOrb → LumiqPrint 順序、Orb USD 289、八個 VIP 價格儲存格留白、原訂閱月費與年費、兩件 Orb 合計 USD 578。

證據保存在 `/Users/huangshaotai/Documents/outputs/lumiq-about-release-20261206/`。本機生產核驗站為 `http://127.0.0.1:4318/zh-hant/about`；本機樣例仍可從 4316 開啟。

## 影片首次點擊補充修復

首輪線上檢查在英文／日文 320 px 偶發播放未啟動。獨立診斷確認：HTML 已顯示、影片資源已就緒，但首次點擊發生在 React 掛上事件處理前；再次點擊可正常播放。已使播放按鈕在客戶端就緒前維持停用，避免首次點擊被忽略，沒有更動影片或樣例版面。

修復後重新通過正式建置、264 項單元測試及三語 × 三種寬度完整檢查；另以刻意延後 JavaScript 的方式驗證「關於我們」與「品牌故事」的按鈕就緒狀態及一次點擊播放，並確認 `#brand-film` 靜音自動播放仍正常。原失敗、診斷及重驗記錄均保留。

## 已發布與線上核驗

正式「關於我們」已發布：[繁中](https://lumiq-parallax-collab-public.vercel.app/zh-hant/about) · [English](https://lumiq-parallax-collab-public.vercel.app/en/about) · [日本語](https://lumiq-parallax-collab-public.vercel.app/ja/about)。

- Vercel 專案：`lumiq-parallax-collab-public`（`prj_zO810xMFZdV1iMq4v3fYFZG9i0Nf`），團隊 `team_DC7oN1DCAY8xx5gvn9NwUCLr`。
- 最終生產部署：`dpl_6zGWzHFpafzF7gk2vDAM5VLMT7MF`，狀態 **READY**，公開網域別名已指向本次部署，無別名錯誤。Vercel 建置採用 Node 24 與 Next.js 16.4.5。
- 應用程式來源提交：`1fbca35690f2b62dc82f1b5ac0c0c1be776c6db4`，已同步至 [codex/brand-review-20261205](https://github.com/huangshaotai737-collab/lumiqwebsite/tree/codex/brand-review-20261205)。後續發布紀錄提交只修改文件，沒有改動已驗收的應用程式。
- [完整來源包](https://github.com/huangshaotai737-collab/lumiqwebsite/releases/tag/delivery-about-security-final-20261206)：`lumiq-frontend-admin-1fbca35690f2.tar.gz`，包含真實 Git LFS 素材；SHA-256 為 `0f73e4eb48545ef0cdff8b831c952be765915efc5edab36045359adb1dd6e9f6`。部署先驗證來源包與鎖定檔，再安裝依賴及建置。
- 最終公開站三語 × 1440／390／320 px 的 9 組檢查全部通過：文案、SEO、無橫向溢出／文字裁切、影片播放與控制列、產品連結及瀏覽器錯誤；樣例路由生產 404 亦通過。
- 最終公開站另通過 3 項影片就緒檢查：刻意延遲腳本時，「關於我們」及「品牌故事」按鈕會等待互動準備完成，首次點擊即可播放；`#brand-film` 靜音自動播放仍正常。
- 既有方案與購物車 48 項線上回歸已在首輪發布通過；最終補充提交只修正共用影片播放按鈕，未改動方案、價格或購物車。

最終部署與線上證據位於 `outputs/lumiq-about-release-20261206/final/`（工作區 Documents 目錄），包括 `deployment-ready.json`、`build-success.json`、`online/results.json`、三語截圖及 `video-ready-online.json`。已人工核對最終繁中桌面全頁截圖。

本次更新的是上述公開 Vercel 專案；`www.lumiq.studio` 仍由品牌方既有對接方部署。
