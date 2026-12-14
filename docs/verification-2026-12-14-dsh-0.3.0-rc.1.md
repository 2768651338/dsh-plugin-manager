# DSH 0.3.0-rc.1 适配验证记录（2026-12-14）

插件：`@txc2768651338/dsh-plugin-manager` v0.11.0（0.10.0 → 0.11.0）
目标宿主：DeepSeek Harness `0.3.0-rc.1`
隔离环境：`DSH_HOME=E:\dsh\Workspace\插件适配030\home`，profile `web`（未触碰用户 live profile）

## 1. 适配结论

已适配。0.3.0-rc.1 对插件管家真正有影响的只有兼容门与依赖版本：设置页分区 `settings.section`（owner props 仍是 `{ close }`）、Typert remote 挂载（`ctx.remote.$mount` + `ctx.get('remote.dshPluginManager')`）、Loader 条目遍历三项契约均未变，本轮未改业务代码。

## 2. 接口差异与处理

| 变化 | 0.3.0-rc.1 事实 | 处理 |
| --- | --- | --- |
| 兼容门 | `evaluatePluginCompatibility` 先看自身 `engines.dsh`（`includePrerelease: true`），否则要求每个 `@deepseek-ai/*` peer 命中 | `engines.dsh = ">=0.3.0-rc.1 <0.4.0-0"` |
| cordis | 运行时 4.2.0 | peer `~4.2.0` |
| primitives / typert-protocol | 0.3.0-rc.1 | peer `>=0.3.0-rc.1 <0.4.0-0` |
| 开发依赖 | 官方包全部 0.3.0-rc.1 | devDeps 升到 0.3.0-rc.1、cordis 4.2.0、plugin-group/include/loader 1.2.0 |
| 兼容门测试 | 断言写死 0.2.3-alpha.4 | `tests/client-registration.e2e.mjs` 矩阵改为 `0.3.0-rc.1` / `0.3.0` / `0.3.5` 通过，`0.2.3-alpha.4` / `0.2.9` / `0.4.0` / `0.3.0-rc.0` 拒绝 |

## 3. 验证证据

### 3.1 SDK 级

```text
pnpm build  → lib/typert.host.js 191.37 kB、lib/index.js 132.22 kB、lib/client.js 288.26 kB
pnpm lint   → eslint 0 error（EXIT=0）
pnpm test   → TEST_EXIT=0
```

测试 11 套全绿：PATCH-FILE 13/13、patch-yaml 5/5、fs-safe 5/5、client-util 8/8、ORIGIN 2/2、CATALOG 6/6、backup 14、CLIENT REGISTRATION E2E、CLAIMS E2E、GATEWAY PATH E2E、HOST GATEWAY E2E。

### 3.2 安装包

```text
txc2768651338-dsh-plugin-manager-0.11.0.tgz  154486 B  7 文件
sha256 c285dc278673b51ea2525e57021b999afc45269761072bef3ed1075ff9657c73
```

安装命令（注意必须显式 `--profile`，且 tgz 要在 profile 目录内用相对路径）：

```text
Push-Location <DSH_HOME>\profiles\web
node <runtime>\bin.js plugin --profile web add file:./txc2768651338-dsh-plugin-manager-0.11.0.tgz
```

结果：`package.json` 的 `dsh.profile.bundles` 追加 `@txc2768651338/dsh-plugin-manager`，`dependencies` 写入绝对 `file:` 路径。

### 3.3 真实界面级

- 浏览器：Edge + playwright-core（headless），探针 `E:\dsh\Workspace\插件适配030\e2e\probe-pm2.mjs`。
- 左导航出现「插件管家」，与「通用设置 / 模型 / 模型 API 额度 / Agent 预设 / 远程连接」并列。
- 面板渲染：搜索框（名称 / 说明 / 模块名）、分类与来源筛选、刷新、`共 234 个插件，已启用 204 个`；两行数据分别显示 `行 ID: include:api-limit · 状态: 已挂载`、`行 ID: include:dsh-plugin-manager · 状态: 已挂载`；「导出备份 / 导入恢复」与三处路径（启停补丁 `cordis.patch.yml`、目录覆盖 `plugin-manager\catalog.json`、目录源 `catalog-sources.json`）正常。
- 网络：`POST 200 /api/dshPluginManager/list`（Typert remote 挂载成功）等 14 个接口全 200；`ERRORS=[]`。

### 3.4 写路径实测（启停开关真的落盘并热生效）

| 动作 | 界面结果 | 磁盘结果（隔离 profile 的全局层 `cordis.patch.yml`） |
| --- | --- | --- |
| 点 api-limit 卡片「停用」 | 该行变 `状态: 未挂载` / `已停用`，出现「已提交启停变更，正在热加载…」与「撤销」；总数 204 → 203 | 写入 `- id: api-limit` + `disabled: true` |
| 点该行「启用」 | 恢复 `状态: 已挂载` / `已启用`，总数回到 204 | 改为 `disabled: false`（保留行块，不移除） |

启用/停用均无 console 错误。截图：`pm1-manager.png`（初始）、`pm2-disabled.png`（停用后）、`pm5-reenabled.png`（恢复后），位于 `E:\dsh\Workspace\插件适配030\e2e`。

## 4. 版本

- `package.json.version` = `0.11.0`
- `engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`
- peerDependencies：`@deepseek-ai/cordis ~4.2.0`、`@deepseek-ai/dsh-client-ui-primitives >=0.3.0-rc.1 <0.4.0-0`、`@deepseek-ai/dsh-typert-protocol >=0.3.0-rc.1 <0.4.0-0`

## 5. 仍未验证

- 目录源 `catalog-sources.json` 的远端拉取（需外部 HTTPS 目录源；本轮只验证了本地覆盖文件与启停补丁）。
- 桌面应用（非 `dsh web`）内的同一面板：隔离实例只有 web 入口，面板与 remote 是同一套客户端代码。
- `import/export` 备份文件在跨机恢复后的合并行为：本轮未构造二次机器环境。
