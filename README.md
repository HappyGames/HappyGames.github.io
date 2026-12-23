# Turbo Craft (`com.hgworks.race`) — GitHub Pages 发布与商店合规配置指南

本目录 (`Samples/FatalRace/docs/`) 是一套**零构建、纯静态、支持中英文自动切换与深色模式**的 GitHub Pages 站点，可直接满足 **Google Play Console**、**Apple App Store Connect** 以及 **Google AdMob (`app-ads.txt`)** 的全部网页链接要求。

## 1. 目录结构与对应商店 URL

将本目录发布到公开 GitHub 仓库 **`https://github.com/HappyGames/HappyGames.github.io`**（推荐根域名仓库，可直接托管 `app-ads.txt`）后，对应线上地址如下：

| 站点文件 | 发布后 URL | 商店后台填写位置 |
| --- | --- | --- |
| `index.html` | `https://happygames.github.io/` | Google Play 开发者网站 / App Store 营销网址 |
| `privacy/index.html`（及 `privacy.html`） | `https://happygames.github.io/privacy/` | Google Play 隐私政策 / App Store 隐私政策 / 游戏内 `Global.xlsx` (`privacy_policy_url`) |
| `support/index.html` | `https://happygames.github.io/support/` | App Store 技术支持网址 |
| `support/index.html#deletion` | `https://happygames.github.io/support/#deletion` | Google Play 数据安全 → **数据删除网址** |
| `terms/index.html` | `https://happygames.github.io/terms/` | App Store EULA / 服务条款（可选） |
| `app-ads.txt` | `https://happygames.github.io/app-ads.txt` | **Google AdMob 授权卖家验证（必须在根域名下）** |

> 💡 **为什么推荐建 `<你的GitHub用户名>.github.io` 仓库（而不是子路径仓库）？**  
> 因为 Google AdMob 的 `app-ads.txt` 规范**强制要求**文件位于开发者网站的根路径 `https://<domain>/app-ads.txt`。使用 `<username>.github.io` 作为公开仓库即可一次解决隐私政策、支持页和 `app-ads.txt` 全部需求，完全免费且自带 HTTPS。

---

## 2. 发布前检查项

### ① 客服邮箱（已配置）
页面中的开发者联系邮箱已统一配置为 **`happygames1688@gmail.com`**。

### ② 启用 AdMob 后填写 `docs/app-ads.txt`
在 AdMob 后台申请到发布商 ID 后，取消注释 `docs/app-ads.txt` 最后一行并填入真实 `pub-xxxxxxxxxxxxxxxx`：
```text
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

---

## 3. 3 分钟发布到 GitHub Pages

1. 在 GitHub 上新建一个 **Public（公开）** 仓库，命名为 **`HappyGames.github.io`**（https://github.com/new）。
2. 将 `Samples/FatalRace/docs/` 里的全部内容推送到该仓库的 `main` 分支根目录：
   ```bash
   rm -rf /tmp/turbo-craft-pages && mkdir -p /tmp/turbo-craft-pages && cp -R Samples/FatalRace/docs/. /tmp/turbo-craft-pages/
   cd /tmp/turbo-craft-pages
   git init -b main
   git add -A
   git commit -m "Publish Turbo Craft privacy policy, terms, and support pages"
   git remote add origin https://github.com/HappyGames/HappyGames.github.io.git
   git push -u origin main
   ```
3. 打开仓库 → **Settings → Pages** → Source 选 **Deploy from a branch** → Branch 选 **`main` / `/ (root)`** → Save。
4. 等待 1~2 分钟访问 `https://happygames.github.io/privacy/` 确认正常打开。
5. 回到游戏配置表 **`Design/Excels/Global.xlsx`** 第 25 行，将 `privacy_policy_url` 改为：
   `https://happygames.github.io/privacy/`，并重新导出 `Global.bytes`。

---

## 4. 商店后台“数据安全 / 隐私营养标签”对照表

填报 Google Play Console **Data Safety** 与 Apple App Store Connect **App Privacy** 时，可直接按当前工程配置对照勾选：

| 平台场景 | 数据类型 | 是否收集 / 共享 | 用途 | 备注 |
| --- | --- | --- | --- | --- |
| **纯单机版（所有 SDK 关闭）** | 无 | 不收集、不共享 | — | 本地存档不离机 |
| **开启 Google Play Billing / StoreKit** | 购买记录（Purchase history） | 收集（仅限商店权益校验） | 应用功能（发放与恢复内购） | 不关联真实身份、不用于广告追踪 |
| **开启 Google AdMob** | 设备或其他 ID（AAID / IDFA）、粗略位置、应用互动、诊断 | 收集并由 Google AdMob 共享 | 广告与营销、防欺诈、分析 | Android 需声明使用广告 ID；iOS 需配合 ATT 弹窗与 `NSUserTrackingUsageDescription` |
| **开启 Play Games / iCloud 云存档** | 游戏进度数据 | 可选同步至玩家自有云空间 | 应用功能（跨设备同步） | 非自建服务器，玩家可在 Google/Apple 设置中删除 |
| **开启 Firebase Analytics（可选）** | 崩溃日志、诊断、设备 ID | 收集（匿名诊断） | 分析、应用性能稳定 | 未启用时无需勾选 |
