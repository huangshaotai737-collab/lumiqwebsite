# LumiQ R2 技術部署與驗收指南

2026-12-12 · 適用版本 `lumiq-r2-20261212` · 接收方自行部署

本版整合 12 月 10 日管理後臺、12 月 12 日內容編輯與訂單修正，以及團隊主分支的首頁影片輪播位置調整。官網、後臺與資料庫遷移請使用同一版。以下範例採用兩個 HTTPS 網域、一台 Linux 主機與一個 Supabase 專案，主機可按需要分開。

## 1. 取得並檢查程式包

從 [GitHub Release](https://github.com/huangshaotai737-collab/lumiqwebsite/releases/tag/lumiq-r2-20261212) 下載 `LumiQ-Frontend-Admin-R2-20261212.zip` 及同名 `.zip.sha256`。請選用手動上傳的完整 ZIP，內含 735 個已展開的 Git LFS 素材。GitHub 自動產生的 Source code 壓縮檔可能只有素材指標。

```bash
sha256sum -c LumiQ-Frontend-Admin-R2-20261212.zip.sha256
unzip LumiQ-Frontend-Admin-R2-20261212.zip
cd LumiQ-Frontend-Admin-R2-20261212
sha256sum -c SHA256SUMS.txt
```

macOS 可用 `shasum -a 256 -c`。以下操作以解壓後的根目錄為起點。若使用 Git，請切換到上述標籤，安裝 Git LFS 並執行 `git lfs pull`。

| 部分 | 目錄或服務 | 範例 |
| --- | --- | --- |
| 三語官網 | `related/website` | `https://www.example.com` → `127.0.0.1:4211` |
| 獨立管理後臺 | `related/admin` | `https://admin.example.com` → `127.0.0.1:4250` |
| 資料與驗證 | 同一個 Supabase 專案 | Auth、Postgres、Storage、REST、RPC |
| 共用定義和初始化工具 | `contracts`、`scripts` | 保留原有目錄結構 |

兩站都需要 Node.js 24 和 npm。只提供靜態檔案空間或 MySQL 無法直接運行。後臺另需安裝 FFmpeg 套件中的 `ffprobe`。用 `command -v ffprobe` 找到絕對路徑，並確認服務帳號能執行。

## 2. 先準備資料服務

**新專案**　建立 Supabase 專案，使用與本版測試相同的 PostgreSQL 17 環境。以有權限的部署帳號，按檔名時間順序套用 `supabase/migrations` 下全部 31 個 SQL 遷移。使用 Supabase CLI 的團隊可在已確認目標專案的終端執行以下命令。

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase migration list
supabase db push --dry-run
# 確認目標專案及待套用清單後再執行
supabase db push
```

**已有專案**　先在測試副本驗證，備份資料庫、Auth 與 Storage，暫停內容發布和業務寫入。比對已套用遷移，避免對正式庫執行重置、測試資料或重新初始化。若已完整套用至 `20261210090000_product_media_formats.sql` 且策略為 `site-editor-v6-20261207`，只需套用 `20261212090000_quick_edit_coverage.sql`。更早版本請依序補齊中間遷移。若現有策略較新或歷史不符，先比對差異。

用具權限的 SQL 控制台核對結果。

```sql
select active_version from private.content_validation_policy where singleton;
select id, public, file_size_limit from storage.buckets
where id in ('media-originals', 'media-releases');
```

預期策略為 `site-editor-v7-20261212`。兩個儲存桶均需存在，`public` 應為 `false`。確認儲存服務的全域上限。應用程式另限制圖片最大 20 MiB、影片最大 50 MiB，實際限制取各層最小值。

程式包提供內建內容和靜態素材。若要保留已發布內容、舊草稿、會員、歷史訂單與私有上傳檔案，需另外取得授權後移轉資料庫、使用者及兩個儲存桶的對應物件。切換網域不會自動搬移資料。

## 3. 設定網域、郵件與環境變數

將以下範例網址全部換成接收方的網域。來源網址包含協定，不能有路徑或結尾斜線。兩個網域需配置 DNS 和有效 HTTPS 憑證。

在 Supabase Auth 設定 Site URL 為官網 `https://www.example.com`。Redirect URLs 需涵蓋實際回呼和查詢參數，本版註冊與重設密碼會帶 `locale` 和 `next`。下列為已在隔離環境驗證的路徑格式，僅放行實際使用的主機。

```text
https://www.example.com/auth/callback
https://www.example.com/auth/callback?**
https://admin.example.com/auth/callback
https://admin.example.com/auth/callback?**
```

開啟電子郵件註冊與信箱確認，配置 Auth 的註冊和密碼重設郵件。員工邀請另外使用後臺 SMTP。兩種服務都要實際收信測試。

在兩個應用各自的環境變數管理介面設定下表項目，或在主機端從範本建立 `.env.local`。正式值請由接收方產生並保管，勿提交到 GitHub。範本與實際值分開，避免覆寫現有設定。

```bash
umask 077
for app in related/website related/admin; do
  test -e "$app/.env.local" || cp "$app/.env.example" "$app/.env.local"
done
```

| 變數 | 官網 | 管理後臺 |
| --- | --- | --- |
| `APP_ORIGIN` | `https://www.example.com` | `https://admin.example.com` |
| `ADMIN_ORIGIN` | `https://admin.example.com` | 不用填 |
| `WEBSITE_ORIGIN` | 不用填 | `https://www.example.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 專案 URL | 同一專案 URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | 可公開的 publishable 或相容 anon key | 同一專案公開金鑰 |
| `SUPABASE_SECRET_KEY` | 專案伺服器端金鑰 | 專案伺服器端金鑰 |
| `SUPABASE_URL` | 與專案 URL 一致，供候補報名使用 | 首位管理員腳本可使用公開專案 URL 變數 |
| `SUPABASE_SERVICE_ROLE_KEY` | 候補報名另需服務端 service_role 金鑰 | 可作為伺服器端金鑰的相容替代 |
| `REQUEST_LIMIT_SALT` | 以 `openssl rand -hex 32` 產生一次 | 使用同一組值 |
| `REQUEST_IP_HEADER` | 見下方代理設定 | 同左 |
| `NEXT_PUBLIC_EMBEDDED_STAFF_PREVIEW` | 獨立後臺預覽可留空 | 不用填 |
| `SMTP_HOST`、`SMTP_PORT` | 不用填 | 員工邀請郵件主機及連接埠 |
| `SMTP_USER`、`SMTP_PASSWORD`、`STAFF_INVITE_FROM` | 不用填 | SMTP 帳號、密碼與已授權寄件地址 |
| `MEDIA_FFPROBE_PATH` | 不用填 | 主機實際路徑，例如 `/usr/bin/ffprobe` |
| `MEDIA_STORAGE_MAX_BYTES` | 不用填 | 填 Storage 實際全域上限位元組數，50 MiB 為 `52428800` |

只有可公開的設定能加 `NEXT_PUBLIC_` 前綴。變更公開設定後重新建置兩站。伺服器端金鑰不能放在前端程式或瀏覽器。

## 4. 建置並啟動

```bash
node --version
(cd related/website && npm ci && npm run build)
(cd related/admin && npm ci && npm run build)
```

以下兩個命令分別交由兩個服務程序執行。正式環境可透過接收方的程序管理工具維持運作。

```bash
(cd related/website && npm run start -- --hostname 127.0.0.1 --port 4211)
```

```bash
(cd related/admin && npm run start)
```

後臺的 `npm run start` 固定監聽 `127.0.0.1:4250`。若要換埠，在該應用目錄改用 `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 目標埠`。同機反向代理請依第一節分流，保留原始 Host、HTTPS 協定、查詢參數及 Cookie。不要將管理後臺放到官網的子路徑。

若代理會覆寫 `X-Real-IP` 且外部不能直接存取應用，兩站可填 `REQUEST_IP_HEADER=x-real-ip`。未確認可信代理時留空。代理不能共用快取登入、私有 API、草稿或訂單回應。允許指定後臺網域載入官網的編輯預覽 iframe，保留應用的來源限制。確認上傳和影音服務的容量、逾時與 Range 支援。

## 5. 初始化首位管理員

由指定人員在官網 `/zh-hant/register` 使用自己的工作信箱註冊，開啟確認信完成驗證。之後由伺服器管理員在解壓根目錄執行一次下列命令，先替換範例信箱。

```bash
node --env-file=related/admin/.env.local scripts/bootstrap-admin.mjs --email operator@example.com
```

若由服務平台注入變數，可省略 `--env-file`，但命令執行環境仍需具備同一專案的 URL 及伺服器端金鑰。已經有管理員時直接沿用。到 `https://admin.example.com/login` 登入後，可從「團隊與權限」邀請編輯及營運。程式包沒有預設管理員密碼。

## 6. 上線前驗收

1. 打開 `/zh-hant`、`/en` 和 `/ja`。在「官網內容」建立草稿，分別修改一個標題及一張圖片。確認儲存後重開仍在，發佈前訪客看到舊版，發佈後重新載入可見新版，再做一次回滾。
2. 草稿「全部內容與更多設置」中的「系統設置」填入 `settings.siteUrl` 和 `settings.supportEmail`，儲存並發佈。核對頁面 canonical、`/sitemap.xml` 和 `/robots.txt`，另行確認一般洽詢、媒體、合作信箱與社群網址。
3. 測試會員註冊、驗證信、重設密碼、員工邀請、停用、報名去重及 CSV 匯出。確認內容編輯無法查閱顧客與訂單。
4. 上傳一張圖片和一段合規影片。若失敗，檢查私有儲存桶、容量、`ffprobe` 執行權限及代理設定。
5. 下單預設關閉。如啟用，需由管理員確認 SKU、實際金額及幣別，以該幣別最小單位填寫，核准條款再開放。測試建單、從會員詳情查單、取消及歷史金額。商品參考售價獨立於訂單計價。Ola Go 不單獨販售。
6. 確認品牌正式地址、客服、條款及履約說明。此版只建立待付款訂單，尚未接通實際扣款、退款、付費訂閱、自動續費、出貨與裝置控制。真實付款需另行整合和驗收。

## 7. 故障定位與回退

| 現象 | 優先核對 |
| --- | --- |
| 驗證郵件開啟後回到錯誤站點 | Auth Site URL、Redirect URLs 及實際的 locale、next 參數 |
| 管理員無法登入 | 信箱是否已驗證、員工是否在職、兩站是否使用同一專案、是否完成首位管理員初始化 |
| 編輯預覽無法連線 | 兩站來源變數、代理 HTTPS 標頭、iframe 允許來源及兩站版本 |
| 內容能預覽但官網沒變 | 是否已由管理員發佈、官網用的專案、資料庫策略版本及代理快取 |
| 報名失敗但會員正常 | 官網 `SUPABASE_URL`、`SUPABASE_SERVICE_ROLE_KEY` 及報名遷移 |
| 結帳停用 | 商品可售狀態、幣別、全域開關及當前發佈條款是否已核准 |

內容問題可直接在後臺回滾發佈版本。程式或資料庫升級異常時，先停寫並保留故障現場，依升級前備份和已演練的方案恢復相容的前後臺、資料庫與儲存物件。後臺的內容回滾不會復原會員或訂單。
