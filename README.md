# Side chat enhancements

English | [中文](README.zh.md)

Side chat enhancements is a companion bundle for the official experimental Side chat plugin
(`@deepseek-ai/dsh-client-ui-sidechat`). The official plugin owns the side conversation
itself — forking, the right-sidebar tab, the conversation list and the `/side` command.
This bundle adds entry points and polish around it:

- a **Side chat** card on the right-sidebar Start page;
- a `Command+;` (macOS) / `Ctrl+;` shortcut for a new side chat;
- numbered default titles and automatic session naming after the first user message;
- **Ask in side chat** for selected text;
- settings for the Ask behavior and side-chat reuse;
- clear failure notices;
- an installation and version panel for the official plugin it builds on.

It is an enhancement layer, not a fork: it does not modify the official plugin and
requires that plugin to be installed and enabled in the same DSH profile. Without it,
this bundle stays loaded but inert and offers an explicit install action.

## Features

### Start-page card

- Adds a **Side chat** card to the right-sidebar **Start** page, after
  Workspace files and New terminal (guide order 30).
- Shows the current shortcut keycaps.
- Clicks start a side conversation for the currently mounted main conversation.
- Hidden when that conversation cannot be a source: blank conversations, subagent
  conversations and side conversations.
- Without the official side-chat plugin the card shows an installation hint and an
  **Install official plugin** action instead. Installation only starts after the user
  clicks; it never installs silently.

### Keyboard shortcut

- `Command+;` on macOS, `Ctrl+;` on other platforms.
- Works only when the mounted main conversation is non-blank and is not a subagent or
  side conversation. The shortcut is ignored in modals and in terminals, and ignores key
  repeats, IME composition and keys that were already handled.
- The Start-page card displays these keycaps.

### Default titles and automatic naming

- New side chats are titled `Side chat`, `Side chat 2`, … in order. The next creation
  takes the smallest free ordinal among the source conversation's open side-chat tabs.
- An open tab keeps its ordinal after its title is auto-generated or edited; closing the
  tab releases the number.
- The ordinal ledger is stored per source conversation in the Host profile config
  (`askInSideChat`, `reuseActiveSideChat`, `ordinals`), so numbers survive a page reload.
- After the first user message in a side chat, the Host asks `sessionTitle` to refresh
  once, releasing the default title so the normal session title provider can name the
  conversation. The refresh is attempted at most once per side-chat session.

### Ask from selected text

- Selecting text in a main conversation shows the shipped **Quote text** action and an
  additional **Ask in side chat** action.
- **Ask in side chat** puts the selection into a side-chat composer as a quote. It reuses
  the active side chat when there is one; with no active side chat (or with reuse turned
  off) it forks a new side chat first. The text is left in the composer and is **not
  sent automatically**.
- In a side conversation itself, selected text only offers the shipped Quote text action.
- If creating the side chat or inserting the quote fails, a toast explains what happened.

### Settings

Settings → General → Interaction → Side chat enhancements provides two switches, both on by
default:

- **Show Ask in side chat in the text selection surface** — turn it off to keep only the
  shipped Quote text action.
- **Reuse the active side chat when asking** — turn it off so every Ask forks a new side
  chat.

The switches write live values to the Host profile config; no restart is required. If
Host settings are unavailable, the UI keeps the change on the current page only and says
so.

### Failure feedback

The shell overlay shows a toast for creation and quote failures, for example when a
conversation has no started turn, when its source is invalid, when the source session is
gone, or when the official plugin is not active. There is one shared toast store; notices
with an action stay longer.

### Official plugin installation and version panel

The Side chat enhancements bundle page in **Plugins** includes an **Official Side chat plugin**
panel:

- shows the DSH-paired catalog version, the minimum supported version, the installed
  version and the current status;
- states it distinguishes: not installed, installed but disabled, version mismatch,
  enabled while waiting for activation, running, installed below the minimum, and a
  catalog target below the minimum;
- offers the matching action — install paired version, enable, update to the paired
  version or reactivate — and a **Check again** button with success/failure feedback;
- reads the installed state through the plugin-manager Remote (`listBundles`) and
  listens for `plugin-manager/changed`; it also polls every five seconds as a fallback.

If the official plugin is missing, the Start-page card shows the install guide, and a
one-time top notice (per browser session) offers the same action.

## Requirements and compatibility

- The official `@deepseek-ai/dsh-client-ui-sidechat` plugin must be installed and enabled
  in the same profile for its features to work. This bundle does not list it in
  `dsh.client.inject`; it detects the official plugin at runtime through the
  `remote.sidechat` namespace and stays loaded with its install prompt when it is absent.
- DSH checks this bundle's `engines.dsh` field in `package.json` against the running DSH
  version before loading it. Update that range when the bundle moves to another DSH
  release.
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

If the official plugin is not installed yet, open the Start page's Side chat card and
use its install action, or install and enable it from **Plugins**. The bundle is served
from this repository (`link:` install), so rebuild after changing `src/` — see
[Development](#development).

## Usage

1. Open a main conversation that has at least one message, and open the right sidebar's
   **Start** page.
2. Click **Side chat**, or press `Command+;` (`Ctrl+;` outside macOS). A new side-chat tab
   opens with a numbered default title.
3. Send a message in the side chat. After its first user message it receives an
   automatically generated title through the normal session title provider. Repeating
   the action creates `Side chat 2`, `Side chat 3`, …; the smallest free number is reused
   after a tab is closed.
4. To ask about a passage, select text in a main conversation and choose
   **Ask in side chat**. If an active side chat exists it receives the quote; otherwise a
   new side chat is forked from the selected conversation. Review the quote in the
   composer and send it yourself.
5. Change the Ask toggle or active-side-chat reuse behavior in
   **Settings → General → Interaction → Side chat enhancements**.
6. Use the **Plugins → Side chat enhancements** page to see whether the official plugin is
   installed, enabled, active and in sync with the currently paired version.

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
│   ├── title.ts                    # shared default-title constant, pattern and index helpers
│   ├── types.ts                    # plugin identity plus official Side chat surface names/types
│   ├── settings-shared.ts          # shared settings namespace and preference shapes
│   └── client/
│       ├── index.ts                # Client apply: locale registration, settings load, lifecycle
│       ├── mount.ts                # registers the card, settings row, Ask slot, toast and shortcut
│       ├── context.ts              # generated official Context alias and Disposer type
│       ├── locales.ts              # Dictionary type and all eight client dictionaries
│       ├── guide/                  # Start-page card component, styles and icon
│       ├── sidechat/               # fork + default title + ordinal ledger + shortcut keys
│       ├── selection/              # selection action UI (Quote text | Ask in side chat)
│       ├── settings/               # settings store (Host mirror + mutation queue) and settings UI
│       ├── official/               # official plugin availability/status, install logic and panel
│       └── feedback/               # shared notice store, Toast component and failure-message mapping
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

The vitest suite covers the Host title listener, client mount/apply wiring, settings
store, side-chat title numbering, fork/quote flows, failure-message mapping, the notice
store, locale dictionaries and Plugin Manager metadata, and the official-plugin install
and version logic. Use `pnpm test`. The browser Primitives module is aliased to a local
stub in `vitest.config.ts` so the tests run in Node.
