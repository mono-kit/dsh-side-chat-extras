# Side chat extras（DSH 插件）

在 DeepSeek Harness 的右侧栏 Start 页增加一个 **Side chat** 入口，每次点击通过
官方实验插件 `@deepseek-ai/dsh-client-ui-sidechat` 新开一个侧边对话（可同时开多个）。
本仓库是官方插件的增强层（extras），不是官方实现本身。

> **状态：M4。** 已完成 Start 页入口、快捷键、选中文字 Ask、设置页、失败提示、Host 侧序号持久化，以及官方插件缺失时的显式安装引导。
> 早期整体方案见[飞书设计文档](https://my.feishu.cn/docx/S0IodNi4Xo3TdZxzFwtcgKUGn3d)。

## 与官方插件的关系

本插件是官方实验插件的**伴生增强层**，不 fork、不修改官方代码：

- 官方插件负责侧边对话本身（fork 语义、右栏 tab、会话面板列表、`/side` 命令）；
- 本插件只通过公开/稳定的扩展点增加入口：右栏 guide 卡片 + 官方 `remote.sidechat.fork`；
- 因此官方插件必须在 profile 中启用；它未启用时本插件保持惰性（不显示卡片）。

官方面（`sidechat` tab kind、`dsh-resource://sidechat/session/…` 地址、`remote.sidechat`
命名空间）集中在 [`src/types.ts`](src/types.ts)，升级官方包时只需回归这一处。

## 目录（与官方插件同构）

```
.
├── package.json                  # dsh.bundle.patch、dsh.client、engines.dsh
├── official-sidechat.version.json # 官方 Side chat 最低版本（构建期读取）
├── cordis.patch.yml              # 把 mono-kit-side-chat-extras 行插进 profile 的 loader 树
├── tsconfig.json                 # 基础编译配置
├── tsconfig.client.json          # Client 半边 + tests
├── tsconfig.host.json            # Host 半边
├── tsdown.config.ts              # Host 构建（ESM）
├── tsdown.client.config.ts       # Client 构建（closure-factory 格式）
├── vitest.config.ts
├── locale/en.json                # Plugin Manager 标题 / 描述
├── locale/zh.json
├── icon.svg                      # 插件图标（36×36）
├── src/
│   ├── index.ts                  # Host 半边（标题 refresh，无 UI）
│   ├── title.ts                  # Client/Host 共用的标题常量与编号换算
│   ├── types.ts                  # 插件标识 + 官方侧聊面
│   ├── settings-shared.ts        # Host/Client 共用的 settings 命名空间与字段
│   └── client/
│       ├── index.ts              # apply / inject 入口
│       ├── mount.ts              # 各模块注册到 slots / shortcuts 的编排
│       ├── context.ts            # Client Context 类型别名与 Disposer
│       ├── locales.ts            # 客户端文案
│       ├── settings/             # 配置域
│       │   ├── store.ts          # Host 设置的 client mirror 与 mutation 队列
│       │   ├── SettingsPage.tsx  # Settings → General → Interaction 表单
│       │   └── settings.module.css
│       ├── official/             # 官方 Side chat 生命周期域
│       │   ├── state.ts          # 最低版本、安装状态 store
│       │   ├── install.ts        # 检测/安装/更新/启用
│       │   ├── Panel.tsx         # 插件页版本与安装状态面板
│       │   └── panel.module.css
│       ├── sidechat/             # 侧聊创建域
│       │   ├── create.ts         # fork + 打开官方 tab
│       │   ├── title.ts          # 默认标题与序号账本
│       │   └── shortcut.ts       # 快捷键 id 与平台按键
│       ├── selection/            # 选中文字后的 Ask 动作
│       │   ├── Ask.tsx
│       │   └── selection.module.css
│       ├── guide/                # Start 页入口域
│       │   ├── Guide.tsx         # 侧聊卡片
│       │   ├── guide.module.css  # 卡片样式
│       │   └── icon.tsx          # 自绘图标
│       └── feedback/             # 反馈域
│           ├── notices.ts        # 共享 notice store
│           ├── failures.ts       # 失败原因文案映射
│           ├── Toast.tsx         # 顶部 toast 渲染
│           └── toast.module.css
├── types.config.json             # 官方类型来源配置（包名 / 版本 / 类型文件）
├── scripts/gen-types.mjs         # 生成 types/（npm install 闭包 → d.ts + node_modules 布局）
├── scripts/write-css-module-shim.mjs # tsc-only CSS module shim
├── types/                        # 生成产物（gitignored，顶部目录不提交）
├── tests/                        # vitest 单测
└── lib/                          # 构建产物（随仓库提交，便于直接从 git 安装）
```

## 开发

```sh
pnpm install            # 仅开发依赖：tsdown / typescript / vitest / react types
pnpm run gen:types      # 由 types.config.json 生成 types/（首次会 npm install 拉依赖类型）
pnpm run check:types    # 重新生成到临时目录并 diff types/（CI 用）
pnpm run build          # 先生成 types/，再构建 lib/index.js + lib/client.js
pnpm run typecheck      # 先生成 types/，再 tsc client + host
pnpm test               # vitest（类型只在编译期使用，测试无需先生成）
pnpm run watch          # 监听 Client 构建
```

Client 产物是 Harness 的 closure-factory 格式：
`window.__ModuleLoader__.load({ id, factory, meta })`；`react` / `react/jsx-runtime` 从浏览器
模块表解析，其余都打进 bundle；`meta().stylesheets` 携带 CSS Modules 产物，由 renderer 安装。
Host 半边监听 `session/event`，在 side chat 的首条用户消息后解除默认标题 pin，交给官方 session title provider 自动命名。

## 当前能力

- 右侧栏 Start 页的 **Side chat** 卡片（含当前快捷键提示）；
- `Command+;`（macOS；其他平台为 `Ctrl+;`）从当前**有内容**的主会话新开侧聊；空白会话不触发；属于只读 fixed 快捷键；
- 新侧聊默认标题 `Side chat` / `Side chat 2`…（每个打开的 side chat tab 占一个序号，新 tab 补最小空号；关闭后释放，有内容也占号），首条用户消息后按官方 session title 自动命名；
- 每次点击/快捷键都从当时的最新事件 fork 一个独立分支；
- General → Interaction 里的「侧聊扩展」设置项：Ask 开关、复用 active 侧聊开关（switch 样式，右侧对齐）；配置写入 Host profile；
- 创建/引用失败会显示底部 toast；
- 序号账本保存在 Host profile 配置中，页面刷新后继续补最小空号；
- 未安装官方 side chat 插件时，Start 页卡片显示「安装官方插件」按钮；用户点击后调用 plugin-manager Remote 安装/启用，不会静默安装；
- 选中主会话文字后，弹窗是单个 pill：「Quote text | Ask in side chat」：
  - Quote text 保持官方行为、排在前面；
  - Ask in side chat 优先把选中文字作为引用写入**当前 active 的侧聊输入框**；没有 active 侧聊时才新开一个；不自动发送；
  - 在 side chat 自己里面选中文字时不显示 Ask，只保留 Quote。

## 安装与验证

用运行中的 DSH（App 内 Plugins 页或对应版本的 `dsh plugin`）安装本目录：

```sh
dsh plugin --profile web add /Users/mono/code/dsh-side-chat
```

验证：右侧栏 Start 页出现 **Side chat** 卡片（在 Workspace files、New terminal 之后）；
点击后官方侧聊 tab 打开，连续点击会创建多个独立侧聊；主会话记录不受影响。
如果没有官方 side chat 插件，卡片会显示安装引导；点击后在用户确认下安装并启用。
选中主会话文字后点「Ask sidechat」，新侧聊输入框应出现引用块。

## 需求与验收文档

- [需求拆解](docs/requirements.md)
- [验收测试](docs/acceptance.md)

## M4：官方插件缺失时的安装引导

- Start 页卡片在 `remote.sidechat` 缺失时显示「需要安装官方 Side chat 插件」；
- 点击卡片调用 `ctx.remote.pluginManager`：
  - 未安装 → 用 catalog 的 `installTarget` 或包名安装，`expected` 锁定官方版本；
  - 已安装未启用 → `setBundleEnabled`；
  - 已安装且已启用但官方 Remote 未出现 → 重组 bundle；4.5s 内仍未激活则提示重启 DSH，卡片恢复可重试；
- 安装请求只在用户点击后发起，不做静默安装；
- 插件页提供官方 Side chat 的**版本/安装状态**面板：检测已安装版本是否与当前 DSH catalog 对应版本一致，可安装/更新/启用/重新激活；
- 安装结果通过顶部 toast 反馈，失败保留重试入口；
- 监听 `plugin-manager/changed` 事件刷新官方 Remote 状态，用户安装/卸载/启用官方插件时卡片自动切换；仅在拿不到该事件时用 5s 轮询兜底；
- 缺失时首次进入会话额外显示一次带「安装官方插件」操作的顶部提示；
- Ask/复用等行为偏好只放在 Settings → General → Interaction，不在插件页重复。

## M3：设置、失败提示与 Host 持久化

- 设置页注册 `settings.section`，读写本插件 entry 的 Host Config；
- `askInSideChat` 控制选中浮层是否显示 Ask；`reuseActiveSideChat` 控制是否优先复用 active 侧聊；
- 创建/引用失败通过 `shell.overlay` toast 提示；
- `ordinals` 账本作为 Host Config 字段保存，客户端通过 `remote.settings` 读写，页面刷新后继续使用。

## 官方类型生成

`types/` 不提交到仓库，由 [`types.config.json`](./types.config.json) 生成。配置只需要写包名、版本号和要用的类型文件（可列多个包），**版本必填**：

```json
{
  "packages": [
    {
      "package": "@deepseek-ai/dsh-client-ui-sidechat",
      "version": "0.2.3-alpha.4",
      "files": [
        "lib/typert.remote-client.d.ts",
        "lib/types/types.d.ts"
      ]
    },
    {
      "package": "@deepseek-ai/dsh-api-session-controller",
      "version": "0.2.3-alpha.4",
      "files": [
        "lib/types/client/index.d.ts"
      ]
    }
  ]
}
```

`pnpm run gen:types` 会：

1. 在一个临时工程里 `npm install` 配置的包（npm 会按依赖/peerDependencies 解析整棵依赖树，和 node_modules 一致）；
2. 把 `types/` 生成为：
   - `types/<package>/<file>`：配置里列出的类型文件
   - `types/node_modules/**`：依赖闭包里所有 `.d.ts` 与 `package.json`，保留原始包布局；TypeScript 按 node_modules 规则解析，因此不需要手写 shim
   - `types/index.d.ts`：给 `src/types.ts` 用的 facade（re-export 配置文件和 `RemoteResult` / `TypertRemoteNamespaceMap` / `Context` 等官方类型）
   - `types/versions.json`：记录实际解析版本、文件 sha256、配置 hash
3. 生成是幂等的；`typecheck` / `build` 会先跑生成，`check:types` 用于 CI 比对（`versions.json` 不含时间戳，保证可复现）。

`src/types.ts` 里没有手写契约：`SideChatRemote` 取生成的 `TypertRemoteNamespaceMap['sidechat']`，`SessionsService` 取官方 `ISessions`，`RemoteResult` / request / value / `Context` 也都来自生成类型。

升级官方包时改 `types.config.json` 的 `version`，再跑 `pnpm run gen:types`（或直接 `typecheck` / `build`）即可；`types/` 与 `.cache/` 都已 gitignore。

## 官方插件兼容性

最低支持版本放在仓库根目录的 [`official-sidechat.version.json`](./official-sidechat.version.json)，改版本只需改这个文件后重新 `build`。本 bundle **没有**在 `package.json` 中声明官方 Side chat 的 peerDependency；`dsh.client.inject` 只负责 Client bundle 激活顺序，不带版本约束。实际的运行时要求是：

- 官方插件版本必须等于当前 DSH catalog 的 `installTarget.version`；
- `types.config.json` 里的 `0.2.3-alpha.4` 只固定构建期类型；
- `OFFICIAL_VERSION` 只是 catalog 没有给出目标版本时的回退值。

安装器会拒绝低于 `minimumVersion` 的 catalog 目标版本；插件页同时显示最低版本，低于要求时安装/更新按钮不可用。注意构建会把这个 JSON 的值打包进 `lib/client.js`，修改后需要重新 build/安装。
