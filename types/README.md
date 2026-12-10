# Vendored official contracts

This directory pins the parts of official Client APIs that this standalone
bundle consumes. Each official package gets its own directory named after the
package, holding the vendored files by their source file name:

```
types/
├── versions.json                              # supported versions + vendored files
├── README.md
└── @deepseek-ai/
    └── dsh-client-ui-sidechat/
        ├── typert.remote-client.d.ts           # lib/typert.remote-client.d.ts
        └── types.d.ts                          # lib/types/types.d.ts
```

The version is recorded in [`versions.json`](./versions.json), **not** in
`package.json`: this bundle does not depend on `@deepseek-ai` packages at build
time or runtime. The snapshot intentionally targets only the newest published
DSH client package (currently `0.2.3-alpha.4`, npm `alpha`); older versions are
not supported unless listed in `sources[]`.

## Manifest layout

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
          "vendored": "types/@deepseek-ai/dsh-client-ui-sidechat/typert.remote-client.d.ts",
          "sources": ["lib/typert.remote-client.d.ts"],
          "sha256": "…"
        },
        {
          "vendored": "types/@deepseek-ai/dsh-client-ui-sidechat/types.d.ts",
          "sources": ["lib/types/types.d.ts"],
          "sha256": "…"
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
  version. A future compatible release can reference the **same** vendored files
  from another source entry; when the contract differs, add versioned files
  (e.g. `typert.remote-client-0.2.4.d.ts`) and point that entry (and `target`)
  at them.
- The top-level `target` keeps one stable file path for `src/types.ts`; switching
  to a newer version is a manifest edit plus the vendored files, not a source
  import change.
- `sha256` makes an accidental hand edit fail CI instead of silently diverging;
  `--write-shas` refreshes it after an intentional snapshot update.

## Checking for drift

```sh
DSH_CHECKOUT=/path/to/deepseek-harness pnpm run check:contracts
```

The check reads `versions.json`, verifies the vendored file hashes, compares the
installed official package version against `sources[]`, and checks the
`sidechat.fork` signature / request / value fields with the local DSH checkout.
Exit codes: `0` match, `1` drift, `2` setup problem.

## Refreshing the snapshot

1. Update the DSH checkout (or install the newer `@deepseek-ai/dsh-client-ui-sidechat`).
2. Run `pnpm run check:contracts` and read the reported drift (an installed
   version missing from `sources[]` is reported as unsupported).
3. Copy the relevant declarations from the official `lib/typert.remote-client.d.ts`
   and `lib/types/types.d.ts` into the files above (keeping the header and
   structural `SessionId` note).
4. Update the matching entry in `sources[]` (or append a new one, change
   `target`), then run `node scripts/check-contracts.mjs --write-shas` to refresh
   `sha256`; update `vendoredAt`.
5. Run `pnpm run typecheck`, `pnpm test`, and `pnpm run build`.
