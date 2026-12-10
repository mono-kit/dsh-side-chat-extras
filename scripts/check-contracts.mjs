/**
 * Compare the vendored official sidechat contract with a local DSH checkout.
 *
 * Usage: DSH_CHECKOUT=/path/to/deepseek-harness node scripts/check-contracts.mjs
 *        node scripts/check-contracts.mjs --source=/path/to/deepseek-harness
 *
 * Exit codes: 0 match, 1 drift, 2 setup problem (checkout or files missing).
 */
import { existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const REPO_ROOT = resolve(import.meta.dirname, '..')
const PACKAGE_DIR = 'packages/experimental/client-ui-sidechat'
const REMOTE_TYPES = join(PACKAGE_DIR, 'lib/typert.remote-client.d.ts')
const SHARED_TYPES = join(PACKAGE_DIR, 'lib/types/types.d.ts')

/** Locate the DSH checkout to compare against. */
function resolveSource() {
  const fromArg = process.argv.find(argument => argument.startsWith('--source='))?.slice('--source='.length)
  const candidates = [
    fromArg,
    process.env.DSH_CHECKOUT,
    join(homedir(), 'code/deepseek-harness'),
  ].filter(Boolean)
  for (const candidate of candidates) {
    const root = resolve(candidate)
    if (existsSync(join(root, PACKAGE_DIR, 'package.json'))) return root
  }
  console.error('check-contracts: no DSH checkout found; set DSH_CHECKOUT or pass --source=<path>')
  process.exit(2)
}

/** Extract an interface body from a declaration file. */
function interfaceBody(source, name) {
  const match = new RegExp(`interface\\s+${name}\\s*(?:extends[^{]+)?\\{([\\s\\S]*?)\\}`).exec(source)
  return match?.[1]
}

/** Normalize declaration fields for comparison. */
function fields(body) {
  return (body ?? '')
    .split(';')
    .map(field => field.replace(/\s+/gu, ' ').trim())
    .filter(Boolean)
    .sort()
}

/** Both the generated property signature and the vendored method signature name the same contract. */
const FORK_SIGNATURE = /fork\s*(?::\s*\(request:\s*SidechatForkRequest\)\s*=>|\(request:\s*SidechatForkRequest\)\s*:)\s*Promise<RemoteResult<SidechatForkValue>>/u
const manifest = JSON.parse(readFileSync(join(REPO_ROOT, 'types/official/versions.json'), 'utf8'))
const vendored = readFileSync(join(REPO_ROOT, manifest.files[0].vendored), 'utf8')
const sourceRoot = resolveSource()
const officialPackage = JSON.parse(readFileSync(join(sourceRoot, PACKAGE_DIR, 'package.json'), 'utf8'))
const officialRemote = readFileSync(join(sourceRoot, REMOTE_TYPES), 'utf8')
const officialShared = readFileSync(join(sourceRoot, SHARED_TYPES), 'utf8')

const failures = []
if (officialPackage.version !== manifest.source.version) {
  failures.push(`version drift: vendored ${manifest.source.version}, checkout ${officialPackage.version}`)
}
if (!FORK_SIGNATURE.test(officialRemote)) {
  failures.push(`official ${REMOTE_TYPES} no longer contains the vendored fork signature`)
}
if (!FORK_SIGNATURE.test(vendored)) {
  failures.push('vendored contract no longer contains the fork signature')
}
if (!officialRemote.includes("'sidechat/fork'")) {
  failures.push(`official ${REMOTE_TYPES} no longer registers the 'sidechat/fork' namespace method`)
}
for (const name of ['SidechatForkRequest', 'SidechatForkValue']) {
  const officialFields = fields(interfaceBody(officialShared, name))
  const vendoredFields = fields(interfaceBody(vendored, name))
  if (JSON.stringify(officialFields) !== JSON.stringify(vendoredFields)) {
    failures.push(`${name} fields differ: official [${officialFields}] vs vendored [${vendoredFields}]`)
  }
}

if (failures.length > 0) {
  console.error(`check-contracts: drift in ${manifest.source.package}@${manifest.source.version}`)
  for (const failure of failures) console.error(`- ${failure}`)
  console.error('Update types/official/sidechat-client.d.ts and versions.json (see types/official/README.md).')
  process.exit(1)
}
console.log(`check-contracts: ${manifest.source.package}@${manifest.source.version} matches ${sourceRoot}`)
