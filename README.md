# Side chat extras（DSH 插件）

在 DeepSeek Harness 的右侧栏 Start 页增加一个 **Side chat** 入口，每次点击通过
官方实验插件 `@deepseek-ai/dsh-client-ui-sidechat` 新开一个侧边对话（可同时开多个）。
本仓库是官方插件的增强层（extras），不是官方实现本身。

> **状态：M1。** 已完成 Start 页入口与「每点一次新开一个侧边对话」。选中文字弹窗的
> 「Ask sidechat」按钮是 M2（需要替换 message-quotes 的 `quote` 弹窗槽位）。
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
├── package.json            # dsh.bundle.patch、dsh.client、engines.dsh
├── cordis.patch.yml        # 把 side-chat 行插进 profile 的 loader 树
├── tsconfig.json           # 基础编译配置
├── tsconfig.client.json    # Client 半边 + tests
├── tsconfig.host.json      # Host 半边
├── tsdown.config.ts        # Host 构建（ESM）
├── tsdown.client.config.ts # Client 构建（closure-factory 格式）
├── vitest.config.ts
├── locale/en.json          # Plugin Manager 标题 / 描述
├── locale/zh.json
├── icon.svg                # 插件图标（36×36）
├── src/
│   ├── index.ts            # Host 半边（仅占位，无行为）
│   ├── types.ts            # 插件标识 + 官方侧聊面
│   └── client/
│       ├── index.ts        # apply / inject 入口
│       ├── mount.ts        # guide 卡片与 tab 类型注册
│       ├── guide.tsx       # Start 页卡片组件
│       ├── guide.module.css # 卡片样式（CSS Modules，由 loader 注入）
│       ├── sidechat.ts     # fork + 打开官方 tab
│       ├── icon.tsx        # 自绘图标
│       ├── locales.ts      # 客户端文案
│       └── context.ts      # 使用的 Client 上下文结构类型
├── types/official/         # 官方 sidechat Client 契约快照（版本见 versions.json）
├── tests/                  # vitest 单测
└── lib/                    # 构建产物（随仓库提交，便于直接从 git 安装）
```

## 开发

```sh
pnpm install           # 仅开发依赖：tsdown / typescript / vitest / react types
pnpm run build         # lib/index.js + lib/client.js
pnpm run typecheck     # tsc -p tsconfig.client.json && tsc -p tsconfig.host.json
pnpm run check:contracts # 对比 vendor 契约与本地 DSH checkout（DSH_CHECKOUT）
pnpm test              # vitest
pnpm run watch         # 监听 Client 构建
```

Client 产物是 Harness 的 closure-factory 格式：
`window.__ModuleLoader__.load({ id, factory })`；`react` / `react/jsx-runtime` 从浏览器
模块表解析，其余都打进 bundle。Host 半边只有占位 `apply`，让包可以作为 bundle row 挂载。

## 安装与验证

用运行中的 DSH（App 内 Plugins 页或对应版本的 `dsh plugin`）安装本目录：

```sh
dsh plugin --profile web add /Users/mono/code/dsh-side-chat
```

验证：右侧栏 Start 页出现 **Side chat** 卡片（在 Workspace files、New terminal 之后）；
点击后官方侧聊 tab 打开，连续点击会创建多个独立侧聊；主会话记录不受影响。

## 后续（M2）

- 选中文字弹窗增加「Ask sidechat」：替换 `conversation.chat.text-interaction` 的
  `quote` 槽位，渲染「Quote text + Ask sidechat」两个按钮；
- Ask 时通过 `ctx.conversation.input.for(binding.ctx).insertQuote(text)` 把引用写入
  新侧聊输入框（与 Quote text 相同的原子引用样式）。

## 官方契约快照

`types/official/` 存的是官方 `@deepseek-ai/dsh-client-ui-sidechat` 的 Client
契约（`sidechat.fork` 的 `RemoteResult` 信封、request/value 字段）。版本记录在
[`types/official/versions.json`](./types/official/versions.json) 的 `sources[]`
里（`target` 指向当前使用的版本；每个 source 自带 `files[]` 和 `sha256`），
**不**写进 `package.json`：本插件不依赖任何 `@deepseek-ai` 包。

`sources[]` 同时是已支持版本白名单；当前只列最新发布版本。DSH 或官方插件升级后：

```sh
DSH_CHECKOUT=/Users/mono/code/deepseek-harness pnpm run check:contracts
```

按输出的 drift 更新 `types/official/sidechat-client.d.ts` 和 `versions.json`（必要时追加 source 条目 / 版本化文件，并用 `node scripts/check-contracts.mjs --write-shas` 刷新 hash），再跑
`typecheck` / `test` / `build`。详细步骤见 `types/official/README.md`。
