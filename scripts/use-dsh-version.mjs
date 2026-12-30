// Select a known SDK set in an isolated checkout before `pnpm install`.
import { readFileSync, writeFileSync } from 'node:fs'

const sets = {
  '0.3.0-rc.1': { cordis: '4.2.0', group: '1.2.0', include: '1.2.0', loader: '1.2.0' },
  '0.4.0-rc.2': { cordis: '4.3.0', group: '1.3.0', include: '1.3.0', loader: '1.3.0' },
}
const version = process.argv[2]
if (!Object.hasOwn(sets, version)) throw new Error(`Choose a supported DSH SDK: ${Object.keys(sets).join(', ')}`)
const path = new URL('../package.json', import.meta.url)
const manifest = JSON.parse(readFileSync(path, 'utf8'))
const deps = manifest.devDependencies
for (const name of Object.keys(deps)) {
  if (name.startsWith('@deepseek-ai/dsh-')) deps[name] = version
}
// `@deepseek-ai/dsh-api-remote-access` is part of both supported SDK lines above.
const hasRemoteAccess = Object.hasOwn(sets, version)
if (hasRemoteAccess) deps['@deepseek-ai/dsh-api-remote-access'] = version
else delete deps['@deepseek-ai/dsh-api-remote-access']
const pins = sets[version]
deps['@deepseek-ai/cordis'] = pins.cordis
for (const name of ['group', 'include', 'loader']) deps[`@deepseek-ai/cordis-plugin-${name}`] = pins[name]
writeFileSync(path, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Selected DSH ${version}; run pnpm install --no-frozen-lockfile in this checkout`)
