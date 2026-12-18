# Side chat enhancements（侧聊增强）

[English](README.md) | 中文

Side chat enhancements 是官方实验插件 `@deepseek-ai/dsh-client-ui-sidechat` 的伴生增强层。
官方插件负责侧聊本身，包括 Start 页和文字选区入口、快捷键、`/side` 命令、fork、右侧栏
tab 与侧聊列表。

本插件提供这些增强：

- 侧聊首条用户消息后，请求刷新一次官方默认标题，让正常的标题 provider 可以给它命名；
- 加宽右侧栏 tab 标签的最小宽度，让带编号的侧聊标题仍然可读；
- 加号入口：当前主会话有已关闭且未归档的侧聊时，加号会变成菜单，列出这些侧聊并在当前格
  重新打开；当前格没有 Start 页面时，Start 页面入口显示在菜单底部。没有可列出的侧聊时，
  加号保持原生行为，直接打开 Start 页面；已有 Start 页面且没有可列出的侧聊时，加号隐藏；
- 官方插件的安装引导与版本状态面板，以及一次性安装提示和反馈 toast。

本插件是增强层而不是 fork：它不替换官方插件，官方插件仍须在同一个 DSH profile 中已安装
并启用。加号菜单还需要 DSH 侧栏提供[依赖与兼容性](#依赖与兼容性)中列出的扩展点。

## 功能

### 首条用户消息后的自动命名

官方插件会为侧聊分配本地化的默认初始标题，例如 `Side conversation`、`Side conversation (1)`
（其他语言使用各自的标签）。这个标题的来源是 user，正常会被固定住，普通标题 provider 无法
自动命名。因此侧聊的首条用户消息之后，Host 会让 `sessionTitle` 刷新一次，随后停止监听该
会话。

侧聊 fork 的 seed 日志会继承主会话的用户消息。为避免刷新标题时把主会话内容也送给标题
provider，Host 会在这次刷新期间把 provider 的输入限制到 `session.inheritedEventCount` 之后的
消息，让标题只基于侧聊自己的第一条输入。如果注册的是 all-prompts provider，刷新成功后会
固定该标题，避免后续消息再次带着继承历史重命名。

匹配范围包括官方插件的各语言默认标题及其编号形式，也兼容旧版的 `Side chat` / `Side chat N`。
已手动修改或由 provider 生成的标题不会被动到。

### Web macOS 上的侧聊快捷键

官方 Side conversation 的默认快捷键 `Option+Command+S` 会被 Chrome 在页面收到
`keydown` 前消费掉。因此在 Web macOS 上，本插件会在运行时调用 DSH 公开的
`shortcuts.edit` API，把官方 `sidechat.new` 的绑定改成 `Command+Shift+;`。这次改动
会写入 DSH 的快捷键偏好，设置页和指南卡片上也会显示新的组合。只有官方命令仍处于
未修改的默认绑定时才会执行迁移；用户自己选过快捷键，或显式覆盖过默认值，都不会被动。
DSH Web 不允许单修饰键的 `Command+;`，所以这里不用那个组合。

### 右侧栏 tab 宽度

右侧栏 tab 标签的最小宽度为 136px，让更长的侧聊标题和两位数编号能显示在图标和关闭按钮
旁边。

### 加号菜单里的已关闭侧聊

右侧栏的加号弹窗列出当前主会话下关闭且未归档的侧聊，每项沿用对应 tab 标题的对话图标和运行/等待
状态点；点击即可在该格重新打开。当前格没有 Start 页面时，原来的 Start 页面入口固定在菜单底部；
已有 Start 页面时不再显示这个选项。若当前格已有 Start 页面且没有关闭的未归档侧聊，加号本身也
不显示。既没有关闭的侧聊、也没有 Start 页面时，加号保持原生行为，直接打开 Start 页面。

侧聊行列表固定显示五行高度（按更新时间由新到旧），并可滚动查看所有已关闭侧聊。滚动条预留
稳定宽度，只有对应方向还有更多行时，顶部或底部才出现渐隐提示。菜单宽度略微增加到 236px，
Start 页面入口仍固定在底部。

悬停或键盘聚焦一行时，重命名和归档两个图标覆盖在标题末尾，不占用布局空间；渐变过渡到实色
操作区，确保下面的标题被遮住。方向键只在侧聊行之间移动；Tab 依次经过行内操作和其他菜单控件，
不会直接激活侧聊行。重命名图标会把该行变成保持原 34px 行高、且文字起点不变的输入框（圆角编辑框
用不占布局的伪元素绘制）：Enter 或保存图标提交后立即退出编辑，
Escape 或取消图标还原，失焦时也会保存改动；提交后的标题会先以乐观值显示，等会话摘要刷新后再由真实值接管，因此不会闪回旧标题；
保存失败会恢复旧标题并重新打开编辑框显示错误。编辑结束后恢复
到该行的焦点按自动聚焦处理，并重置该行的 hover 状态，直到鼠标再次移动，因此仅悬停显示的图标不会继续停留。提交使用与官方对话框相同的
Host `session/rename` Remote。

归档仍执行官方 sidechat 的归档动作（包括运行中任务的确认和撤销提示），但归档后侧聊菜单保持
打开，便于连续归档。

弹窗的通用能力已经拆成独立模块：`src/client/popup-menu/` 导出 `PopupMenuList` 以及
`PopupMenuRow`、`PopupMenuAction`、`PopupMenuRename` 类型。五行滚动区、边缘渐隐、悬停/聚焦
操作层、键盘循环和行内编辑都由它负责；`SideChatAddTabMenu` 只负责把已关闭侧聊摘要和本地化
回调映射成这些行。

### 官方插件安装与版本面板

**Plugins** 中的 Side chat enhancements bundle 页面包含 **官方 Side chat 插件** 面板：

- 显示当前 DSH catalog 配对的版本、最低支持版本、已安装版本和当前状态；
- 区分未安装、已安装未启用、版本不匹配、已启用等待激活、运行中、已安装版本低于
  最低要求、catalog 目标版本低于最低要求；
- 提供对应操作——安装对应版本、启用、更新到对应版本、重新激活——以及带成功/失败
  反馈的 **重新检测** 按钮；
- 通过 plugin-manager Remote 的 `listBundles`（只查询官方包）读取安装状态，在
  `plugin-manager/changed` 后以及 `connection/reset` 后刷新；不再定时轮询。

官方插件缺失时，每个浏览器会话首次遇到该情况会在顶部显示一次带安装操作的提示；
Plugins 页面的状态面板也仍然可用。安装流程的进行中状态和失败信息通过本插件的 overlay
toast 反馈。

## 依赖与兼容性

- 同一个 profile 中必须安装并启用官方 `@deepseek-ai/dsh-client-ui-sidechat` 插件，
  其功能才会生效。本插件没有把它列在 `dsh.client.inject` 中，而是在运行时通过
  `remote.sidechat` 命名空间检测；官方插件缺失时，本插件仍会加载并显示安装引导。
- DSH 加载本插件前，会用 `package.json` 的 `engines.dsh` 对照当前 DSH 版本；本插件
  切换到新的 DSH 发布线时要同步更新这个范围。
- 加号菜单依赖 DSH 的右侧栏添加扩展点：菜单行使用
  `sidebar.right.tab.add.actions`，自定义添加控件使用 dock kit 的 `renderAddTab` 钩子。
  归档使用 DSH 的 `contextMenus` 服务和官方 sidechat 的上下文菜单贡献；行内重命名使用
  `remote.session` 命名空间。DSH 构建没有这些扩展点时，其余功能仍会加载，但加号菜单不可用。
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

启动后以及 plugin-manager 变化后，本插件会检查官方插件的完整状态，而不只是看
`remote.sidechat` 是否存在。检测到以下问题时会按浏览器 session 对每种问题提示一次：
未安装、已安装但已停用、版本不匹配、已启用但尚未激活。点击一次性顶部提示会打开安装引导；
引导的标题和主操作会跟随当前状态——安装、启用、更新到当前 DSH 对应的版本或重新激活。
引导同时提供打开 **Plugins** 里官方插件详情的入口；无法自动安装时则显示手动安装说明。
Plugins 页面的状态面板始终可以重新打开安装引导；官方插件需要处理时，右侧栏 Start 页的 **Side chat 安装引导** 卡片会打开同一个弹窗，插件安装、启用、版本匹配且正常运行后这张卡片会自动消失。开发时本插件以 `link:` 方式从仓库加载，修改 `src/` 后要先 `pnpm run build`，详见[开发](#开发)。

## 使用

1. 通过官方的 **Side conversation** 入口（卡片、快捷键、文字选区操作或 `/side`）
   打开侧聊。这些入口由官方插件提供。
2. 侧聊的首条用户消息之后，本增强会请求 `sessionTitle` 刷新，让会话获得自动生成的
   标题。
3. 使用右侧栏的加号菜单：它列出关闭且未归档的侧聊，点击即可在当前格重新打开；
   当前格没有 Start 页面时，Start 页面入口固定在菜单底部。没有关闭的侧聊时按原生路径
   直接打开 Start 页面；已有 Start 页面且没有关闭的侧聊时，不显示加号。
4. 官方插件缺失、被停用或版本不匹配时，可通过对应的一次性提示或 **Plugins → Side chat
   enhancements** 页面打开安装引导；该页面也会显示官方插件是否已安装、已启用、已激活，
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
│   ├── title.ts                    # 匹配官方本地化默认侧聊标题
│   ├── types.ts                    # 插件标识与官方 Side chat 接口名/类型
│   └── client/
│       ├── index.ts                # Client apply：注册语言和挂载各项功能
│       ├── mount.ts                # 注册加号菜单行和 tab 宽度样式表
│       ├── context.ts              # 生成的官方 Context 别名和 Disposer 类型
│       ├── locales.ts              # Dictionary 类型和 8 种语言的客户端文案
│       ├── install-guide/          # 自包含的安装引导功能（见下文）
│       │   ├── index.ts            # 唯一入口：注册功能并开始健康检查
│       │   ├── health.ts           # 未安装 / 已停用 / 版本不对 / 待激活分类
│       │   ├── install.ts          # 通过 plugin-manager Remote 检测和安装
│       │   ├── state.ts            # 官方插件可用状态和版本判断
│       │   ├── Guide.tsx           # 安装引导弹窗
│       │   ├── GuideEntry.tsx      # 按条件显示的 Start 页引导入口
│       │   ├── Panel.tsx           # Plugins 页状态/安装面板
│       │   ├── Toast.tsx           # 安装反馈 toast
│       │   └── notices.ts          # 该 toast 使用的 notice store
│       └── sidechat/               # 加号菜单侧聊列表和右侧栏 tab 宽度样式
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

### 安装引导功能的边界

官方插件的整套安装引导都隔离在 `src/client/install-guide/`。它只通过 `index.ts` 的单一入口
`startInstallGuideFeature(ctx, t)` 接入：健康检测（未安装 / 已停用 / 版本不匹配 / 待激活）、
一次性提示、弹窗、按条件显示的 Start 页入口、Plugins 页状态面板以及相关定时器都由该功能
自己管理。Client 入口只注册并调用这个功能；引导不引用自动标题或加号菜单代码。状态分类和
状态展示也放在该功能目录内，因此修改其他增强不会影响引导的挂载和显示条件。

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

vitest 用例覆盖 Host 标题监听及 fork 边界输入过滤、Client mount/apply 装配、notice store、语言字典与
Plugin Manager 元数据、加号菜单 slot 注册，官方插件的安装、健康状态分类和引导入口显示逻辑，以及侧聊快捷键迁移。运行 `pnpm test`。`vitest.config.ts` 把浏览器 Primitives
模块指到本地 stub，测试可直接在 Node 中运行。
