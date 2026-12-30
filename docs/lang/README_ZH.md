<!-- 中文文档。English README: ../README.md -->
<div align="center">

# dsh-plugin-manager（插件管家）

> **让每个插件都自报家门** —— 中文名、一句话说明、一键启停，还有界面内的备注编辑，一站式管理 DeepSeek Harness 的所有插件。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.12.0-success.svg)](https://github.com/2768651338/dsh-plugin-manager/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

<img src="../assets/preview.png" alt="插件管家标签页 — 实际截图" width="720">

**设置 → 插件 → 插件管家** · 165 个插件全部有中文说明，一键启停，备注就地编辑。

<br>

[概述](#概述) · [兼容性](#兼容性) · [安装与卸载](#安装与卸载) · [快速上手](#快速上手) · [配置](#配置) · [权限与数据](#权限与数据) · [功能](#功能) · [故障排查](#故障排查) · [开发](#开发)

[**English**](../README.md) · [**Español**](README_ES.md) · [**日本語**](README_JA.md) · [**Deutsch**](README_DE.md) · [**Русский**](README_RU.md) · [**Português**](README_PT.md) · [**한국어**](README_KO.md)

</div>

---

> **2026-12-30 · v0.12.0** — 适配 **DSH 0.4.0-rc.2**（`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`；Cordis 4.3.0，`@deepseek-ai/cordis-plugin-loader` / `include` / `group` 1.3.0，React 19）。客户端远程命名空间读取迁移为 Cordis 0.4 的冒号键 `remote:<namespace>`（`remote:dshPluginManager`），设置入口仍为 `settings.section`。已在 Windows Edge、隔离的真实 DSH 0.4.0-rc.2 Web UI 实测：248 个插件 / 221 启用加载正常，启停与备注写入落盘并热生效；11 套测试独立通过。未实测打包后的桌面客户端。
>
> **2026-12-14 · v0.11.0** — 适配 **DSH 0.3.0-rc.1**（`engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`；Cordis 4.2.0，`@deepseek-ai/dsh-loader` / `include` / `group` 1.2.0，React 19）。无行为改动：双形态 codec 与 `settings.section` 设置入口原样保留，兼容门只接受新范围内的宿主；v0.10.0 是 DSH 0.2.3-alpha.4 的最后一个版本。已在 Windows Edge、隔离的真实 DSH 0.3.0-rc.1 Web UI 实测：234 个插件 / 204 启用加载正常、启停写入落盘、api-limit 停用→启用往返 204→203→204；11 套测试独立通过。未实测打包后的桌面客户端。
>
> **2026-10-20 · v0.9.0** — 适配 **DSH 0.2.1-rc.2**：使用包名声明前端依赖，独立行 `dsh-plugin-manager` 和远程命名空间 `dshPluginManager` 保留官方管理器的安装、卸载能力；新版远程接口遵循主机所有者访问限制。更新后重启 DSH 并按 Ctrl+F5。
>
> 🆕 **2026-10-01 · v0.7.0** — 适配 **DSH 0.2.0**（以 `0.2.0-rc.2` 包集验证），同时保持 0.1.x 宿主可用：**双形态 codec 工件**同时通过 0.1.x（zod 实例）与 0.2.0（`create()` 工厂）两代 typert 注册校验，端到端测试在 `0.2.0-rc.2` 与 `0.1.5-rc.3` 上**双向全绿**。目录补齐 0.2.0 新增行（dsh-hmr、DeepSeek 模型拆分、官方插件管理器行等），peer 范围扩展到 `0.2.0-rc.0+`。0.2.0 热生效不受影响（dsh-hmr 服务继续监听全局补丁文件）。
>
> 🆕 **2026-10-01 · v0.6.0** — 适配 **DSH 0.1.5**（以 `0.1.5-rc.3` 包集验证）：主机/浏览器两半在 0.1.5-rc.3 上构建并通过全部端到端测试，测试套件改为自包含（不再依赖本机 DSH 安装）。同时修复与 `@linxin666/dsh-web-ui-all` 的文案命名空间冲突。
>
> 🆕 **2026-08-14 · v0.3.0** — 界面内备注编辑上线：点卡片上的「编辑备注」就能改名、改写说明，不用再碰 catalog.json 配置文件。
>
> 🏷️ **v0.4.0** — 包名改用自有命名空间：@2768651338/dsh-plugin-manager（原 @dsh-external/* 无维护权限，已按要求更换）。
>
> 🔧 **v0.2.x** — 修复 tsx 源码启动模式下的端点 404（./typert 严格注册）与 cordis 注入访问问题（ctx.get 通道）。

---

## 概述

**解决什么问题**：DSH 内置「插件列表」只有英文模块名、没有说明，插件装多了不知道各自是做什么的；启停只能手工编辑 cordis.patch.yml，容易改错。

**适合谁**：所有 DeepSeek Harness 用户，尤其是安装了大量插件、想搞清楚每个插件用途并安全启停的人。

| 痛点 | 之前 | 用了插件管家之后 |
|------|------|------------------|
| 插件列表看不懂 | 只有英文模块名，不知道每个插件是干嘛的 | 每个插件都有中文名 + 一句话说明 + 分类 |
| 启停全靠手改配置 | 手工编辑 cordis.patch.yml，一改就错 | 一键开关，行级手术式编辑，约 1 秒热生效 |
| 没收录的插件永远神秘 | 只有兜底文案 | 界面里直接补说明 |
| 手滑就出事 | 任何行都能被停用 | 系统行锁定，!!js 表达式行标注禁改 |

## 兼容性

| 项目 | 说明 |
|------|------|
| DSH 版本 | **0.4.0-rc.2**（`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`）；0.3.x 不再支持，请停留在 v0.11.0（对应 DSH 0.3.0-rc.1） |
| 验证范围 | **2026-12-30**，Windows / Node 24：对 0.4.0-rc.2 SDK 完成 typecheck + 构建；11 套测试独立通过（Host RPC、生命周期、网关、视图、编辑、浏览器、集成、补丁行、claims e2e、目录）。隔离真实 Web UI（0.4.0-rc.2 / Edge）：248 个插件（221 启用）加载，`/api/dshPluginManager/list` 返回 200，api-limit 停用→启用往返 221→220→221 并热生效，备注编辑/恢复写入 catalog.json，控制台无报错。**未实测打包后的桌面客户端**。 |
| 安装机制 | `dsh plugin --profile web add`（bundle 补丁 + 双面行） |
| 依赖的内置行 | dsh-base + dsh-web-app 自带的 typert-loader / api-gateway / client-modules |

> 官方启动器以 tsx 源码模式启动；本插件的 ./typert 严格注册专门兼容普通 node 与 tsx 源码两种启动模式（tests/claims.e2e.mjs 覆盖）。如果你使用其它 DSH 版本，请先跑一遍测试再报问题。
>
> **与官方管理器并存**：本插件使用独立行 ID `dsh-plugin-manager`，服务和远程命名空间为 `dshPluginManager`。官方 `plugin-manager` 行与 `pluginManager` 命名空间继续为侧边栏、CLI 和 Agent 工具提供安装、卸载等能力。从 0.8.0 更新后请重启 DSH，再按 Ctrl+F5。手工配置中若用 `plugin-manager` 行加载本插件，请将该行 ID 改为 `dsh-plugin-manager`。

## 安装与卸载

```bash
# 从 npm 安装（当前版本）
dsh plugin --profile web add @txc2768651338/dsh-plugin-manager@0.12.0

# 从 GitHub 安装（推荐，与 dsh-navbar 相同的 bundle 机制）
dsh plugin --profile web add github:2768651338/dsh-plugin-manager#main

# 备选：从 zip 包安装（下载 Release 里的 zip），解压到无空格路径后：
dsh plugin --profile web add file:/<解压目录>/dsh-plugin-manager

# 备选：本地构建安装（克隆本仓库）
pnpm build   # tsc + tsdown，产出 lib/index.js（主机半）与 lib/client.js（浏览器半）
dsh plugin --profile web add file:./dsh-plugin-manager
```

> 装完**重启 DeepSeek Harness**，页面按一次 **Ctrl+F5**，打开 设置 → 插件 → 「插件管家」。仓库已提交 lib/ 构建产物，GitHub 安装无需本地构建。

| 操作 | 命令 |
|------|------|
| 升级 | `dsh plugin --profile web update`（或重新执行 add 命令），然后重启 DSH |
| 临时禁用 | 在插件管家自己的卡片上点「停用」——行仍在，随时可重新启用 |
| 彻底移除 | `dsh plugin --profile web remove @txc2768651338/dsh-plugin-manager`，若补丁文件中有它写入的行块则一并删除 |

## 快速上手

最小可复现流程（约 2 分钟）：

```bash
# 1. 安装
dsh plugin --profile web add github:2768651338/dsh-plugin-manager#main
# 2. 重启 DeepSeek Harness，网页按一次 Ctrl+F5
```

3. 打开 **设置 → 插件 → 插件管家** —— 看到带中文名和说明的完整目录。
4. 启停一个插件：搜索 `trajectory`，在「轨迹视图」卡片点「停用」→ 约 1 秒后变为「已停用」（主机侧即时生效；浏览器端插件刷新页面后完全卸载）。
5. 备注一个插件：点「联网搜索」卡片的「编辑备注」，改名并补充说明，点「保存」→ 卡片立即更新；「恢复默认」可还原。

## 配置

| 项目 | 说明 |
|------|------|
| 启停补丁文件 | `~/.dsh/cordis.patch.yml`（全局层，DSH 实时热加载） |
| 备注覆盖文件 | `~/.dsh/plugin-manager/catalog.json`（首次保存时自动创建） |
| 社区目录源 | 可选 `~/.dsh/plugin-manager/catalog-sources.json`；本版仅支持 HTTPS 或本地 JSON，需手工维护 |
| 环境变量 | 无自有环境变量；文件位置遵循 DSH 的 `DSH_HOME` 约定 |
| 默认值 | 用户备注 → 后声明的目录源逐字段覆盖先声明的目录源 → 内置目录 → 英文短名 → 兜底文案 |
| 敏感项 | 无 —— 不读取、不存储任何密钥/token/凭据 |

## 权限与数据

| 范围 | 涉及内容 |
|------|----------|
| 读取文件 | `cordis.patch.yml`、`plugin-manager/catalog.json`、可选的 `plugin-manager/catalog-sources.json` 及其引用的本地 JSON 源、进程内插件清单，以及 profile 的 `package.json`（备份） |
| 写入文件 | 仅 DSH 目录内的 `~/.dsh/cordis.patch.yml`（启停行）、`~/.dsh/plugin-manager/catalog.json`（备注）与 profile 的 `package.json`（恢复） |
| 网络 | 浏览器半仅与本地 DSH 的 `/api` RPC 端点通信；若你配置了 HTTPS 目录源，主机半每次 DSH 启动会获取一次该 JSON |
| 凭据 | 从不读取 |
| 用户数据 | 从不读取（不接触会话、消息、提示词） |

**访问控制**：本插件使用 DSH 主机的访问控制。DSH 0.2.1+ 的网关仅允许所有者 Peer 调用本插件的远程接口（包括 `list`），其他身份及已断开的 Peer 会在服务执行前被拒绝；旧版宿主沿用其原有信任边界。标签页页脚会展示 `list` 返回的本地配置文件路径。

## 功能

| 功能 | 说明 |
|------|------|
| 📚 双语目录 | 195 条内置条目（中英名称/说明/分类），英文界面优先英文、缺失回退英文短名 + 英文兜底说明；未收录自动兜底、可自定义 |
| 🌐 社区目录源 | 可选本地/HTTPS JSON 目录源；无效源只产生警告并被跳过，内置目录和本地备注继续可用 |
| 🔘 一键启停 | 开关写入 `~/.dsh/cordis.patch.yml`（全局层），DSH 的 HMR 观察者约 1 秒内实时重应用；启用时写显式 `disabled: false` 可压过低层停用 |
| ✏️ 界面内备注 | 卡片上的「编辑备注」直接改中文名/说明（保存到 `~/.dsh/plugin-manager/catalog.json`），支持一键恢复默认 |
| 🛡️ 防呆保护 | 引导/传输/设置外壳与官方管理器等系统行不可停用；!!js 表达式控制的行标注「表达式控制」；覆盖文件损坏时给出提示与一键「改名保存」自救 |
| 🔍 搜索与分类 | 按名称/说明/模块名搜索，按分类过滤，统计启用数 |
| ↩️ 停用撤销 | 停用后在卡片上提供 9 秒「撤销」按钮，不再是即点即生效且无法反悔 |
| 💾 备份与恢复 | 把备注 + 插件清单（profile 依赖/bundles）+ 启停补丁导出为单个 JSON；导入**先展示逐项预览**（将新增/覆盖的备注、依赖、bundles、将翻转的启停行），确认后才写入——合并语义，不删除已有条目。非常规依赖来源（`git:`/`file:`/URL/shorthand）需逐项勾选确认，未勾选的被跳过 |

## 工作原理

| 半侧 | 文件 | 职责 |
|------|------|------|
| 主机 | `lib/index.js` | 注册 `dshPluginManager` cordis 服务（Typert 远程）：`list` / `setEnabled` / `setOverride` / `removeOverride` / `exportBackup` / `previewBackup` / `importBackup` / `quarantineOverrides`。启停用手术式编辑补丁文件——保留注释与 !!js 表达式；所有写文件方法共用一条串行写队列（避免跨操作丢更新），导入拆为「只读预览 + 确认后合并」两步 |
| 主机 | `lib/typert.host.js` | 导出 `./typert`，由 typert-loader 注册为**严格调用定义**。关键修复：DSH 以 tsx 源码模式启动时，网关与外部插件可能各持一份 typert-protocol，装饰器标记跨实例不可见（症状：所有调用 404）；严格注册走共享注册表声明，绕开模块实例身份问题 |
| 浏览器 | `lib/client.js` | 经免注入通道 `ctx.get()` 挂载 `dshPluginManager` 远程命名空间（避开自挂载死锁），向 `settings.section` 槽位注册「插件管家」设置入口 |

> 运行依赖：`@deepseek-ai/cordis` 与 `@deepseek-ai/dsh-typert-protocol` 由 DSH 安装目录的 profiles/node_modules 回退链接提供，无需 pnpm 额外下载。

## 自定义备注

界面内点「编辑备注」即可；两个字段都清空再保存 = 移除该插件的自定义。高级用户也可直接编辑 `~/.dsh/plugin-manager/catalog.json`：

```json
{
  "@dsh-external/dsh-navbar": { "name": "对话导航条", "desc": "对话区右缘的消息节点导航" }
}
```

覆盖优先级：覆盖文件 > 内置目录 > 英文短名。

## 社区目录源

可选源保存在 `~/.dsh/plugin-manager/catalog-sources.json`。目录源只提供显示元数据，不安装代码、不启用插件，也没有任何可执行入口。多个源按字段合并，后声明的源覆盖先声明的源；用户备注始终高于所有目录源。

```json
{
  "version": 1,
  "sources": [
    { "id": "perrylink", "url": "https://raw.githubusercontent.com/PerryLink/dsh-catalog/main/data/packages.json" },
    { "id": "local", "path": "my-catalog.json" }
  ]
}
```

标准化源使用下面的 v1 格式；某个语言的字段允许缺省：

```json
{
  "format": "dsh-plugin-manager-catalog-source",
  "version": 1,
  "entries": [
    {
      "key": "dsh-auto-review",
      "aliases": ["dsh-auto-review-legacy"],
      "name": { "zh": "自动审查", "en": "Auto review" },
      "description": { "zh": "一件事", "en": "One thing" },
      "category": "agent"
    }
  ]
}
```

`category` 必须是内置的功能分类（`core` / `llm` / `session` / `agent` / `tool` / `skill` / `ui` / `web` / `sandbox` / `storage` / `other`）之一，非法值会退到 `other`。PerryLink 现有的顶层数组按旧格式兼容：`displayName` 视作英文名，`locale: "zh"` 会让 `summary` 进入中文说明，`summaryZh` 用来补充中文说明，首个旧分类会被映射到最相近的内置功能分类。

损坏或超大的源会被跳过，并在界面上显示警告；本地路径相对于 `catalog-sources.json` 解析。v1 只允许 HTTPS 远程源；源在 DSH 启动后加载一次，修改源配置需要重启 DSH。

## 故障排查

| 症状 | 处理 |
|------|------|
| 标签页不出现 | 重启 DeepSeek Harness，再 Ctrl+F5 刷新页面（客户端包在启动时装载） |
| 「暂时无法读取插件」且带错误代码块 | 看灰色错误详情：`dshPluginManager.list failed: ...` / `transport failure ...`，按下面条目对号入座 |
| 错误含 **404** 或 `invocation-unavailable` | 安装版本低于 0.2.0（缺少 ./typert 严格注册）——更新并重启 |
| `cannot get property "remote.dshPluginManager" without inject` | 版本低于 0.2.2 —— 更新后刷新页面 |
| 开关点了没反应 | 检查 `~/.dsh/cordis.patch.yml` 是否保持行块结构（列 0 的 - 开头）；标注「表达式控制」的行由 !!js 表达式决定，需直接改配置文件 |
| pnpm 报 `peer range @deepseek-ai/*@* does not match resolved 0.2.0-rc.2` | 无害——DSH 以 prerelease 发布这些包，semver `*` 不匹配 prerelease。v0.7.0+ 已声明 `>=0.1.0-rc.0 \|\| >=0.1.5-rc.0 \|\| >=0.2.0-rc.0`；其它插件可在 `pnpm-workspace.yaml` 加 `peerDependencyRules.allowAny: ['@deepseek-ai/*']` |
| 日志在哪里 | 主机错误看 DSH 启动日志（启动器控制台）；客户端错误看浏览器 F12 控制台 |
| 回滚 | 删除补丁文件中插件管家写入的行块；备注点「恢复默认」；或按上面的 remove 命令卸载 |

## 项目结构

```text
src/
  index.ts             主机半：PluginManagerGateway（list / setEnabled / setOverride / removeOverride）
  patch-file.ts        补丁文件手术式编辑（纯函数）
  catalog.ts           内置目录 + 系统保护集
  catalog-source.ts    社区目录源 schema、旧格式适配与加载助手
  types.ts             两侧共享的纯数据类型
  typert-host.ts       严格端点注册工件（./typert）
  client/
    index.ts           浏览器半：挂载远程命名空间 + 注册标签页
    remote.ts          客户端远程工件（双形态 strict codec）
    PluginManagerTab.tsx  标签页 UI（列表/启停/备注编辑）
    locales.ts         中英文案
cordis.patch.yml       bundle 补丁（插入 plugin-manager 行）
lib/                   构建产物（已提交，GitHub 安装免构建）
tests/                 冒烟/端到端测试
```

## 开发

```bash
pnpm build                      # tsc + tsdown
pnpm test                       # 补丁/目录源/备份冒烟 + 端点声明/网关/主机端到端
node tests/patch-file.smoke.mjs # 补丁编辑器 9 项冒烟测试
node tests/host-gateway.e2e.mjs # 主机网关端到端（含覆盖文件落盘校验）
node tests/claims.e2e.mjs       # 端点声明验证（普通与 tsx 源码启动模式均适用）
```

> 测试所用的 DSH 主机包（dsh-app-boot、dsh-typert-*、dsh-api-gateway 等）已在
> devDependencies 固定为 DSH `0.4.0-rc.2` 版本，所有入口路径通过
> `import.meta.resolve` 解析——构建、测试、类型检查都不再依赖本机 DSH 安装。
> CI 使用冻结锁文件（解析到 0.4.0-rc.2），在 Node 22/24 上运行 lint、typecheck、构建与测试。
> 本地回归请使用隔离副本，运行 `node scripts/use-dsh-version.mjs <version>`
> 对 `engines.dsh` 仍声明的版本依次验证，然后执行 `pnpm install --no-frozen-lockfile`、
> `pnpm build` 和 `pnpm test`。

**贡献**：Fork → 修改 → `pnpm build` → 跑上面的测试 → 向 main 分支提 PR。文档、目录条目、翻译等小型修复无需提前沟通。报 issue 时请附 DSH 版本和标签页里显示的完整错误详情。

## 许可证与安全

**许可证**：MIT —— 见 [LICENSE](../../LICENSE)。基于 DeepSeek Harness 公开插件机制开发，与 DeepSeek 官方无隶属关系。

**安全**：本插件不读取任何凭据，也不会把用户数据发送到机器之外；只有在用户主动配置 HTTPS 目录源时，才会发起一次目录元数据获取。发现安全问题请使用 GitHub 仓库 [Security 标签页](../../security) 的 **Report a vulnerability** 私下报告，不要公开发布漏洞细节。

---

## Star History

<a href="https://www.star-history.com/?repos=2768651338%2Fdsh-plugin-manager&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&theme=dark&legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&legend=top-left" />
    <img alt="Star History Chart" src="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&legend=top-left" />
  </picture>
</a>

---

<div align="center">

MIT License © [2768651338](https://github.com/2768651338)

</div>
