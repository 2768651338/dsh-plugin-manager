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

### 3.3 未覆盖项

- 未在用户正在使用的桌面 profile（`E:\dsh\profiles\desktop`）中安装：安装需要重启 DSH，
  会中断当前会话环境，留待用户择时手动重启验证。
- 未做插件互斥开关的写入验证（会改动隔离实例的 `cordis.patch.yml`），仅验证读取与刷新。

## 4. 发布状态

- npm：`npm whoami` 返回 `E401`，本机无 `.npmrc` token、无 `NPM_TOKEN`，`npm publish` 未执行。
- GitHub：`gh` 已登录（账号 2768651338，scopes 含 repo/workflow），待 npm 发布后创建 `v0.10.0` Release。
