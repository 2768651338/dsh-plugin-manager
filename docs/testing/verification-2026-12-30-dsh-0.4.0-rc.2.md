# DSH 0.4.0-rc.2 适配验证记录（2026-12-30）

插件：`@txc2768651338/dsh-plugin-manager` v0.12.0（0.11.0 → 0.12.0）
目标宿主：DeepSeek Harness `0.4.0-rc.2`（`cordis_inspect` 的 `Runtime.getVersion` 返回 `0.4.0-rc.2`）
隔离环境：`DSH_HOME=E:\dsh\Workspace\plugin-manager-040\home`，profile `web`（未触碰用户 live profile）

升级指南核对范围：安装版 `docs/upgrade-guide` 中 `v0.3.0-rc.1`、`v0.3.0-rc.2`、`v0.3.0-rc.3`、
`v0.3.0-rc.4`、`v0.4.0-alpha.1`、`v0.4.0-alpha.2`、`v0.4.0-alpha.3` 的全部条目（目标版本本身
`v0.4.0-rc.2` 的指南描述该版本之后的变化，不适用于本次升级）。命中本插件使用面的只有
`v0.4.0-alpha.1/cordis-associate-colon`；其余条目涉及 Cordis timer、事件选项、client-commands、
transcript 宽度、LLM 类型声明、Forge、Workspace、Session、Agent、CUA、PTC 等，本插件不触碰。

## 1. 适配结论

已适配。唯一业务代码改动：客户端读取远程命名空间的服务键从旧 dot 写法
`ctx.get('remote.dshPluginManager')` 迁移到 Cordis 0.4 的关联服务键
`ctx.get('remote:dshPluginManager')`。属性访问 `ctx.remote.dshPluginManager` 保持 dot 写法不变
（Cordis 0.4 规则：服务键名用 `:`，JavaScript 属性访问不变）——本插件仍通过免注入通道
`ctx.get()` 取命名空间，`apply` 中的 `ctx.remote.$mount(TYPERT_REMOTE)` 不变。

其余契约在 0.4.0-rc.2 未变：`settings.section`（owner props 仍为 `{ close }`）、
`TypertRemoteService` / `@Remote` 的 Host 注册、`exports["./typert"]` 的 `TYPERT` 清单、
`ctx.loader.entries()` 条目遍历与 `ctx.effect` 清理。

## 2. 接口差异与处理

| 变化 | 0.4.0-rc.2 事实 | 处理 |
| --- | --- | --- |
| Cordis 关联服务键 | Cordis 4.3.0 以 `:` 解析关联子服务（`remote:<namespace>`）；旧 `remote.<namespace>` 仅保留静默规范化兼容 | 客户端改 `ctx.get('remote:dshPluginManager')`；注册测试的假 remote 改用 `remote:pluginManager` / `remote:dshPluginManager` 并断言新键可解析 |
| 兼容门 | `evaluatePluginCompatibility` 先读自身 `engines.dsh`（`includePrerelease`） | `engines.dsh = ">=0.4.0-rc.2 <0.5.0-0"` |
| cordis | 运行时 `4.3.0` | peer `~4.3.0` |
| primitives / typert-protocol | `0.4.0-rc.2` | peer `>=0.4.0-rc.2 <0.5.0-0` |
| 开发依赖 | 官方包全部 `0.4.0-rc.2`；plugins loader/include/group `1.3.0` | devDeps 全部升级；`zod` 对齐到 `^4.6.6`（宿主依赖使用 4.6.6） |
| 兼容门测试 | 断言原矩阵到 0.3.x | `tests/client-registration.e2e.mjs` 断言 `0.4.0-rc.2` / `0.4.0` / `0.4.5` 通过，`0.3.0-rc.1` / `0.3.0` / `0.3.5` / `0.4.0-rc.1` / `0.5.0` 拒绝 |

## 3. 验证证据

### 3.1 SDK 级

```text
pnpm install --no-frozen-lockfile → 16 个 @deepseek-ai 包完成升级（DSH 0.4.0-rc.2 / Cordis 4.3.0 / plugins 1.3.0），zod 4.6.6
pnpm typecheck → exit 0
pnpm lint      → exit 0（eslint 0 error）
pnpm build     → exit 0
               lib/typert.host.js 192.48 kB（gzip 42.86 kB）
               lib/index.js       132.22 kB（gzip 40.11 kB）
               lib/client.js      289.44 kB（gzip 62.54 kB）
pnpm test      → exit 0（11 套全部通过）
```

`pnpm test` 通过的 11 套：PATCH-FILE 13/13、patch-yaml 5/5、fs-safe 5/5、client-util 8/8、
ORIGIN 2/2、CATALOG 6/6、backup 14 组、CLIENT REGISTRATION E2E（真实 0.4.0-rc.2 SlotRegistry，
含晚声明、section 顺序、重载、卸载释放）、CLAIMS E2E（严格注册路径端点声明、双参数编解码、
owner 边界与 disposed Peer 拒绝）、GATEWAY PATH E2E（真实 Gateway invoke 与客户端 schema 回读）、
HOST GATEWAY E2E（真实 Loader + 启停写盘、覆盖编辑、社区目录源、备份预览/导入、损坏覆盖文件隔离）。

### 3.2 安装包

```text
txc2768651338-dsh-plugin-manager-0.12.0.tgz  156143 B  7 文件
sha256 1192afec6634ac7fc7e87e59f2311f0b45f39adeef47f232c4dc7a8163b316ce
```

包内 7 文件：`LICENSE`、`lib/client.js`、`lib/index.js`、`lib/typert.host.js`、`package.json`、
`README.md`、`cordis.patch.yml`。包内 `lib/client.js`、`lib/index.js`、`lib/typert.host.js`、
`README.md`、`cordis.patch.yml` 与仓库工作树 SHA-256 一致。

安装命令（注意 `dsh plugin` 的 `file:./...` 按调用方当前目录解析，须在 profile 目录内执行或给绝对路径）：

```text
Push-Location <DSH_HOME>\profiles\web
dsh plugin --profile web add file:./txc2768651338-dsh-plugin-manager-0.12.0.tgz
```

结果：隔离 profile 的 `package.json` 写入 `dependencies["@txc2768651338/dsh-plugin-manager"]`，
`dsh.profile.bundles` 追加 `@txc2768651338/dsh-plugin-manager`；闭环安装成功（EXIT=0）。
同场景还安装了真实第三方插件 `dsh-api-limit@1.3.0`（来自上一轮验证的 TGZ）作为可启停目标。

### 3.3 真实界面级

- 启动：用已安装 DSH 0.4.0-rc.2 自身的 CLI（Electron as Node 直接运行 `app.asar` 内
  `@deepseek-ai/dsh/lib/bin.js`），`--profile web --no-open --port 0`，独立 `DSH_HOME`。
  实测启动日志 `dsh web: http://127.0.0.1:50213/?token=...`。
- 浏览器：Edge + playwright-core（headless，1440×960，`zh-CN`）。
- 设置页：左侧出现「插件管家」，与「通用设置 / 模型 / 模型 API 额度 / Agent 预设 / 远程连接」
  并列；「通用设置」页脚显示 `当前版本：0.4.0-rc.2`。
- 面板首屏：`共 248 个插件，已启用 221 个`；来源筛选默认「用户安装」，分类「全部分类」。
  两张卡片分别为：
  - `plugin-manager`（`@txc2768651338/dsh-plugin-manager`）：`行 ID: include:dsh-plugin-manager · 状态: 已挂载`，`已启用`，只有「编辑备注」没有停用按钮（系统保护生效）。
  - `api-limit`（`dsh-api-limit`）：`行 ID: include:api-limit · 状态: 已挂载`，`已启用`，有「编辑备注」「停用」。
- 网络：`POST 200 /api/dshPluginManager/list` 等请求成功；浏览器 console error / pageerror 均为 `[]`。
- 面板页脚三处路径按隔离 `DSH_HOME` 显示正确：`cordis.patch.yml`、`plugin-manager\catalog.json`、
  `plugin-manager\catalog-sources.json`。

### 3.4 写路径实测（启停落盘 + HMR 热生效、备注编辑/恢复）

| 动作 | 界面结果 | 磁盘结果（隔离 profile 的全局层 `home\cordis.patch.yml` / `home\plugin-manager\catalog.json`） |
| --- | --- | --- |
| 初始 | 248 个插件 / 221 启用；`api-limit` 行 `已挂载`、`已启用` | `cordis.patch.yml` 尚不存在 |
| 点 `api-limit` 卡片「停用」 | 先显示 `已提交启停变更，正在热加载…` 与「撤销」；约 3.3 s 内自动刷新为 `共 248 个插件，已启用 220 个`、行 `状态: 未挂载`、`已停用`、按钮变「启用」 | 首次写盘生成 `cordis.patch.yml`，内容含 `- id: api-limit` + `disabled: true` |
| 点该行「启用」 | 约 3.3 s 内自动刷新回 `共 248 个插件，已启用 221 个`、行 `状态: 已挂载`、`已启用`、按钮变「停用」 | 改写为 `disabled: false`（保留行块） |
| 第二轮（从已停用状态开始）：启用→停用→启用 | 三次切换分别约 3.36 s / 3.35 s / 3.32 s 收敛，UI 与状态一致 | `disabled: false` → `disabled: true` → `disabled: false` |
| 点 `api-limit` 的「编辑备注」→ 填名称「额度管家（实测）」、说明「来自真实界面的备注写入验证」→「保存」 | 卡片显示 `已自定义` 与新名称/新说明，名称为「额度管家（实测）」 | `catalog.json` 写入 `{"dsh-api-limit":{"name":"额度管家（实测）","desc":"来自真实界面的备注写入验证"}}` |
| 重新点「编辑备注」→「恢复默认」 | 卡片恢复 `api-limit` + 内置兜底说明，`已自定义` 标记消失 | `catalog.json` 变为 `{}` |

启停与备注操作期间浏览器 console error / pageerror 始终为 `[]`；未重启 DSH 即完成热生效，
验证了 0.4.0-rc.2 的 HMR 配置监听对新生成 `cordis.patch.yml` 的处理。

## 4. 版本

- `package.json.version` = `0.12.0`
- `engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`
- `peerDependencies`：`@deepseek-ai/cordis ~4.3.0`、
  `@deepseek-ai/dsh-client-ui-primitives >=0.4.0-rc.2 <0.5.0-0`、
  `@deepseek-ai/dsh-typert-protocol >=0.4.0-rc.2 <0.5.0-0`、`react ^19.0.0`
- `devDependencies`：DSH 官方包全部 `0.4.0-rc.2`，`@deepseek-ai/cordis` `4.3.0`，
  `@deepseek-ai/cordis-plugin-group/include/loader` `1.3.0`，`zod ^4.6.6`

## 5. 仍未验证

- 打包后的桌面客户端（`desktop` profile / Electron 界面）：本轮仅验证 `dsh` web profile
  的真实 Web UI；面板与 Remote 使用同一套客户端代码，但桌面壳未单独复测。
- 社区目录源的远端 HTTPS 拉取（需外部 HTTPS 源；SDK 本地源/损坏源降级路径通过）。
- 备份导出/导入在跨机器二次恢复时的合并行为（SDK 的备份测试通过；真实 UI 未走完整导入流程）。

## 6. 测试产物清理

- 清理对象均在 `E:\dsh\Workspace\plugin-manager-040`：`diff/`（SDK 源码差异）、
  `cordis-diff/`、`e2e/`（探针脚本、输出文本、截图）、`home/`（隔离 DSH_HOME、profile 与
  node_modules）、`tmp/`、`pnpm-cache/`、`pkg/`、`dist/`、`iso-web/`、`logs/` 及
  `dump-web*.yml/.err`。
- 已核实残留：清理时该目录仅剩最终交付物
  `txc2768651338-dsh-plugin-manager-0.12.0.tgz`（156,143 B，SHA-256 `1192afec…316ce`）；
  隔离 Web 服务端口 50213 已不再监听；用户 live profile 未被修改；未发现需要保留或误删的
  源码、测试脚本或用户文件。后续发布阶段新增的本地交付附件见第 7 节。

## 7. 发布与归档核验（2026-12-30）

- `main` 提交 `ccd66594178a49bc904f6ac1e0e4205e44d3f0b6` 已推送；GitHub API 与
  `git ls-remote` 读回远端分支 SHA 一致。
- 附注标签 `v0.12.0`（标签对象 `3fe1bfcf929201db01ff3de99a305ef5791df740`）已推送；剥离后
  指向发布提交 `ccd6659…`。
- GitHub Release `v0.12.0` 已创建并发布为 Latest：
  https://github.com/2768651338/dsh-plugin-manager/releases/tag/v0.12.0
  `isDraft=false`、`isPrerelease=false`、`publishedAt=2026-12-30T15:01:06Z`，
  `targetCommitish=ccd66594178a49bc904f6ac1e0e4205e44d3f0b6`。
- 附件发布前核验：草稿阶段下载三个附件到独立目录，执行 `sha256sum -c SHA256SUMS.txt`
  通过。发布后逐个读回资产记录，`state=uploaded`、字节数与 `sha256:` 摘要均与本地一致：
  - `txc2768651338-dsh-plugin-manager-0.12.0.tgz`：资产 ID `972317753`，156,143 B，
    `sha256:1192afec6634ac7fc7e87e59f2311f0b45f39adeef47f232c4dc7a8163b316ce`
  - `dsh-plugin-manager-v0.12.0.zip`：资产 ID `972317763`，695,021 B，
    `sha256:c9ec7ec356f525473d60dca47625cab4bd565830f13b1627c9bab03cdd97095b`
  - `SHA256SUMS.txt`：资产 ID `972317767`，207 B，
    `sha256:85dedf632601248cdfc39b86e60d7d654235262b4d019807a10a79a74b1f1ae1`
- 公开 HTTPS 复算：Release 下载 URL 取回的 TGZ / ZIP / SHA256SUMS.txt 的 SHA-256 分别与上列
  三个摘要一致。
- npm：已发布 `@txc2768651338/dsh-plugin-manager@0.12.0`。此前旧 token 的 401 已由账号
  持有人重新 `npm login` 解决；发布后进入 npm 自动审核暂存，期间重复发布返回 E409
  （`Cannot publish over previously staged version "0.12.0"`），未重复提交；审核放行后于
  `2026-12-30T15:50:09.107Z` 自动上线（registry `time["0.12.0"]`，本地于 15:50:19Z
  首次读回 200）。读回 `dist-tags.latest = 0.12.0`，
  `dist.fileCount = 7`，`dist.unpackedSize = 642033`，
  `dist.integrity = sha512-LWqT5/veaOGYJP95CCt19WzGJGar8y6pC9PwVIVdRbyct/ccHAzPhfQik6foWoJ6bu0vdwVTH3hz0dQB9xskmQ==`。
- npm tarball 公开下载地址返回 200（155,706 B，SHA-256
  `7e23622e2f0031291c65b381d266111495564861cfc50600ab487c2444fedb45`）；本地复算
  `sha512` base64 与 `shasum=a350daa1e1efaa84aa513bb3f827e47bdc224550` 均与 registry 记录一致。
  解包清单为 7 文件（LICENSE、README.md、cordis.patch.yml、lib/client.js、lib/index.js、
  lib/typert.host.js、package.json）；`package.json` 版本 0.12.0、`engines.dsh`
  `>=0.4.0-rc.2 <0.5.0-0`；三个 `lib/*.js` 通过 `node --check`，SHA-256 与仓库工作树一致
  （index `b02616c3…258e72`、typert.host `0918c02c…0bb941c`、client `0a175443…be13ad`）。
- npm spec 安装冒烟：全新隔离 `DSH_HOME`（`E:\dsh\Workspace\plugin-manager-040\npm-smoke`）
  执行 `dsh plugin --profile web add @txc2768651338/dsh-plugin-manager@0.12.0` 成功
  （7.7 s；profile `dependencies` 为 `0.12.0`，bundles 追加本插件；`node_modules` 内
  `package.json` 版本 0.12.0）；隔离 `dsh web --no-open --port 0` 起服成功，
  无 token 请求 `/` 返回 401，带页面 token 请求返回 303。
- 说明：npm registry 记录的 `time["0.12.0"]` 为 15:50:09.107Z；本地于 15:50:19Z 首次读回
  version 元数据（HTTP 200），公开 tarball 于 15:51:40Z 可下载；等待期间未将暂存期内 409
  判定为发布失败，也未重复发布。
- 发布阶段清理：已删除临时目录 `npm-tmp/`、`npm-verify/`、`npm-smoke/`、`verify-download/`
  及 `release-notes-v0.12.0.md`；
  `E:\dsh\Workspace\plugin-manager-040` 最终保留三个交付附件
  `txc2768651338-dsh-plugin-manager-0.12.0.tgz`、`dsh-plugin-manager-v0.12.0.zip`、
  `SHA256SUMS.txt`（本地 `sha256sum -c` 通过），未误删其它任务或用户文件。
