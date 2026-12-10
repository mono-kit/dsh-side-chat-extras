# Vendored official contract

This directory pins the parts of the official experimental side-conversation
Client API that this standalone bundle consumes:

| Vendored file | Official source |
|---|---|
| `sidechat-client.d.ts` | `@deepseek-ai/dsh-client-ui-sidechat` `lib/typert.remote-client.d.ts` (the `sidechat.fork` signature) and `lib/types/types.d.ts` (request/value) |

The version is recorded in [`versions.json`](./versions.json), **not** in
`package.json`: this bundle does not depend on `@deepseek-ai` packages at
build time or runtime. The snapshot intentionally targets only the newest
published DSH client package (currently `0.2.3-alpha.4`, npm `alpha`); older
versions are not supported.

## Why vendor instead of importing

- The published package's generated declarations import other `@deepseek-ai`
  packages (`dsh-session/types`, `dsh-typert-protocol`) and workspace peers, so
  importing them from a standalone repository would require a package.json
  dependency plus the monorepo's type graph.
- The official contract changed between releases (the `RemoteResult` envelope
  and the `./remote` export); a hand-written structural type drifted from it
  and hid a runtime bug.

## Manifest layout

[`versions.json`](./versions.json) keeps a list of supported official releases
and points at the one this build targets:

```jsonc
{
  "target": "dsh-0.2.3-alpha.4",          // source entry used by src/types.ts
  "sources": [
    {
      "id": "dsh-0.2.3-alpha.4",
      "package": "@deepseek-ai/dsh-client-ui-sidechat",
      "version": "0.2.3-alpha.4",
      "distTag": "alpha",
      "dshVersion": "0.2.3-alpha.4",
      "files": [
        {
          "vendored": "types/official/sidechat-client.d.ts",  // our snapshot
          "sources": [
            "lib/typert.remote-client.d.ts",                  // official paths
            "lib/types/types.d.ts"
          ],
          "sha256": "…"                                        // guards hand edits
        }
      ]
    }
  ],
  "policy": "…"
}
```

Why an array:

- `sources[]` doubles as the **supported-version allowlist**. The check script
  fails when the installed official version is not listed.
- `files[]` is nested per source because a vendored snapshot belongs to a
  version. A future compatible release can reference the **same** vendored file
  from another source entry; when the contract differs, add a versioned file
  (e.g. `sidechat-client-0.2.4.d.ts`) and point that entry (and `target`) at it.
- The top-level `target` keeps one stable file path for `src/types.ts`; switching
  to a newer version is a manifest edit plus the vendored file, not a source
  import change.
- `sha256` makes an accidental hand edit fail CI instead of silently diverging;
  `--write-shas` refreshes it after an intentional snapshot update.

## Checking for drift

```sh
DSH_CHECKOUT=/path/to/deepseek-harness pnpm run check:contracts
```

The check reads `versions.json`, compares the official package version and the
`sidechat.fork` signature / request / value fields with the local DSH checkout,
and exits non-zero when they differ. Without `DSH_CHECKOUT` it falls back to
`~/code/deepseek-harness`.

## Refreshing the snapshot

1. Update the DSH checkout (or install the newer `@deepseek-ai/dsh-client-ui-sidechat`).
2. Run `pnpm run check:contracts` and read the reported drift (an installed
   version missing from `sources[]` is reported as unsupported).
3. Copy the relevant declarations from the official `lib/typert.remote-client.d.ts`
   and `lib/types/types.d.ts` into `sidechat-client.d.ts` (keeping the header and
   structural `SessionId` note).
4. Update the matching entry in `sources[]` (or append a new one, change
   `target`), then run `node scripts/check-contracts.mjs --write-shas` to refresh
   `sha256`; update `vendoredAt`.
5. Run `pnpm run typecheck`, `pnpm test`, and `pnpm run build`.
