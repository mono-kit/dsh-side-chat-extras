# Side chat enhancements

English | [中文](README.zh.md)

Side chat enhancements is a companion bundle for the official experimental Side chat plugin
(`@deepseek-ai/dsh-client-ui-sidechat`). The official plugin owns side conversations,
including their Start-page and text-selection entries, shortcut, `/side` command, forking,
right-sidebar tab and conversation list.

This bundle adds:

- a one-time request to refresh the official default title after a side conversation's first
  user message, so the normal title provider can name it;
- a wider minimum for right-sidebar tab chips so numbered side-conversation titles stay readable;
- a plus control that becomes a menu when the current main conversation has closed, unarchived
  side conversations: the menu lists those conversations and reopens one in that pane. The
  Start-page action stays at the bottom only while the pane has no Start tab; with no closed
  conversations the add control keeps its native direct way to the Start page, and it is hidden
  when the pane has both a Start tab and nothing to list;
- an installation guide and version panel for the official plugin, with a one-time install prompt
  and feedback toast.

It is an enhancement layer, not a fork: it does not replace the official plugin, which must be
installed and enabled in the same DSH profile. The add-tab menu additionally needs the DSH
sidebar extension points listed under [Requirements and compatibility](#requirements-and-compatibility).

## Features

### Automatic naming after the first user message

The official plugin gives a side conversation a localized default title such as
`Side conversation` or `Side conversation (1)` (other locales use their own labels). That title
has a user source, which otherwise pins it and prevents the normal title provider from naming the
conversation. After the first user message in a side conversation, the Host asks
`sessionTitle` to refresh once, then stops watching that Session.

A side-chat fork inherits the main conversation's user messages in its seeded log. The Host
therefore limits the registered title provider's input during that refresh to messages from
`session.inheritedEventCount` onward, so the title is based on the side chat's own first message,
not the main conversation. If the registered provider is an all-prompts provider, the successful
title is then pinned so later messages cannot re-title it from the inherited history.

The Host recognizes the official plugin's localized default labels and their numbered forms,
plus the legacy `Side chat` / `Side chat N` labels. Edited and provider-generated titles are left
alone.

### Sidechat shortcut on Web macOS

Chrome consumes the official Side conversation default `Option+Command+S` before the page
receives it. On Web macOS this bundle therefore uses DSH's public `shortcuts.edit` API at
runtime to change the official `sidechat.new` binding to `Command+Shift+;`. The change is
written to DSH's shortcut preferences, so the settings row and the guide-card keycaps show
the new combination. The migration only runs while the command still has its unmodified
default binding; a user-selected shortcut or a user override of the default is left alone.
DSH Web does not allow the single-modifier form `Command+;`, so that combination is not used.

### Right-sidebar tab width

Right-sidebar tab chips have a 136px minimum width so longer side-conversation titles and
two-digit numbers remain readable beside the tab icon and close control.

### Closed side chats in the add-tab menu

The right-sidebar add control lists the current main conversation's closed, unarchived side
conversations, each with the same conversation glyph and warning/running status mark as its tab
title; selecting one reopens it in that pane. While the pane has no Start tab, the original Start
page action stays pinned at the bottom of the menu. If the pane already has a Start tab, that
action is omitted; the add control itself is hidden when the pane has a Start tab and there are no
closed unarchived side chats to show. With no closed sidechats and no Start tab, the add control
keeps its native behavior and opens the Start page directly.

The row list is five rows tall (newest first) and scrolls through every closed sidechat. It keeps a
stable scrollbar gutter and fades the top/bottom edge only while more rows continue that way. The
menu is slightly wider (236px), and the Start-page footer stays pinned.

Hovering or keyboard-focusing a row overlays its Rename and Archive icons over the end of the
label rather than reserving layout space; a gradient leads into the solid action surface so the
title stays masked under the icons. Arrow keys move only between sidechat rows; Tab moves through
the row actions and the other menu controls without activating the row. The Rename icon turns that
row into an inline editor that keeps the same 34px row height and text origin; its rounded field frame is
painted behind the text and does not affect layout. Enter or the save icon commits and closes the editor immediately; Escape or the cancel icon reverts,
and a changed title is also saved on blur. A rejected save reopens the editor with its inline error and restores the previous label. The submitted title is shown optimistically until the session summary refreshes, so the row does not flash the old label. After editing ends, the row's restored focus is treated as automatic and its hover presentation is reset
until the pointer next moves, so the hover-only actions do not remain visible. The committed title uses the same Host
`session/rename` Remote as the official dialog.

Archiving runs the official sidechat Archive action (including its running-work confirmation and
undo notice) and leaves the add-tab menu open, so several sidechats can be archived in a row.

The popup chrome is its own module: `src/client/popup-menu/` exports `PopupMenuList` with the
`PopupMenuRow`, `PopupMenuAction` and `PopupMenuRename` types. It owns the five-row scroller, edge
fades, hover/focus action overlay, keyboard loop and inline editor. `SideChatAddTabMenu` only maps
closed sidechat summaries and localized callbacks into those rows.

### Official plugin installation and version panel

The Side chat enhancements bundle page in **Plugins** includes an **Official Side chat plugin**
panel:

- shows the DSH-paired catalog version, the minimum supported version, the installed version and
  the current status;
- distinguishes: not installed, installed but disabled, version mismatch, enabled while waiting
  for activation, running, installed below the minimum, and a catalog target below the minimum;
- offers the matching action — install paired version, enable, update to the paired version or
  reactivate — and a **Check again** button with success/failure feedback;
- reads the installed state through the plugin-manager Remote (`listBundles`, filtered to the
  official package) and refreshes on `plugin-manager/changed` and after a `connection/reset`;
  it does not poll.

If the official plugin is missing, a one-time top notice per browser session offers the install
action; the Plugins-page status panel remains available as well. The install flows report their
progress and failures with the bundle's overlay toast.

## Requirements and compatibility

- The official `@deepseek-ai/dsh-client-ui-sidechat` plugin must be installed and enabled
  in the same profile for its features to work. This bundle does not list it in
  `dsh.client.inject`; it detects the official plugin at runtime through the
  `remote.sidechat` namespace and stays loaded with its install prompt when it is absent.
- DSH checks this bundle's `engines.dsh` field in `package.json` against the running DSH
  version before loading it. Update that range when the bundle moves to another DSH
  release.
- The add-tab menu relies on DSH's sidebar add-tab extension points:
  `sidebar.right.tab.add.actions` for the rows and the dock kit's `renderAddTab` hook
  for the custom add control. Archive uses DSH's `contextMenus` service and the official
  sidechat context-menu contribution; inline rename uses the `remote.session` namespace.
  On a DSH build without these extensions the rest of the bundle still loads, but the plus
  menu is unavailable.
- The official sidechat package is not an npm dependency of this bundle. Its installed
  version is read at runtime from `pluginManager.listBundles()` — `version` is the
  installed version and `installTarget.version` is the version paired with the current
  DSH build. The minimum this bundle accepts lives in
  [`official-sidechat.version.json`](official-sidechat.version.json); the installer and
  the status panel enforce it.
- `types.config.json` pins the official packages and versions used to generate
  `types/` for compilation. That is a build-time type source only — it does not change
  which copy of the official plugin the profile loads.

## Installation

Install this checkout into a profile with the DSH CLI:

```sh
dsh plugin --profile <profile> add /absolute/path/to/dsh-side-chat
```

or use **Plugins → Add plugin** with the checkout path. Then confirm that both
**Side chat enhancements** and the official **Side chat** plugin are enabled. In a Web profile
the install command is typically:

```sh
dsh plugin --profile web add /Users/mono/code/dsh-side-chat
```

After startup and after plugin-manager changes the bundle inspects the official plugin, not
just whether `remote.sidechat` exists. It prompts once per browser session for each detected
problem: not installed, installed but disabled, a version mismatch, or enabled but not active.
The one-time top notice opens an installation guide whose heading and primary action follow
that state — install, enable, update to the paired version, or activate. It also links to the
official package in **Plugins** and falls back to manual instructions when automatic
installation is unavailable. The guide can be reopened at any time from the Plugins-page status
panel or from the **Side chat setup guide** card on the right-sidebar Start page. The bundle is served from this repository (`link:` install), so rebuild after
changing `src/` — see [Development](#development).

## Usage

1. Open a side conversation through the official **Side conversation** entry (card,
   shortcut, text selection action or `/side`). The official plugin owns those entry
   points.
2. After the side conversation's first user message, the enhancement asks
   `sessionTitle` to refresh so the conversation receives a generated title.
3. Use the right-sidebar add control: it lists closed, unarchived side conversations
   and reopens one in that pane; the Start-page action is kept at the bottom only while
   the pane has no Start tab. With no closed side chats it takes the normal path to the
   Start page, and it is hidden once the pane has both a Start tab and no closed side chats.
4. If the official plugin is missing, disabled, or out of date, use the state-specific
   one-time notice or the **Plugins → Side chat enhancements** page to open the installation
   guide; that page also shows whether the plugin is installed, enabled, active and in sync
   with the currently paired version.

## Repository structure

```
.
├── package.json                    # bundle exports, dsh.bundle patch, dsh.client, engines.dsh
├── cordis.patch.yml                # inserts the monozx-sidechat-enhancements Host row
├── official-sidechat.version.json  # minimum official Side chat version (read at build time)
├── icon.svg                        # plugin icon
├── locale/                         # Plugin Manager metadata, one JSON per language
│   ├── en.json
│   ├── zh.json
│   ├── ja.json  es.json  fr.json  de.json  ru.json  pt.json
├── src/
│   ├── index.ts                    # Host half: automatic title refresh after the first user message
│   ├── title.ts                    # matches official localized default side-chat titles
│   ├── types.ts                    # plugin identity plus official Side chat surface names/types
│   └── client/
│       ├── index.ts                # Client apply: locale registration and feature mounting
│       ├── mount.ts                # registers the add-tab menu rows and tab-width stylesheet
│       ├── context.ts              # generated official Context alias and Disposer type
│       ├── locales.ts              # Dictionary type and all eight client dictionaries
│       ├── install-guide/          # self-contained install guide feature (see below)
│       │   ├── index.ts            # only public entry: registers the feature and starts health checks
│       │   ├── health.ts           # missing / disabled / outdated / pending classification
│       │   ├── install.ts          # inspect and install through the plugin-manager Remote
│       │   ├── state.ts            # official-plugin availability and version helpers
│       │   ├── Guide.tsx           # installation dialog
│       │   ├── GuideEntry.tsx      # conditional Start-page guide callout
│       │   ├── Panel.tsx           # Plugins-page status/install panel
│       │   ├── Toast.tsx           # install feedback toast
│       │   └── notices.ts          # notice store used by that toast
│       └── sidechat/               # add-tab menu rows and right-sidebar tab width stylesheet
├── tests/                          # vitest specs and the browser primitives stub
├── scripts/
│   ├── gen-types.mjs               # generates types/ from types.config.json
│   └── write-css-module-shim.mjs   # tsc-only shim for CSS module imports
├── types.config.json               # official package + version + declaration files used for types
├── tsconfig*.json                  # client, host and typecheck configurations
├── tsdown.config.ts                # Host build → lib/index.js (ESM)
├── tsdown.client.config.ts         # Client build → lib/client.js (closure-factory)
├── tsdown.css-modules.ts           # CSS Modules compiler plugin for the client bundle
├── vitest.config.ts
├── lib/                            # built artifacts, checked in for direct installs
└── types/                          # generated declarations (gitignored)
```

The Host row is `@monozx/dsh-sidechat-enhancements`; the Client bundle is served as
`./client`. `lib/client.js` uses the DSH closure-factory format
(`window.__ModuleLoader__.load({ id, factory, meta })`): `react`, `react-dom` and
`@deepseek-ai/dsh-client-ui-primitives/client` resolve from the browser module table,
while the rest of the client code — including CSS Modules — is bundled. The Host half is
a normal ESM module.

### Install-guide feature boundary

The complete official-plugin installation guide is isolated in `src/client/install-guide/`.
`index.ts` exports a single entry point, `startInstallGuideFeature(ctx, t)`, which owns the
health detection (missing / disabled / version mismatch / pending), the one-time notice, the
dialog, the conditional Start-page callout, the Plugins-page panel and their timers. The rest
of the Client entry only registers that feature and calls it; the guide does not import the
automatic-title or add-menu code. Its state classes and status presentation live with the
feature so changes to other enhancements cannot alter the guide's mounting or visibility.

## Development

Development expects Node.js and pnpm to be installed. The type generator needs network
access the first time it installs the official type packages.

### Install and common commands

```sh
pnpm install
pnpm run gen:types     # generate types/ from types.config.json (uses the npm cache under .cache/)
pnpm run typecheck     # regenerate types, write the CSS shim, tsc client+tests and host
pnpm test              # vitest run
pnpm run build         # generate types, then build lib/index.js and lib/client.js
pnpm run check:types   # regenerate to a temporary tree and diff against types/
```

`pnpm run watch` rebuilds only the Client bundle (`lib/client.js`) in watch mode; the
Host side must be rebuilt with `pnpm run build`. After changing `src/`, run
`pnpm run build` and refresh or restart the DSH page/profile as needed. `lib/` is
committed, so rebuild it before committing changes.

### How the build and type generation work

- `pnpm run gen:types` reads `types.config.json` (package name, version and declaration
  files). It installs those packages into a temporary project under `.cache/types-work`
  with npm, copies the declaration closure to `types/node_modules/`, and writes a
  facade at `types/index.d.ts` plus a resolution manifest at `types/versions.json`.
  `types/` and `.cache/` are gitignored.
- `src/client/locales.ts` and all CSS Modules feed the Client build. The CSS Modules
  plugin (`tsdown.css-modules.ts`) emits hashed class names and the stylesheet metadata
  that the renderer installs.
- The generated `types/` also drives TypeScript checking of every official surface the
  plugin uses. `tests/stubs/primitives-client.ts` stands in for the browser-provided
  Primitives module in Node tests.

### Updating for a new DSH / official Side chat release

1. Bump the versions in `types.config.json` to the ones the DSH release uses (the
   `@deepseek-ai/dsh-*` packages normally share the DSH version; `@deepseek-ai/cordis`
   follows its own version), and update the matching dev dependency in `package.json`
   where applicable (for example `@deepseek-ai/dsh-client-ui-primitives`).
2. Set `official-sidechat.version.json` → `minimumVersion` to the lowest official Side
   chat version this build supports.
3. Set `package.json` → `engines.dsh` to the DSH release range this bundle supports.
4. Run `pnpm run gen:types`, `pnpm run typecheck` and `pnpm test`; fix type or test-mock
   fallout, then `pnpm run build`.

The official sidechat package is detected at runtime rather than declared in
`dsh.client.inject`. `official-sidechat.version.json` is this bundle's own policy gate,
and DSH's own compatibility check reads `engines.dsh` (or, without it, DSH peer
dependency ranges).

### Localization

- `locale/<language>.json` supplies the Plugin Manager title/description. The bundle
  ships `en`, `zh`, `ja`, `es`, `fr`, `de`, `ru` and `pt`.
- `src/client/locales.ts` holds all Client copy in the `Dictionary` interface and eight
  dictionaries. `dictionaries` registers them with `ctx.locale.register(NS, locale,
  dictionary)`; all of them have their own complete translation (no English aliases).
- To add or change copy, update the `Dictionary` interface and every dictionary, add
  `locale/<language>.json` for the Plugin Manager metadata, then run `pnpm test` and
  `pnpm run typecheck`. `tests/locales.spec.ts` checks that every locale has the same
  non-empty key set, is not an alias, and has Plugin Manager metadata.

### Tests

The vitest suite covers the Host title listener and its fork-boundary input filter, client mount/apply wiring, the notice
store, locale dictionaries and Plugin Manager metadata, the add-tab menu slot registration,
the official-plugin install and version logic, and the sidechat shortcut migration. Use `pnpm test`. The browser Primitives module is aliased to a local
stub in `vitest.config.ts` so the tests run in Node.
