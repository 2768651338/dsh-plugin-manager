# DSH 0.2.3-alpha.4 适配验证记录（2026-12-12）

插件：`@txc2768651338/dsh-plugin-manager` v0.10.0
目标宿主：DeepSeek Harness `0.2.3-alpha.4`
提交：`14561d6 feat: adapt to DSH 0.2.3-alpha.4`

## 1. 适配结论

已适配。0.2.3-alpha.4 引入的插件系统变化（客户端模块元数据、React 19、Typert 描述符
`codec`/`strictCodec`、Loader 1.2.0 的 `ctx.loader.entries`、设置页分区 `settings.section`）
均已按新契约落地，旧契约 `settings.plugins.tab` 已移除。

## 2. 接口差异与处理

| 变化 | 0.2.3-alpha.4 事实 | 处理 |
| --- | --- | --- |
| 客户端包 `exports` 收紧 | 仅 `"."` 导出，且有分用途的 `./client` 条件键 | `clientEntry` 指向 `@txc2768651338/dsh-plugin-manager/client` |
| 客户端模块元数据 | 客户端配置只允许 `remote`/`client` 键，禁止 `name`/`inject`/`apply`/`schema` | `client` 对象只保留 `remote`、`clientEntry` |
| 设置页槽位 | `settings.plugins.tab` 不再存在；改为 `settings.section`（owner props `{ close }`） | 注册 `settings.section`，`id: 'manager'`，`order: 20` |
| React 版本 | renderer 基于 React 19.3 | peer/dev 依赖升到 `^19`，测试按 19 运行 |
| Typert 描述符 | 需要 `strictCodec`（`{ strict: true }` + 标准编解码器） | 描述符同时输出 `codec` 与 `strictCodec`，并标注 `TypertRemoteContribution` |
| Loader 条目 | `entries` 为 `readonly PluginEntry[]`，`group` 条目保留子条目 | 只读遍历，兼容 `group` 条目 |
| UI 标准 Props | 新增 `useTheme`、`useResponsive` 等取决于渲染契约的字段 | 面板组件使用 `PropsRuntime<'settings.section'>` 全量标准属性 |

## 3. 验证证据

### 3.1 SDK 级

- `pnpm install` / `tsc --noEmit`（零错误）/ `pnpm build` / `pnpm lint` / `pnpm test` 全部通过
- 构建产物：`lib/index.js` 132,221 B、`lib/client.js` 288,262 B、`lib/typert.host.js` 191,367 B
- 测试 11 套全绿：patch-file、patch-yaml、fs-safe、client-util、origin、catalog-source、backup、
  client-registration、claims、gateway-path、host-gateway
- 安装包：`txc2768651338-dsh-plugin-manager-0.10.0.tgz`，154,490 B / 7 文件，
  SHA-256 `f15824b4267555d7494ce9f7def44bfe6bcb36325049ec7ff2bdc56c22b3f929`

### 3.2 真实界面级（隔离实例，不触碰用户 live profile）

- 宿主：`@deepseek-ai/dsh@0.2.3-alpha.4`，独立 `DSH_HOME`（`.work/dsh-home-023`），profile `web`
- 安装方式：`dsh plugin --profile web add <tgz>`，`dsh.profile.bundles` 已写入
- 浏览器：Edge + playwright-core，地址 `http://127.0.0.1:50581/?token=***`
- 结果：
  - 设置弹层左侧出现「插件管家」分区，与官方「通用设置 / 模型 / 插件管理 / Agent 预设 / 远程连接」并列
  - 面板正常渲染：搜索框、分类/来源筛选、刷新、`共 228 个插件，已启用 198 个`
  - 插件卡片显示 `行 ID: include:dsh-plugin-manager · 状态: 已挂载`、`已启用`、`编辑备注`
  - 「导出备份 / 导入恢复」与三处路径提示正常
  - 交互：刷新触发远程重载无报错；「编辑备注」弹窗（名称/说明 + 保存/取消）可开可取消；
    页面 console 无 error
  - 设置页底部显示 `当前版本：0.2.3-alpha.4`
- 截图：`.work/shots/05-manager.png`（面板）、`06-refresh.png`、`07-edit-dialog.png`、`08-after-cancel.png`

### 3.3 启停写路径

- 在真实页面点击「启用 官方插件管理工具」（`tool-plugin-manager` 子条目），全局层
  `cordis.patch.yml` 立即生成条目：

  ```yaml
  - id: tool-plugin-manager
    disabled: false
  ```

- 再点击「停用」，同一文件改写为 `disabled: true`，页面状态同步从「已停用」变为「已启用」再变回。
- 插件管家自身为受保护条目，界面只显示「已启用」标签，不提供停用开关（符合系统插件保护预期）。
- 验证完毕后已删除隔离实例的补丁文件，恢复初始状态。

### 3.4 CI（GitHub Actions）

- `.github/workflows/ci.yml` 已对齐到唯一支持宿主：`node 24` + `pnpm install --frozen-lockfile` +
  `pnpm lint`/`typecheck`/`build`/`test`（`package.json` 与 lockfile 均钉在 `0.2.3-alpha.4`）。
  需要回测旧 SDK 时用 `node scripts/use-dsh-version.mjs <version>` 并加 `--no-frozen-lockfile`。
- `scripts/use-dsh-version.mjs` 增加 `0.2.3-alpha.4` 版本集（cordis `4.2.0-alpha.3`、三个
  `cordis-plugin-*` 均 `1.2.0-alpha.3`），并修正 `@deepseek-ai/dsh-api-remote-access` 在
  0.2.3 仍存在的判断；`0.2.3-alpha.4` 跑脚本的输出与仓库 `package.json` 逐字节一致。
- `eslint.config.js` 忽略 `.work/**`（隔离实例、浏览器脚本与解包产物），否则本地 lint 会被
  脚手架文件污染。
- 运行记录：`1dc7f20` 触发 run 48951924528 → `verify` 成功；`637ccd1` 触发 run 48952022921 →
  `verify` 成功（完成/成功，check run `verify => success`）。

### 3.5 未覆盖项

- 未在用户正在使用的桌面 profile（`E:\dsh\profiles\desktop`）中安装：安装需要重启 DSH，
  会中断当前会话环境，留待用户择时手动重启验证。

## 4. 发布状态

### 4.1 npm

- 2026-12-13 00:53 CST 已从本机发布：`npm publish --access public` 返回
  `+ @txc2768651338/dsh-plugin-manager@0.10.0`，`dist-tags.latest = 0.10.0`。
- 完整性：registry 记录的 `dist.shasum` 为 `e39fc2d4dbc95ff1fd9ee803fad38515579501e1`，
  `dist.integrity` 为 `sha512-+2kVm0XGuaTpUtcd4XqgZUlaLfSMJukbgPBiUgpU+HhPAH0P5yv7s/IZccDgd47hvvicpz6iIX965Qd1GO5Ogw==`。
- 回抽核验：`npm pack @txc2768651338/dsh-plugin-manager@0.10.0` 下载的 TGZ 为 154,490 B，
  SHA-256 `f15824b4267555d7494ce9f7def44bfe6bcb36325049ec7ff2bdc56c22b3f929`，与 GitHub Release
  附件和本地交付包逐字节一致。
- 过程记录：此前 `~/.npmrc` 的旧 token 连续三轮 401（`npm whoami` 直接 `E401`），改用
  `npm login --auth-type=web` 重新登录后，publish 触发 npm 的 2FA 加验，通过网页授权页完成；
  发布即生效，registry 同步约 45 秒后 `0.10.0` 可被 `npm pack` 拉取。
- 安装链路复核：全新 `DSH_HOME`（`.work/dsh-home-npm`）执行
  `dsh plugin --profile web add @txc2768651338/dsh-plugin-manager@0.10.0`，pnpm 5.2 s 装好，`plugin list`
  识别为 `0.10.0`，`dsh web` 4 s 起服（`/` 返回 401 = 需要 token 的正常鉴权），日志无插件加载报错。

### 4.2 GitHub

- `gh` 已登录（账号 2768651338，scopes 含 `repo`/`workflow`），仓库 `2768651338/dsh-plugin-manager` 为公开。
- 本次交付走 GitHub Release：tag `v0.10.0`、源码 ZIP、可安装 TGZ 与 SHA-256 校验文件。
