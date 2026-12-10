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
2. Run `pnpm run check:contracts` and read the reported drift.
3. Copy the relevant declarations from the official `lib/typert.remote-client.d.ts`
   and `lib/types/types.d.ts` into `sidechat-client.d.ts` (keeping the header and
   structural `SessionId` note).
4. Update `versions.json` (`source.version`, `source.dshVersion`, `vendoredAt`).
5. Run `pnpm run typecheck`, `pnpm test`, and `pnpm run build`.
