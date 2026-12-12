/**
 * 手写 Typert 远程工件（对齐 @deepseek-ai/dsh-typert-generator 的输出形态）：
 * 主机侧 PluginManagerGateway 用 SRC 标记（Remote 装饰器 + TypertRemoteService），
 * 浏览器侧靠这份贡献把 dshPluginManager 命名空间挂到 ctx.remote 上。
 *
 * 0.2.3 形态：`TypertRemoteContribution = { package, descriptors }` 未变，`$mount` 仍接受
 * 这份结构；但客户端会按 strict 模式取每个参数的 `strictCodec` 建输入校验，参数缺该字段
 * 时生成端点的严格 schema 会失配——因此参数一律由 `param()` 同时携带 codec/strictCodec。
 * codec 为双形态对象（`schema` 兼容 0.1.x 宿主，`create()` 兼容 0.2.0+ 宿主）。
 * schema 与 strictCodec 统一从 ../schemas.ts 导入（评估 P2-2），本文件只保留
 * descriptor 壳——与 typert-host.ts 共享同一份定义，避免双份漂移。
 * @module dsh-plugin-manager/remote
 */

import { z } from 'zod'
import type { RemoteResult, TypertRemoteContribution } from '@deepseek-ai/dsh-typert-protocol'
import type { BackupExportResult, BackupImportResult, BackupPreviewResult, CatalogEditResult, CatalogRepairResult, PluginManagerSnapshot, SetEnabledResult } from '../types.ts'
import {
  backupExportResult$schema,
  backupImportResult$schema,
  backupPreviewResult$schema,
  brandedString,
  catalogEditResult$schema,
  catalogRepairResult$schema,
  setEnabledResult$schema,
  snapshot$schema,
  strictCodec,
} from '../schemas.ts'

const PACKAGE = '@txc2768651338/dsh-plugin-manager'

/** 一个工件 codec 的声明类型（strict 形态：schema + create 双字段）。 */
type Codec = ReturnType<typeof strictCodec>

/** 一个远程参数的 descriptor：客户端 strict 与非 strict 两种输入共用同一校验。 */
interface Parameter {
  readonly name: string
  readonly wire: string
  readonly source: 'json'
  readonly codec: Codec
  readonly strictCodec: Codec
}

/** 生成一个 `source: 'json'` 参数（wire 与 name 同名，与 generator 输出一致）。 */
const param = (name: string, codec: Codec): Parameter => ({ name, wire: name, source: 'json', codec, strictCodec: codec })

/** 生成一个直连端点 descriptor；`line` 只是 sourceLocation 的占位锚点。 */
function endpoint(method: string, parameters: readonly Parameter[], result: Codec, line: number) {
  return {
    id: `${PACKAGE}#dshPluginManager/${method}`,
    service: 'dshPluginManager',
    namespace: 'dshPluginManager',
    method,
    invocation: { kind: 'direct' as const },
    parameters,
    result,
    sourceLocation: { file: 'packages/external/dsh-plugin-manager/src/index.ts', line, column: 1 },
  }
}

/** 浏览器侧挂载贡献：客户端 apply 里 ctx.remote.$mount(TYPERT_REMOTE)。 */
export const TYPERT_REMOTE: TypertRemoteContribution = {
  package: PACKAGE,
  descriptors: [
    endpoint('list', [], strictCodec('@txc2768651338/dsh-plugin-manager/types#PluginManagerSnapshot', snapshot$schema), 1),
    endpoint('setEnabled', [
      param('entryId', strictCodec('string', brandedString)),
      param('enabled', strictCodec('boolean', z.boolean())),
    ], strictCodec('@txc2768651338/dsh-plugin-manager/types#SetEnabledResult', setEnabledResult$schema), 2),
    endpoint('setOverride', [
      param('moduleName', strictCodec('string', z.string())),
      param('name', strictCodec('string', z.string())),
      param('desc', strictCodec('string', z.string())),
    ], strictCodec('@txc2768651338/dsh-plugin-manager/types#CatalogEditResult', catalogEditResult$schema), 3),
    endpoint('removeOverride', [
      param('moduleName', strictCodec('string', z.string())),
    ], strictCodec('@txc2768651338/dsh-plugin-manager/types#CatalogEditResult', catalogEditResult$schema), 4),
    endpoint('exportBackup', [], strictCodec('@txc2768651338/dsh-plugin-manager/types#BackupExportResult', backupExportResult$schema), 5),
    endpoint('importBackup', [
      param('json', strictCodec('string', z.string())),
      param('allowNonRegistrySpecs', strictCodec('json', z.union([z.array(z.string()), z.null()]))),
    ], strictCodec('@txc2768651338/dsh-plugin-manager/types#BackupImportResult', backupImportResult$schema), 6),
    endpoint('previewBackup', [
      param('json', strictCodec('string', z.string())),
    ], strictCodec('@txc2768651338/dsh-plugin-manager/types#BackupPreviewResult', backupPreviewResult$schema), 7),
    endpoint('quarantineOverrides', [], strictCodec('@txc2768651338/dsh-plugin-manager/types#CatalogRepairResult', catalogRepairResult$schema), 8),
  ],
}

export default TYPERT_REMOTE

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteNamespaceMap {
    /** 插件管家：主机插件管理远程服务。 */
    dshPluginManager: {
      list(): Promise<RemoteResult<PluginManagerSnapshot>>
      setEnabled(entryId: string, enabled: boolean): Promise<RemoteResult<SetEnabledResult>>
      setOverride(moduleName: string, name: string, desc: string): Promise<RemoteResult<CatalogEditResult>>
      removeOverride(moduleName: string): Promise<RemoteResult<CatalogEditResult>>
      exportBackup(): Promise<RemoteResult<BackupExportResult>>
      importBackup(json: string, allowNonRegistrySpecs: readonly string[] | null): Promise<RemoteResult<BackupImportResult>>
      previewBackup(json: string): Promise<RemoteResult<BackupPreviewResult>>
      quarantineOverrides(): Promise<RemoteResult<CatalogRepairResult>>
    }
  }
}
