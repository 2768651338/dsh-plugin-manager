// 主机侧完整调用链复现：Loader + 插件 + Typert 注册表 + 真实网关服务。
// 直接调用 gateway.invoke({namespace:'dshPluginManager', method:'list'})，
// 验证 SRC 描述符解析、方法调用、结果编解码是否畅通。
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert'
import { boot } from '@deepseek-ai/dsh-app-boot'
import { TypertRegistry } from '@deepseek-ai/dsh-typert-registry'
import { TypertGatewayService } from '@deepseek-ai/dsh-api-gateway'
import { installRemoteAccess, testPeer } from './runtime.mjs'

const tempHome = mkdtempSync(join(tmpdir(), 'dsh-pm-gw-'))
process.env.DSH_HOME = tempHome
const pluginUrl = import.meta.resolve('@txc2768651338/dsh-plugin-manager')
const configPath = join(tempHome, 'cordis.yml')
writeFileSync(configPath, [
  '- id: dsh-plugin-manager',
  `  name: '${pluginUrl}'`,
  '',
].join('\n'))

try {
  const ctx = await boot('dsh-pm-gw', configPath, undefined, async (hostCtx) => {
    await hostCtx.plugin(TypertRegistry)
    await installRemoteAccess(hostCtx)
    hostCtx.provide('connection', { rpc: { intercept: () => {} } })
  })

  const service = ctx.get('dshPluginManager')
  assert.ok(service, 'dshPluginManager service registered')

  // 直接查网关端点声明：复制 collectSrcClaims 的判断路径
  const gateway = new TypertGatewayService(ctx, {})
  const peer = testPeer(ctx)
  const result = await gateway.invoke({ namespace: 'dshPluginManager', method: 'list', args: {}, peer })
  assert.ok(result && typeof result === 'object', 'invoke returned a value')
  console.log('list via gateway =>', JSON.stringify({ entryCount: result.entryCount, first: result.entries?.[0]?.moduleName }))

  const toggle = await gateway.invoke({ namespace: 'dshPluginManager', method: 'setEnabled', args: { entryId: 'no-such', enabled: false }, peer })
  console.log('setEnabled via gateway =>', JSON.stringify(toggle))
  assert.strictEqual(toggle.reason, 'not-found')

  // 编解码检查：把网关返回值喂给客户端 strict schema。
  // 双形态断言：0.1.x 宿主读 result.schema（真 zod 实例），0.2.0 宿主读 result.create() 工厂。
  const { TYPERT_REMOTE } = await import('../lib/types/client/remote.js')
  const listDescriptor = TYPERT_REMOTE.descriptors.find(d => d.method === 'list')
  assert.ok(listDescriptor.result.schema && typeof listDescriptor.result.schema.parse === 'function', '0.1.x form: result.schema is a zod instance')
  assert.ok('_zod' in listDescriptor.result.schema, '0.1.x form: result.schema carries _zod')
  assert.ok(typeof listDescriptor.result.create === 'function', '0.2.0 form: result.create is a factory')
  const parsed = listDescriptor.result.create().parse(result)
  console.log('client schema parsed host result OK (dual-form), entries =', parsed.entries.length)

  await ctx.fiber.dispose()
  console.log('GATEWAY PATH E2E: ALL PASS')
} finally {
  rmSync(tempHome, { recursive: true, force: true })
}
