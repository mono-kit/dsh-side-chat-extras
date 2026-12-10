/**
 * Compare the vendored official sidechat contract with a local DSH checkout.
 *
 * Usage: DSH_CHECKOUT=/path/to/deepseek-harness node scripts/check-contracts.mjs
 *        node scripts/check-contracts.mjs --source=/path/to/deepseek-harness
 *        node scripts/check-contracts.mjs --write-shas
 *
 * Exit codes: 0 match, 1 drift or unsupported version, 2 setup problem.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const REPO_ROOT = resolve(import.meta.dirname, '..')
const PACKAGE_DIR = 'packages/experimental/client-ui-sidechat'
const MANIFEST = join(REPO_ROOT, 'types/official/versions.json')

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

/** SHA-256 of one file's bytes, as recorded in the manifest. */
function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

/** Write the current vendored-file hashes back into the manifest. */
function writeShas(manifest) {
  let changed = false
  for (const source of manifest.sources) {
    for (const file of source.files) {
      const digest = sha256(join(REPO_ROOT, file.vendored))
      if (file.sha256 !== digest) {
        file.sha256 = digest
        changed = true
        console.log(`updated ${file.vendored} -> ${digest}`)
      }
    }
  }
  if (changed) writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(changed ? 'check-contracts: hashes updated' : 'check-contracts: hashes already current')
}

/** Verify one source entry's vendored files against the checkout. */
function verify(manifest, source, sourceRoot) {
  const failures = []
  for (const file of source.files) {
    const vendoredPath = join(REPO_ROOT, file.vendored)
    if (!existsSync(vendoredPath)) {
      failures.push(`missing vendored file ${file.vendored}`)
      continue
    }
    if (sha256(vendoredPath) !== file.sha256) {
      failures.push(`${file.vendored} sha256 differs from versions.json (run --write-shas after an intentional refresh)`)
    }
    const vendored = readFileSync(vendoredPath, 'utf8')
    for (const relative of file.sources) {
      const officialPath = join(sourceRoot, PACKAGE_DIR, relative)
      if (!existsSync(officialPath)) {
        failures.push(`official source no longer provides ${relative}`)
        continue
      }
      const official = readFileSync(officialPath, 'utf8')
      if (relative.endsWith('typert.remote-client.d.ts')) {
        if (!FORK_SIGNATURE.test(official)) failures.push(`official ${relative} no longer contains the vendored fork signature`)
        if (!FORK_SIGNATURE.test(vendored)) failures.push('vendored contract no longer contains the fork signature')
        if (!official.includes("'sidechat/fork'")) failures.push(`official ${relative} no longer registers the 'sidechat/fork' namespace method`)
      } else {
        for (const name of ['SidechatForkRequest', 'SidechatForkValue']) {
          const officialFields = fields(interfaceBody(official, name))
          const vendoredFields = fields(interfaceBody(vendored, name))
          if (JSON.stringify(officialFields) !== JSON.stringify(vendoredFields)) {
            failures.push(`${name} fields differ: official [${officialFields}] vs vendored [${vendoredFields}]`)
          }
        }
      }
    }
  }
  return failures
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))
if (process.argv.includes('--write-shas')) {
  writeShas(manifest)
  process.exit(0)
}

const target = manifest.sources.find(source => source.id === manifest.target)
if (target === undefined) {
  console.error(`check-contracts: target "${manifest.target}" is not in sources[]`)
  process.exit(1)
}
const targetFailures = []
for (const file of target.files) {
  if (!existsSync(join(REPO_ROOT, file.vendored))) targetFailures.push(`missing target vendored file ${file.vendored}`)
}
if (targetFailures.length > 0) {
  console.error('check-contracts: manifest is incomplete')
  for (const failure of targetFailures) console.error(`- ${failure}`)
  process.exit(1)
}

const sourceRoot = resolveSource()
const officialPackage = JSON.parse(readFileSync(join(sourceRoot, PACKAGE_DIR, 'package.json'), 'utf8'))
const installed = manifest.sources.find(source => source.version === officialPackage.version)
if (installed === undefined) {
  console.error(`check-contracts: unsupported official version ${officialPackage.version}`)
  console.error(`supported: ${manifest.sources.map(source => `${source.id} (${source.version})`).join(', ')}`)
  console.error('Add a source entry (and a versioned vendored file when the contract differs), or update versions.json.')
  process.exit(1)
}
const failures = verify(manifest, installed, sourceRoot)
if (installed.id !== manifest.target) {
  console.error(`check-contracts: installed ${installed.id} is supported but not the manifest target ${manifest.target}`)
}
if (failures.length > 0) {
  console.error(`check-contracts: drift in ${installed.package}@${installed.version}`)
  for (const failure of failures) console.error(`- ${failure}`)
  console.error('Refresh types/official/sidechat-client.d.ts and versions.json (see types/official/README.md).')
  process.exit(1)
}
console.log(`check-contracts: ${installed.package}@${installed.version} matches ${sourceRoot}`)
