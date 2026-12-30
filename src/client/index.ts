/**
 * 插件管家浏览器半：挂载 dshPluginManager 远程命名空间，并在「设置」里注册“插件管家”分区。
 *
 * 0.2.3 起设置区改为「分区导航」模型：旧的 settings.plugins.tab 标签栏被移除，
 * 官方把插件管理搬进侧栏 Plugins 面板；第三方插件改用自己的 settings.section
 * 条目进入设置页（owner props 只有 `{ close }`，页面内容仍由插件自绘）。
 * 0.4.0 起 Cordis 关联服务键名统一为 `remote:<namespace>`（旧 `remote.<namespace>`
 * 仅保留过渡兼容），因此免注入读取也改用冒号键名。
 *
 * 关键点：
 * - 不在 dsh.client.inject 里声明 'remote:dshPluginManager'（挂载发生在 apply 内，
 *   注入会导致自身 fiber 永久 pending）——先 $mount 再通过 ctx.get() 取命名空间。
 * - $mount 的 Promise 立刻挂到 ctx.effect 的清理函数上：插件在挂载完成前卸载也能释放。
 * - 设置分区注册在挂载完成后进行；槽位由 ui-settings 声明，late declare 时自动补登记。
 * @module dsh-plugin-manager/client
 */

import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-api-remotes/client'
import type { RemoteResult, TypertRemoteNamespaceMap } from '@deepseek-ai/dsh-typert-protocol'
import type { BackupExportResult, BackupImportResult, BackupPreviewResult, CatalogEditResult, CatalogRepairResult, PluginManagerSnapshot, SetEnabledResult } from '../types.ts'
import { PluginManagerTab, type PluginManagerTabInjected } from './PluginManagerTab.tsx'
import { en, zh } from './locales.ts'
import { TYPERT_REMOTE } from './remote.ts'

export type { PluginManagerTabInjected, PluginManagerTabProps } from './PluginManagerTab.tsx'

/** 本插件拥有的文案命名空间（带插件前缀，避免与其他作者的管理器插件撞车）。 */
export const NS = 'settings.dshPluginManager'

/** 所需服务（cordis 注入）。 */
export const inject = ['slots', 'locale', 'remote']

/** 设置分区 id：导航 key，与侧栏/官方插件页的 `plugins` 面板互不冲突。 */
export const SECTION_ID = 'manager'

/** 挂载远程命名空间并注册设置分区。 */
export async function apply(ctx: ClientContext): Promise<void> {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-plugin-manager: dictionaries')

  // 1) 挂载 dshPluginManager 命名空间。清理函数同步注册：mount 尚未兑现时卸载，
  //    兑现后立刻释放，避免远程命名空间泄漏到下一个 Chromium 渲染进程复用周期。
  const mount = ctx.remote.$mount(TYPERT_REMOTE)
  ctx.effect(() => () => {
    void mount.then((dispose) => { void dispose() })
  }, 'dsh-plugin-manager: remote mount')
  await mount

  const t = ctx.locale.bind(NS)

  // 当前界面语言（评估 P2-9）：快照里的目录内容是双语的，由界面按语言取用。
  // 非 zh 一律按英文渲染（与宿主 FALLBACK_LOCALE=en 的兜底方向一致）。
  const localeLang = (): 'zh' | 'en' => (ctx.locale.getLocale().active.startsWith('zh') ? 'zh' : 'en')

  // 2) 注入面：解包 RemoteResult，抛错给界面层处理。
  // 不能把 remote:dshPluginManager 写进 inject（挂载发生在 apply 内，注入会让自身 fiber 永久 pending），
  // 也不能做 ctx.remote.dshPluginManager 属性访问（cordis 要求注入）；
  // 用免注入通道 ctx.get('remote:<namespace>') 在挂载完成后取命名空间服务。
  type PluginManagerRemote = TypertRemoteNamespaceMap['dshPluginManager']
  const namespace = (): PluginManagerRemote => ctx.get('remote:dshPluginManager') as PluginManagerRemote

  const list: PluginManagerTabInjected['list'] = async () => {
    const result: RemoteResult<PluginManagerSnapshot> = await namespace().list()
    if (!result.ok) {
      throw new Error(`dshPluginManager.list failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const setEnabled: PluginManagerTabInjected['setEnabled'] = async (entryId, enabled) => {
    const result: RemoteResult<SetEnabledResult> = await namespace().setEnabled(entryId, enabled)
    if (!result.ok) {
      throw new Error(`dshPluginManager.setEnabled failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const setOverride: PluginManagerTabInjected['setOverride'] = async (moduleName, name, desc) => {
    const result: RemoteResult<CatalogEditResult> = await namespace().setOverride(moduleName, name, desc)
    if (!result.ok) {
      throw new Error(`dshPluginManager.setOverride failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const removeOverride: PluginManagerTabInjected['removeOverride'] = async (moduleName) => {
    const result: RemoteResult<CatalogEditResult> = await namespace().removeOverride(moduleName)
    if (!result.ok) {
      throw new Error(`dshPluginManager.removeOverride failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const exportBackup: PluginManagerTabInjected['exportBackup'] = async () => {
    const result: RemoteResult<BackupExportResult> = await namespace().exportBackup()
    if (!result.ok) {
      throw new Error(`dshPluginManager.exportBackup failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const importBackup: PluginManagerTabInjected['importBackup'] = async (json, allowNonRegistrySpecs) => {
    const result: RemoteResult<BackupImportResult> = await namespace().importBackup(json, allowNonRegistrySpecs)
    if (!result.ok) {
      throw new Error(`dshPluginManager.importBackup failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const previewBackup: PluginManagerTabInjected['previewBackup'] = async (json) => {
    const result: RemoteResult<BackupPreviewResult> = await namespace().previewBackup(json)
    if (!result.ok) {
      throw new Error(`dshPluginManager.previewBackup failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const quarantineOverrides: PluginManagerTabInjected['quarantineOverrides'] = async () => {
    const result: RemoteResult<CatalogRepairResult> = await namespace().quarantineOverrides()
    if (!result.ok) {
      throw new Error(`dshPluginManager.quarantineOverrides failed: ${result.error.code}: ${result.error.message}`)
    }
    return result.value
  }
  const injected = (): PluginManagerTabInjected => ({ list, setEnabled, setOverride, removeOverride, exportBackup, importBackup, previewBackup, quarantineOverrides, localeLang })

  // 3) 注册设置分区（导航里排在官方条目之后）。label 是 thunk：语言切换时重读。
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: SECTION_ID,
    order: 20,
    label: () => t('tab'),
    locale: NS,
    inject: injected,
  }, PluginManagerTab))
}
