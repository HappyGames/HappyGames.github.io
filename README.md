# HGWorks Studio — Multi-Game GitHub Pages & Store Compliance Guide

本仓库（工作区路径 `Marketing/Website/HappyGames.github.io/`）对应公开站点 **`https://github.com/HappyGames/HappyGames.github.io`**（`https://happygames.github.io/`），采用**工作室总站（HGWorks Studio & hgEngine v5）+ 按游戏分子目录**结构，一套站点即可服务 `Turbo Craft` 以及未来所有新上架游戏，并全站共用根域名下的 `app-ads.txt`。

## 1. 线上 URL 与商店后台填写对照

| 站点文件 | 线上 URL | 商店后台填写位置 |
| --- | --- | --- |
| `index.html` | `https://happygames.github.io/` | Google Play 开发者网站 / 工作室总站 |
| `app-ads.txt` | `https://happygames.github.io/app-ads.txt` | **Google AdMob 授权卖家验证（全工作室游戏共用）** |
| `turbocraft/index.html` | `https://happygames.github.io/turbocraft/` | Turbo Craft 营销网址（App Store） |
| `turbocraft/privacy/index.html` | `https://happygames.github.io/turbocraft/privacy/` | Turbo Craft 隐私政策（Google Play / App Store / `Global.xlsx`） |
| `turbocraft/support/index.html` | `https://happygames.github.io/turbocraft/support/` | Turbo Craft 技术支持网址（App Store） |
| `turbocraft/support/index.html#deletion` | `https://happygames.github.io/turbocraft/support/#deletion` | Turbo Craft **数据删除网址**（Google Play 数据安全） |
| `turbocraft/terms/index.html` | `https://happygames.github.io/turbocraft/terms/` | Turbo Craft 服务条款 / EULA |

> 根路径旧入口 `/privacy/`、`/privacy.html`、`/terms/`、`/support/` 已保留自动跳转至 `/turbocraft/...`，避免外部引用失效。

## 2. 以后上架新游戏怎么扩展

在 `HappyGames.github.io` 仓库中直接复制 `turbocraft/` 为 `<newgame>/`（例如 `driftking/`），替换图标和文字，再在根目录 `index.html` 的 `.games-grid` 中新增一张 `<article class="game-card">` 卡片即可：
- 新游戏主页：`https://happygames.github.io/<newgame>/`
- 新游戏隐私政策：`https://happygames.github.io/<newgame>/privacy/`
- AdMob `app-ads.txt` 无需重复建站，直接复用根域名 `https://happygames.github.io/app-ads.txt`。

## 3. 已配置联系邮箱与 AdMob 占位

- 开发者联系邮箱已统一配置为 **`happygames1688@gmail.com`**。
- 启用正式 AdMob 后，编辑 `app-ads.txt` 填入你的 `pub-XXXXXXXXXXXXXXXX` 发布商行即可。

## 4. 商店后台“数据安全 / 隐私营养标签”对照表

| 平台场景 | 数据类型 | 是否收集 / 共享 | 用途 | 备注 |
| --- | --- | --- | --- | --- |
| **纯单机版（所有 SDK 关闭）** | 无 | 不收集、不共享 | — | 本地存档不离机 |
| **开启 Google Play Billing / StoreKit** | 购买记录（Purchase history） | 收集（仅限商店权益校验） | 应用功能（发放与恢复内购） | 不关联真实身份、不用于广告追踪 |
| **开启 Google AdMob** | 设备或其他 ID（AAID / IDFA）、粗略位置、应用互动、诊断 | 收集并由 Google AdMob 共享 | 广告与营销、防欺诈、分析 | Android 需声明使用广告 ID；iOS 需配合 ATT 弹窗与 `NSUserTrackingUsageDescription` |
| **开启 Play Games / iCloud 云存档** | 游戏进度数据 | 可选同步至玩家自有云空间 | 应用功能（跨设备同步） | 非自建服务器，玩家可在 Google/Apple 设置中删除 |
| **开启 Firebase Analytics（可选）** | 崩溃日志、诊断、设备 ID | 收集（匿名诊断） | 分析、应用性能稳定 | 未启用时无需勾选 |
