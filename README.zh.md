# Side chat enhancements（侧聊增强）

[English](README.md) | 中文

Side chat enhancements 是官方实验插件 `@deepseek-ai/dsh-client-ui-sidechat` 的伴生增强层。
官方插件负责侧聊本身——fork、右侧栏 tab、侧聊列表和 `/side` 命令；本插件在它之上
提供更顺手的入口和体验：

- 右侧栏 Start 页的 **Side chat** 卡片；
- `Command+;`（macOS）/ `Ctrl+;`（其他平台）新建侧聊；
- `Side chat`、`Side chat 2`… 默认标题，以及首条用户消息后的自动命名；
- 选中文字的 **Ask in side chat**；
- Ask 行为和侧聊复用方式的设置项；
- 创建/写入引用的失败提示；
- 官方插件的安装引导以及版本/状态面板。

本插件是增强层而不是 fork：不修改官方插件，并要求官方插件在同一个 DSH profile 中
已安装并启用。官方插件缺失时，本插件保持加载但不显示侧聊入口（惰性），同时提供
显式的安装引导。

## 功能

### Start 页入口卡片

- 在右侧栏 **Start** 页、Workspace files 和 New terminal 之后，增加一个
  **Side chat** 卡片（guide 顺序 30）。
- 卡片右侧显示当前平台的快捷键键帽。
- 点击后为当前挂载的主会话新建侧聊。
- 不能作为源会话时自动隐藏：空白会话、subagent 会话和侧聊都不可作为源。
- 官方侧聊插件缺失时，卡片显示安装提示和 **安装官方插件** 操作。安装只在用户点击后
  发起，绝不静默安装。

### 快捷键

- macOS 为 `Command+;`，其他平台为 `Ctrl+;`。
- 仅当当前挂载的主会话非空，且不是 subagent 或侧聊时生效；弹窗和终端里不拦截，
  忽略按键重复、输入法组合和已被处理的按键。
- Start 页卡片会展示对应的键帽。

### 默认标题与自动命名

- 新侧聊按顺序默认命名 `Side chat`、`Side chat 2`…；每次创建都取源会话当前打开的
  侧聊 tab 中最小的空号。
- tab 打开期间即使标题被自动生成或手动改写，仍占用原序号；关闭 tab 后才释放该序号。
- 序号账本按源会话保存在 Host profile 配置中（`askInSideChat`、
  `reuseActiveSideChat`、`ordinals`），刷新页面后仍能接着补最小空号。
- 侧聊的首条用户消息之后，Host 会让 `sessionTitle` 刷新一次，解除默认标题的固定，
  交给正常的会话标题 provider 自动命名。每个侧聊会话最多尝试刷新一次。

### 选中文字 Ask

- 在主会话选中文字后，弹层同时提供官方的 **Quote text** 和新增的
  **Ask in side chat**。
- **Ask in side chat** 会把选中文字作为引用写入侧聊输入框：有 active 的侧聊时优先
  复用；没有 active 侧聊（或关闭了复用）时，先从当前会话 fork 一个新侧聊。引用只会
  留在输入框里，**不会自动发送**。
- 在侧聊内部选中文字时，只保留官方的 Quote text 操作。
- 创建侧聊或写入引用失败时，会用 toast 说明原因。

### 设置

**Settings → General → Interaction → Side chat enhancements** 提供两个开关，默认都开启：

- **在选中文字浮层显示 Ask in side chat**：关闭后只保留官方的 Quote text 操作。
- **Ask 时优先复用当前 active 的侧聊**：关闭后每次 Ask 都会新建侧聊。

开关通过 Host 的 profile 配置实时持久化，无需重启。Host 设置服务不可用时，修改只
保存在当前页面，并在界面上明确提示。

### 失败反馈

创建侧聊、写入引用失败时，shell overlay 会显示 toast：例如源会话还没有已开始的
轮次、源会话类型不合法、源会话已不存在、官方插件未激活等。所有提示共用一个 toast
store；带操作按钮的提示停留时间更长。

### 官方插件安装与版本面板

**Plugins** 中的 Side chat enhancements bundle 页面包含 **官方 Side chat 插件** 面板：

- 显示当前 DSH catalog 配对的版本、最低支持版本、已安装版本和当前状态；
- 区分未安装、已安装未启用、版本不匹配、已启用等待激活、运行中、已安装版本低于
  最低要求、catalog 目标版本低于最低要求；
- 提供对应操作——安装对应版本、启用、更新到对应版本、重新激活——以及带成功/失败
  反馈的 **重新检测** 按钮；
- 通过 plugin-manager Remote 的 `listBundles` 读取安装状态，监听
  `plugin-manager/changed` 事件，并以每 5 秒轮询作为兜底。

官方插件缺失时，Start 页卡片显示安装引导；每个浏览器会话首次遇到该情况时，还会在
顶部显示一次带安装操作的提示。

## 依赖与兼容性

- 同一个 profile 中必须安装并启用官方 `@deepseek-ai/dsh-client-ui-sidechat` 插件，
  其功能才会生效。本插件没有把它列在 `dsh.client.inject` 中，而是在运行时通过
  `remote.sidechat` 命名空间检测；官方插件缺失时，本插件仍会加载并显示安装引导。
- DSH 加载本插件前，会用 `package.json` 的 `engines.dsh` 对照当前 DSH 版本；本插件
  切换到新的 DSH 发布线时要同步更新这个范围。
- 官方 sidechat 包不是本插件的 npm 依赖。运行时会通过
  `pluginManager.listBundles()` 读取它的实际版本：`version` 是已安装版本，
  `installTarget.version` 是当前 DSH 构建配对的版本。本插件允许的最低官方版本写在
  [`official-sidechat.version.json`](official-sidechat.version.json)，由安装流程和
  状态面板负责校验。
- `types.config.json` 固定的是编译期生成 `types/` 所用的官方包及版本，只是构建期
  类型来源，不决定 profile 实际加载哪份官方插件。

## 安装

用 DSH CLI 把本仓库安装到 profile：

```sh
dsh plugin --profile <profile> add /absolute/path/to/dsh-side-chat
```

也可以在 **Plugins → Add plugin** 中选择本仓库路径。安装后确认 **Side chat enhancements**
和官方 **Side chat** 两个插件都已启用。Web profile 下通常是：

```sh
dsh plugin --profile web add /Users/mono/code/dsh-side-chat
```

如果官方插件还没装，可以打开 Start 页的 Side chat 卡片点击安装操作，或到 **Plugins**
里安装并启用它。开发时本插件以 `link:` 方式从仓库加载，修改 `src/` 后要先
`pnpm run build`，详见[开发](#开发)。

## 使用

1. 打开一个至少发过一条消息的主会话，并打开右侧栏的 **Start** 页。
2. 点击 **Side chat**，或按 `Command+;`（非 macOS 为 `Ctrl+;`）。会新开一个带默认
   编号标题的侧聊 tab。
3. 在侧聊里发送消息。首条用户消息之后，它会被正常会话标题 provider 自动命名。重复
   上面操作会得到 `Side chat 2`、`Side chat 3`…；tab 关闭后序号可被重新使用。
4. 想针对某段话提问时，在主会话选中文字并点 **Ask in side chat**。有 active 侧聊
   就写入它的输入框，没有就 fork 一个新侧聊；检查引用后自行发送。
5. 在 **Settings → General → Interaction → Side chat enhancements** 调整 Ask 开关和是否
   复用 active 侧聊。
6. 在 **Plugins → Side chat enhancements** 页面查看官方插件是否已安装、已启用、已激活、
   是否与当前 DSH 配对的版本一致。

## 仓库结构

```
.
├── package.json                    # bundle exports、dsh.bundle patch、dsh.client、engines.dsh
├── cordis.patch.yml                # 插入 monozx-sidechat-enhancements Host 行
├── official-sidechat.version.json  # 官方 Side chat 最低版本（构建期读取）
├── icon.svg                        # 插件图标
├── locale/                         # Plugin Manager 元数据，每种语言一个 JSON
│   ├── en.json
│   ├── zh.json
│   ├── ja.json  es.json  fr.json  de.json  ru.json  pt.json
├── src/
│   ├── index.ts                    # Host 半边：首条用户消息后自动刷新标题
│   ├── title.ts                    # 共用默认标题常量、匹配模式和序号换算
│   ├── types.ts                    # 插件标识与官方 Side chat 接口名/类型
│   ├── settings-shared.ts          # 共用设置命名空间与偏好类型
│   └── client/
│       ├── index.ts                # Client apply：注册语言、加载设置、挂载生命周期
│       ├── mount.ts                # 注册卡片、设置项、Ask slot、toast 和快捷键
│       ├── context.ts              # 生成的官方 Context 别名和 Disposer 类型
│       ├── locales.ts              # Dictionary 类型和 8 种语言的客户端文案
│       ├── guide/                  # Start 页卡片组件、样式与图标
│       ├── sidechat/               # fork + 默认标题 + 序号账本 + 快捷键键帽
│       ├── selection/              # 选中文字后的操作界面（Quote text | Ask in side chat）
│       ├── settings/               # 设置 store（Host 镜像 + 写入队列）与设置 UI
│       ├── official/               # 官方插件可用性/版本状态、安装逻辑与面板
│       └── feedback/               # 共用 notice store、Toast 组件和失败文案映射
├── tests/                          # vitest 测试和浏览器 primitives stub
├── scripts/
│   ├── gen-types.mjs               # 按 types.config.json 生成 types/
│   └── write-css-module-shim.mjs   # tsc 专用的 CSS module 类型 shim
├── types.config.json               # 生成类型使用的官方包、版本和声明文件
├── tsconfig*.json                  # client、host 与类型检查配置
├── tsdown.config.ts                # Host 构建 → lib/index.js（ESM）
├── tsdown.client.config.ts         # Client 构建 → lib/client.js（closure-factory）
├── tsdown.css-modules.ts           # Client bundle 的 CSS Modules 编译插件
├── vitest.config.ts
├── lib/                            # 构建产物，随仓库提交以便直接安装
└── types/                          # 生成的官方声明（gitignored）
```

Host 行是 `@monozx/dsh-sidechat-enhancements`，Client bundle 从 `./client` 提供。
`lib/client.js` 使用 DSH 的 closure-factory 格式
（`window.__ModuleLoader__.load({ id, factory, meta })`）：`react`、`react-dom` 和
`@deepseek-ai/dsh-client-ui-primitives/client` 从浏览器模块表解析，其余客户端代码
（包括 CSS Modules）打进 bundle。Host 半边是普通 ESM 模块。

## 开发

开发环境需要 Node.js 和 pnpm。首次运行类型生成器时会联网安装官方类型包。

### 安装与常用命令

```sh
pnpm install
pnpm run gen:types     # 按 types.config.json 生成 types/（npm 缓存位于 .cache/）
pnpm run typecheck     # 生成类型、写 CSS shim，再检查 client+tests 与 host
pnpm test              # vitest run
pnpm run build         # 生成类型并构建 lib/index.js、lib/client.js
pnpm run check:types   # 重新生成到临时目录并与 types/ 比较
```

`pnpm run watch` 只监听并重建 Client bundle（`lib/client.js`）；Host 改动仍要运行
`pnpm run build`。修改 `src/` 后请运行 `pnpm run build`，再刷新页面或按需重启 DSH。
`lib/` 是随仓库提交的构建产物，提交改动前要重新构建。

### 构建与类型生成

- `pnpm run gen:types` 读取 `types.config.json`（包名、版本、声明文件）。它会在
  `.cache/types-work` 的临时工程里用 npm 安装这些包，把声明闭包复制到
  `types/node_modules/`，并生成 `types/index.d.ts` facade 和
  `types/versions.json` 解析清单。`types/` 与 `.cache/` 都 gitignore。
- `src/client/locales.ts` 和所有 CSS Modules 都会进入 Client 构建；CSS Modules 插件
  （`tsdown.css-modules.ts`）生成带哈希的类名，以及 renderer 会安装的样式表元数据。
- 生成的 `types/` 同时用于对插件使用的所有官方接口做 TypeScript 检查。
  `tests/stubs/primitives-client.ts` 是在 Node 测试中替代浏览器 Primitives 模块的
  stub。

### 适配新的 DSH / 官方 Side chat 版本

1. 把 `types.config.json` 里的版本更新为该 DSH 发布使用的版本（`@deepseek-ai/dsh-*`
   包通常与 DSH 同版本，`@deepseek-ai/cordis` 按自己的版本线）；如有对应关系，也更新
   `package.json` 中匹配的 devDependency（例如
   `@deepseek-ai/dsh-client-ui-primitives`）。
2. 把 `official-sidechat.version.json` 的 `minimumVersion` 改为本构建支持的最低官方
   Side chat 版本。
3. 把 `package.json` 的 `engines.dsh` 改为本 bundle 支持的 DSH 版本范围。
4. 运行 `pnpm run gen:types`、`pnpm run typecheck`、`pnpm test`，修正类型或测试
   mock，再执行 `pnpm run build`。

官方 sidechat 包通过运行时检测发现，未列在 `dsh.client.inject` 中。
`official-sidechat.version.json` 是本插件自己的策略门槛；DSH 自己的兼容性检查看
`engines.dsh`（没有它时则看 DSH peer dependency 范围）。

### 多语言

- `locale/<language>.json` 提供 Plugin Manager 显示的标题和描述。本仓库提供 `en`、
  `zh`、`ja`、`es`、`fr`、`de`、`ru`、`pt` 八种语言。
- `src/client/locales.ts` 用 `Dictionary` 接口约束全部 Client 文案，并提供八份字典。
  `dictionaries` 通过 `ctx.locale.register(NS, locale, dictionary)` 注册；每种语言都
  有自己的完整翻译（不再用英文别名占位）。
- 改文案时，更新 `Dictionary` 接口和每份字典；新增语言还要补
  `locale/<language>.json` 的 Plugin Manager 元数据，然后运行 `pnpm test` 和
  `pnpm run typecheck`。`tests/locales.spec.ts` 会检查每种语言的键集合一致且值非空、
  没有把非英文语言指到同一份英文字典，且都有 Plugin Manager 元数据。

### 测试

vitest 用例覆盖 Host 标题监听、Client mount/apply 装配、设置 store、侧聊序号分配、
fork/引用流程、失败文案映射、notice store、语言字典与 Plugin Manager 元数据，以及
官方插件的安装和版本逻辑。运行 `pnpm test`。`vitest.config.ts` 把浏览器 Primitives
模块指到本地 stub，测试可直接在 Node 中运行。
