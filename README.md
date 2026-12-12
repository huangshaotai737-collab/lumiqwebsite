# LumiQ 官网

## 2026-12-12 · R2 前後臺交付版

[下載完整程式包和校驗檔](https://github.com/huangshaotai737-collab/lumiqwebsite/releases/tag/lumiq-r2-20261212) · [接收方技術部署指南](docs/acceptance-20261212/LumiQ-R2-Setup.zh-TW.md) · [功能驗收紀錄](docs/acceptance-20261212/驗收紀錄.md)

本分支合併團隊首頁影片版面調整與 R2 編輯器、會員查單及購物車修正。接收方自行部署，請使用 Release 附件中的完整 ZIP。此說明對應交付版本，不代表目前線上環境已更新。

官网位于 `related/website/`，独立控制中台位于 `related/admin/`，两站共用根目录的合约与数据库迁移。生产分支为 `main`。

## 官網快捷編輯與舊草稿核驗（2026-12-06）

本機核驗版整合 19 個官網內容頁、三語草稿、方案總表與「關於我們」影片。以 11 月版程式建立的草稿及舊版發佈記錄已走過保存、預覽、發佈與回滾。核驗方式及測試範圍見[後台相容性報告](qa/reports/2026-12-06/admin-website-editor.md)。

## 關於我們正式頁與安全修補（2026-12-06）

已依使用者確認的樣例更新正式「關於我們」三語頁，新增完整品牌介紹並保留宣傳片及原背景；網站 Next.js 升級至 16.4.5，完整依賴掃描為 0 項已知漏洞。已部署至 Vercel 公開專案，最終部署狀態 READY：[線上關於我們](https://lumiq-parallax-collab-public.vercel.app/zh-hant/about)。三語桌面／手機與影片首次播放檢查均通過，GitHub 核驗分支已同步。實作、核驗與發布記錄見 [本次記錄](docs/about-release-2026-12-06.md)。本機生產核驗入口為 `http://127.0.0.1:4318/zh-hant/about`。

## 關於我們文案樣例（2026-12-06，已確認）

新增 [完整繁中文案](docs/about-page-copy-2026-12-06.md)，依官方介紹與品牌方三句原文編排品牌主張、宣傳片、初衷、理念、家庭日常、相連體驗及結尾。本機樣例：`http://127.0.0.1:4316/zh-hant/about-sample`，使用現有背景、導航與品牌影片。使用者已確認套用至正式頁；樣例路由限開發模式及繁中，生產模式回傳 404。

啟動樣例：在 `related/website/` 執行 `LUMIQ_NEXT_DIST_DIR=.next-about-sample npm run dev -- --hostname 127.0.0.1 --port 4316`。原 4315 核驗站保留。已通過 TypeScript、改動檔案 ESLint，以及 Chromium 1440／820／390／320px 的文字完整性、橫向溢出、影片播放與產品入口檢查。

## 品牌修改與 Vercel 發布（2026-12-06）

`codex/brand-review-20261205` 已加入核准商標、LUMIQ Friends 產品入口與原版 Companions 頁面、「關於我們」頂部宣傳片，以及三個方案子表下方的完整方案總表。依使用者確認，原始碼提交 `9b4f590c680d1730c85a836e80abbbf38b94e84c` 已發布至 Vercel 專案 `lumiq-parallax-collab-public`，部署狀態 READY。[線上方案總表](https://lumiq-parallax-collab-public.vercel.app/zh-hant/plans#plans-overview) · [GitHub 核驗分支](https://github.com/huangshaotai737-collab/lumiqwebsite/tree/codex/brand-review-20261205)。素材來源、測試範圍、發布方式與已知限制見[本次實施記錄](docs/brand-review-2026-12-05.md)。

2026-12-06 回饋已一併發布：縮短影片下方間距、縮小產品輪播卡片、依總表實際捲動方向顯示箭頭，並同步清理全站三語的舊上市預告與購物車免扣款提示。總表末三欄為 LumiqOne、LumiqOrb、LumiqPrint，Orb 建議售價為 USD 289，VIP 價格留白。GitHub main、獨立後臺、正式 CMS 與資料庫未變更；www.lumiq.studio 仍由品牌方既有對接方部署。本機入口保留為 `http://127.0.0.1:4315/zh-hant/plans#plans-overview`。

## 合并版本｜供双方复核（2026-10-25）

[`codex/merged-review-20261025`](https://github.com/huangshaotai737-collab/lumiqwebsite/tree/codex/merged-review-20261025) 将用户独立分支 `f918842` 与协作者修复分支 `4a81e57` 合在一处，供双方检查。两个来源分支及 `main` 保持原样；此分支没有部署到正式网站。

冲突集中在品牌文案源文件及两份生成副本。合并时保留开发／规划状态和 Tablet 联动说明，补入协作者修复的首页成人定位、Ola 角色描述及 Orb「15.6 吋」文案。文件保留核对、测试结果与尚待验证的范围见[合并复核记录](docs/merge-review-2026-10-25.md)。协作者只发布在本机 CMS 的 28 个字段不随 Git 分支自动迁移。

## 协作者独立分支交接记录（2026-10-25）

本次交付分支为 [`codex/review-ready-20261025`](https://github.com/huangshaotai737-collab/lumiqwebsite/tree/codex/review-ready-20261025)，包含官网、独立后台、共用合约、数据库迁移和本轮验收记录。应用代码基于本机已验收提交 `83b841a58b232a75a5103f6c7d24c788ce084541`；其后的本次交接提交只更新本说明。

旧审核分支上的独立提交 `52504d4`、`e48335c`（OLA功能状态／参考价格、Tablet蓝光文案）未并入这个已验收快照，旧分支保持原样。检查人员比较分支时请保留这一区别，不将此分支视为已合并全部远端改动。源码交付不代表生产发布，`main` 不变；账号、环境密钥、数据库业务数据和本机草稿不进入仓库。

新增 [设计师待交付清单](https://hcnbsg6ttb3t.feishu.cn/docx/AMevdAozIoYRdaxLmi1cS2DTnGf)，仅用“序号／品牌方要求／我们需要做什么”三列整理13组设计与素材交付事项。

## 协作者本机验收记录（2026-10-25）

本轮官网与后台走查、修复和证据见 [追加修复与最终报告](qa/reports/2026-10-25/followup-report.md)（[首轮历史报告](qa/reports/2026-10-25/detailed-report.md)）、[147项品牌清单状态](qa/reports/2026-10-25/brand-status.csv) 和 [测试矩阵](qa/reports/2026-10-25/test-matrix.csv)。上述报告记录的是本机验收完成时的状态；后续源码交付分支见上一节，尚未部署生产。

官网入口：http://127.0.0.1:4211/zh-hant；后台入口：http://127.0.0.1:4270/login。原本地账号、草稿与数据库保留。最终构建源码 SHA-256 为 `fe61b33b24f26d6cee480ee93b7ecb0386f79f83da324660f90a239c784b33e8`，追加修复基线提交为 `e843c60c1ce66e3cd0fb24c92ae7aad6833e5f4f`。

原品牌147项中，114项在注明范围内完成（77.6%），24项待材料或外部验收，9项待设计、范围或进一步验证。手机限速首屏 LCP 为1.52–1.70秒、中位1.696秒（本机实验室样本）；正式邮件、生产环境、真实设备等验收尚未完成，不作为无条件上线结论。全站原背景保留，没有新增阅读底色。

[飞书原清单及红框截图](https://hcnbsg6ttb3t.feishu.cn/docx/AhN4dg0iqoJ3kHxV9kIcys92nn3) · [代办](https://hcnbsg6ttb3t.feishu.cn/docx/UCFgdKhn2orJcXxgOiWcmPn9nVd)

## 仓库交接记录（2026-10-22）

最新版官网、独立后台、共用合约及数据库迁移统一位于 [`codex/admin-platform-design-20261020`](https://github.com/huangshaotai737-collab/lumiqwebsite/tree/codex/admin-platform-design-20261020) 审核分支。检查人员请先阅读 [运行与检查交接](docs/review-2026-10-22.md)。源码检查交付不代表生产部署或真实支付验收。

- Vercel 项目：`lumiqwebsite`
- Project ID：`prj_kojNA8sErpfLjpXGo1jfimbVUSCF`
- 生产地址：https://lumiqwebsite.vercel.app/en
- Framework：Next.js
- Root Directory：`related/website`
- Git LFS：必须启用；更改后需要创建新部署。
- 构建及输出目录：使用 Next.js 默认设置，不覆盖。

## 本地运行

当前审核分支网站使用 Next.js 16.4.5，本地核验版后台已升级至 16.4.6。本机可使用 Node 22 或 24，现有 Vercel 项目使用 Node 24。2026-10-22 品牌收尾见 [实施记录](docs/brand-revision-2026-10-22.md)，最新源码检查与验证边界见 [2026-10-25验收报告](qa/reports/2026-10-25/detailed-report.md)，原部署交接见 [检查交接](docs/review-2026-10-22.md)。

```sh
git lfs install
git clone --branch codex/merged-review-20261025 https://github.com/huangshaotai737-collab/lumiqwebsite.git
cd lumiqwebsite
git lfs pull
cd related/website
npm ci
npm run build
npm start
```

检查命令：`npm test`、`npm run typecheck`、`npm run lint`、`npm run check:i18n`。

## 部署

推送 `main` 会触发生产构建。如果项目没有现存部署，使用 Vercel 的 Deployments → ⋯ → Create Deployment → main；不要使用 Redeploy。

## 本地目录精简（2026-10-22）

当前目录保留官网、控制中台及其运行资源，包含 18 组响应式图片和必要字体许可。未引用的旧图片与视频、历史截图、过期生成脚本和重复交接文件已移除。运行条件与当前进展统一在本文件及 [最新检查交接](docs/review-2026-10-22.md) 维护。

数据库迁移、CMS 初始快照、字段 ID、媒体绑定及两站各自需要的共用合约副本保留完整。需要查看旧记录或素材时，可从清理前提交 `cc11b0a124f59a0955ede33e084b960be3dfff11` 恢复。

## 共用数据库与本地后台

官网 `related/website/` 与独立后台 `related/admin/` 共用根目录 `supabase/` 的数据库迁移。
历史 `20260826165924_create_waitlist_signups.sql` 已原样移至 `supabase/migrations/`，不要在官网目录另建迁移历史。
数据库私有辅助函数放在 `private` schema；Data API 仅暴露 `public` 和 `graphql_public`，部署时必须保留这一边界。

本地使用 Supabase CLI 2.121.0 和 Docker（PostgreSQL 17）：

```sh
supabase start
supabase db reset --local
supabase test db
node --test scripts/tests/*.test.mjs
# Destructive only to synthetic local lumiq-platform data; tests baseline → actual upgrade:
node scripts/test-migration-preservation.mjs --local-test-only
supabase gen types typescript --local > related/website/lib/generated/database.ts
cp related/website/lib/generated/database.ts related/admin/lib/generated/database.ts
```

仅在本地运行 `db reset --local`。`seed.sql` 不创建默认员工或真实用户；邮件由本地 Mailpit 捕获（54324）。
本地 Auth 白名单包含后台 4250 与官网 4211 的 `/auth/callback`；部署到其他域名或端口前核对跳转白名单。
身份资料由 Auth 插入触发器创建；普通会员仅可读本人资料、修改姓名/语言/收件资料，不能自改 `access_state`、员工角色或在职状态。
`private.current_staff_role()` 每次读取有效员工和有效资料状态，不采用用户 metadata 或令牌角色作为员工授权来源。
审计允许管理员读取完整列表；内容编辑只读本人 content./media. 操作，运营只读本人 waitlist./orders./customers. 操作。日志拒绝更新、删除和清空。
`private.append_audit()` 仅供已独立完成权限与对象校验的 postgres 所有者业务函数调用，须与业务操作同一事务执行；不向浏览器或 `service_role` 授予调用权。
操作者由 `auth.uid()` 取得，普通会员订单也可由受保护业务函数记录；空操作者仅允许 `team.bootstrap` 或明确的 `system.*` 流程。
动作采用 `content.`、`media.`、`team.`、`waitlist.`、`orders.`、`customers.`、`settings.` 前缀，摘要仅存必要变更，不写密码、令牌或多余个人信息。

任何远端操作前，先只读导出迁移历史、每个已执行 SQL 文件的 SHA-256 及 `public` 业务表结构清单，人工核实环境和备份，再运行：

```sh
node scripts/check-migration-baseline.mjs --remote-manifest /absolute/path/remote-baseline.json
```

清单格式如下（SHA-256 必须来自实际执行的迁移原文，不能用本地文件冒充远端证据）：

```json
{
  "migrations": [{"version": "20260826165924", "sha256": "<64 lowercase hex characters>"}],
  "tables": {
    "public.waitlist_signups": {
      "columns": {"id": "uuid", "email": "text", "source": "text", "consent_version": "text", "created_at": "timestamp with time zone"},
      "primaryKey": ["id"], "unique": [["email"]], "rlsEnabled": true
    }
  }
}
```

清单需包含全部 `public` 业务表；`columns` 使用 PostgreSQL `format_type` 的类型名，`primaryKey`/`unique` 不重复包含主键，字段顺序按约束定义。
已执行身份迁移时，还须提供 `profiles`、`staff_memberships`、`audit_events` 的同结构描述（预期结构见检查器内定义）；后续新增业务表时同步扩充清单校验。
检查器离线只读，不连接数据库、不执行 DDL；未知远端迁移、缺失校验和、迁移非连续前缀、未跟踪的候补名单或表结构漂移都会以非零退出。
如原项目有表但没有完整迁移历史或原始 SQL 证据，必须先人工核对和补齐基线；检查通过也不自动授权任何远端 push/reset。
员工邀请、首管理员 CLI、SMTP 配置与设置归属参见 [后台初始化说明](docs/admin/bootstrap.md)。团队邀请只在同一已确认邮箱显式接受后授权；系统配置状态不返回密钥，公开联系方式由后续版本化内容设置统一管理。
已执行 staff_management 迁移时，基线清单还须包含 staff_invites 全部字段及 RLS/主键描述（精确结构见检查器）；未知表或字段漂移继续失败关闭。
当前仅验证本地合成账号和数据，尚未验收生产数据库、正式邮件或真实候补名单存储。

### 会员与候补名单运营（C2）

后台 `/customers`、`/waitlist` 仅开放给数据库中当前有效的管理员与运营。会员邮箱通过受限 RPC 读取；普通会员和编辑不能列出邮箱或内部备注。员工（包括已停用员工）与已匿名化会员不进入客户列表，也不能通过详情或备注接口访问。会员普通资料接口不包含邮箱扩展或内部备注。

列表从第1页开始，默认25条、最大100条，按创建时间与ID倒序稳定排序，搜索按字面子串匹配。候补处理状态、最多2000字备注及乐观版本单独保存在 `waitlist_operations`，原报名邮箱、来源、同意版本和重复报名语义保持不变。保存版本过期返回 `CONFLICT`。新增会员内部备注保存在 `customer_notes`，详情显示最近100条。

CSV 导出忽略分页，覆盖当前搜索与状态筛选范围；超过10000条返回 `INVALID_INPUT`，需要收窄筛选。数据库在同一事务中检查当前角色、读取范围、限制每员工每小时5次并写入范围审计，任一步失败都不会返回CSV。审计只包含状态、是否搜索、行数、上限与排序，不记录邮箱或原始搜索词。CSV 使用UTF-8 BOM、RFC4180转义并保护公式前缀。

官网真实报名需要同时配置原有服务端Supabase存储和 `APP_ORIGIN`、共享 `REQUEST_LIMIT_SALT` 及可信IP入口策略；报名默认每IP每15分钟5次，缺少限流配置或数据库不可用时失败关闭。原有限流清理任务也清理新增的报名与导出计数；导出1小时窗口最多保留到到期后下一次15分钟清理。生产配置与真实存储仍须独立验收。

本地专用浏览器贯通：`npm --prefix related/admin run test:e2e:operations`（读取忽略的本地合成凭据，隔离运行4262/4263，不使用正式预览进程）；SQL测试：`supabase test db supabase/tests/database/customer-operations.test.sql`。所有迁移仍由根目录 `supabase/migrations/` 唯一管理。

## 官网与控制中台

后台功能与使用入口见 [后台说明](docs/admin/README.md)。本地官网 4211、后台 4270 由 `node scripts/local-preview.mjs start|stop|status` 管理；首次使用需要按 [初始化说明](docs/admin/bootstrap.md) 配置数据库和账号。新下载的源码不包含原机器的凭据、草稿或业务数据。

统一验收 `node scripts/verify-platform.mjs` 在交付预览已初始化或有用户数据时会拒绝执行 SQL／浏览器 fixture；再次完整验收需新的可丢弃源码副本和独立 Docker 环境。

当前内容编辑支持嵌入网页点选、临时实时预览、设备／语言切换及插图、商品图替换，见 [可视化编辑说明](docs/admin/visual-editor-2026-10-21.md)。全站保留用户确认的原背景；品牌缺失材料、生产配置和真实设备待验收项见 [品牌收尾记录](docs/brand-revision-2026-10-22.md) 与 [部署说明](docs/admin/deployment.md)。
