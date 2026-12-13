# 需求拆解：Side chat extras 下一批功能

- 状态：Draft（待实现）
- 适用仓库：`mono-kit/dsh-side-chat-extras`
- 关联文档：[验收测试](./acceptance.md)

## 1. 背景与目标

当前插件只提供两种能力：

- Start 页的 **Side chat** 卡片：每次点击从当前会话 fork 一个侧聊并打开官方 tab；
- 侧聊本身依赖官方 `@deepseek-ai/dsh-client-ui-sidechat` 的 `sidechat.fork`，是独立 Session 分支。

本批要补三件事：**侧聊标题可读且能自动命名**、**不止一个入口（命令 + 快捷键）**、**清掉 `context.ts` 里手写但已无必要的类型**。

## 2. 范围

| ID | 功能 | 优先级 |
|---|---|---|
| F1 | 侧聊默认标题 `Side chat` / `Side chat 2`…；首条用户消息后自动生成标题 | P0 |
| F2 | `Command+;` 快捷键 + Start 页卡片快捷键提示 | P0 |
| F3 | 清理 `src/client/context.ts` 的手写类型 | P0 |
| F4 | 选中文字弹窗：Quote text + Ask sidechat，引用写入新侧聊输入框 | P1 |
| F5 | 设置页：Ask 开关、复用 active 侧聊（General → Interaction） | P1 |
| F6 | 创建/引用失败的用户可见 toast 反馈 | P1 |
| F7 | 序号账本 Host 持久化，页面刷新后仍补最小空号 | P1 |
| F8 | 官方 side chat 插件缺失时的显式安装引导 | P1 |

非目标（本批不做）：自定义 fork 切点、侧聊结果回流、静默自动安装第三方插件、发布/市场流程。

---

## F1 侧聊默认标题与首条消息自动标题

### F1.1 用户故事

作为用户，我连续开多个侧聊时，希望它们先有可读的默认名字（Side chat、Side chat 2…），等我在某个侧聊里发出第一句话之后，它像主会话一样根据对话内容自动得到标题。

### F1.2 行为定义

1. **默认标题**
   - 在同一个源会话（fork 的 parent session）下，**每个打开的 side chat tab 占用一个序号**，新 tab 取当前未占用的最小正整数；
   - 第 1 个侧聊标题为 `Side chat`；再开一个为 `Side chat 2`，依此类推；
   - **已经有会话内容的 side chat 仍然占号**（不管标题是默认 pattern 还是已自动生成），不按内容做剔除；
   - 关闭某个 side chat tab 后释放它的序号；例如打开 1、2、3、4 后关掉 2，下一个新 tab 补 `Side chat 2`；
   - 序号在当前客户端挂载内跟踪；页面刷新后按打开 tab 的默认标题重建，无法从标题得知的 content tab 会补最小空号；
   - 不同源会话各自独立编号；
   - 官方 `/side` 打开的 tab 也是打开中的 side chat tab，会占用序号；它们的标题仍由官方插件维护。
2. **首条消息后的自动标题**
   - 某个侧聊产生**第一条用户消息**后，复用 DSH 的 `sessionTitle` 能力，按主会话同样的 provider/fallback 规则生成标题；
   - 自动标题成功后替换默认标题；生成期间/失败时保留默认标题，不显示 session id；
   - 自动标题只在第一条用户消息后触发一次，不随每条消息重复调用 LLM。
3. **手动重命名优先级**
   - 用户手动重命名过的侧聊，自动标题不得覆盖（`sessionTitle.rename` 的 user pin 语义）；
   - 本功能只对「标题仍是本插件默认标题」的侧聊执行自动刷新。

### F1.3 实现方案

现状约束：`ctx.sessionTitle.rename()` 写入的标题 `source.kind === 'user'`，会 **pin 住标题**，后续自动 provider 不再生效。因此不能只做一次 rename。

客户端（`src/client/sidechat/create.ts`、`src/client/sidechat/title.ts`）：

1. 发起 `remote.sidechat.fork`；
2. fork 成功并等 child 出现在 `sessions.list` 后，从「当前打开 tab 的 child id + 序号账本」取最小空号；
3. 打开官方 sidechat tab，再异步 `remote.session.rename` 写默认标题（rename 不阻塞 tab 出现）；
4. 序号账本按「挂载 + 源 Session」维护 child id → 序号：关闭的 tab 释放序号，自动改名/已有内容都不改变占号；同一源会话的创建串行化；
5. rename 失败仍保留已打开的 tab，只记录 warning。

Host 半边（`src/index.ts`）：

1. `apply(ctx)` 注入 `sessionTitle`，监听 `session/event` 的 `user/message` 与 `session/title`；
2. 当 side Session 收到自己的 `user/message` 后，如果当前标题是 user source 且匹配 `^Side chat(?: (\d+))?$`，调用 `ctx.sessionTitle.refresh(session)` 解除 pin；
3. 如果默认标题在首条消息之后才由客户端 rename 落库，后续 `session/title` 事件仍会触发一次 refresh；
4. 每个 session 只 refresh 一次（内存 Set），失败记录 warning，不重试循环；用户已手动改标题（不匹配默认 pattern）时跳过；
5. 自动标题成功后 provider 标题取代默认标题；用户后续手动改名仍优先。

### F1.4 边界

- 源会话是 subagent / 已经是 side / 没有已开始 turn：Host 会拒绝 fork；客户端记录失败；
- 页面重载：序号账本丢失，按当前打开 tab 的默认标题重建；无法从标题得知序号的 content tab 补最小空号；
- 多个源会话各自维护独立序号；
- 官方插件未启用：F1 不工作，卡片保持 inert；
- 多客户端并发创建：接受最终编号可能重复，但不能产生错误标题/崩溃（验收覆盖）。

### F1.5 改动文件

- `src/client/sidechat/create.ts`：fork → 等 listing → 打开 tab → 串行计算编号并 `remote.session.rename`；
- `src/client/sidechat/title.ts`：按源会话统计 `Side chat` / `Side chat N` 并计算下一个标题；
- `src/title.ts`：Client/Host 共用的默认标题常量、正则与索引换算；
- `src/index.ts`：Host 插件监听 `user/message`，对默认标题的 side 会话调用 `sessionTitle.refresh`（每会话一次）；
- `tests/title.spec.ts`、`tests/host.spec.ts`、扩展 `tests/sidechat.spec.ts`。

---

## F2 快捷键与卡片提示

### F2.1 用户故事

我不一定在 Start 页；希望用键盘直接开侧聊，并且能从卡片上看到当前快捷键。

### F2.2 行为定义

1. **不新增命令**：`/side` 等命令已由官方插件注册，本批不重复注册命令菜单项。
2. **快捷键（fixed input，只读）**
   - DSH Web 的可编辑 shortcut 服务有浏览器安全白名单，`Command+;` 不在白名单内，直接 `shortcuts.register` 会抛错；因此改用 `ctx.shortcuts.registerFixed` + `ctx.shortcuts.observeFixedInput` 处理；
   - binding 为 `{ code: 'Semicolon', modifiers: ['primary'] }`：macOS 显示 `⌘ ;`，其他平台显示 `Ctrl ;`；
   - 在 page / editable 区域生效，terminal 与 modal 中不触发；
   - 键盘参考里以只读 fixed action 出现（显示为 “New side chat”），用户不能改绑；
   - 只有当前主会话**已有内容（`blank === false`）**时才执行，空白会话与不存在的会话都 pass；
   - 匹配成功后 `consume()`，阻止浏览器默认行为。
3. **Start 页卡片提示**
   - Side chat 卡片右侧显示平台对应的静态 keycap（`⌘ ;` 或 `Ctrl ;`），样式与 Workspace files / New terminal 卡片一致（相同 keycap 尺寸、颜色、gap、12px/16px 字体）；
   - 由于 fixed 快捷键只读，提示不随改绑变化；无 keycap 时不显示。
4. **失败处理**
   - 没有 mounted session / 源会话无已开始轮次 / 官方插件未启用：不创建侧聊，记录本地化提示（toast/log），不产生幽灵会话。

### F2.3 实现方案

- `mount.ts` 调 `ctx.shortcuts.registerFixed({ id:'sidechat.new', label, keys, bindings, group:'application' })`，并用 `observeFixedInput` 处理 keydown；
  - 匹配 `Semicolon` + 平台 primary 修饰键、无 alt/shift/repeat/composing，`context.modal === null`、region 为 page/editable；
  - 通过 `ctx.sidebarRight.mounted.getSnapshot()` 取主会话，blank/subagent/side 源不执行；成功后 `consume()` 再启动创建；
  - registerFixed/observe 用 try/catch，冲突只记录不影响插件其他部分。
- 卡片通过 slot 注入 `shortcutKeys: shortcutKeysForPlatform(ctx.shortcuts.platform)`，组件用与官方 EntryBox 相同的 keycap 结构渲染（本地 `ShortcutHint` + 复制自 `ShortcutKeys.module.css` 的样式）。
- 文案新增 `shortcutNew`，非中英文先 fallback 英文。

## F3 清理 `src/client/context.ts` 手写类型

### F3.1 目标

`context.ts` 不再手写官方服务形状；服务类型来自生成的官方类型，只有真正的本地组合类型可以保留。删除没有任何使用者的类型别名/接口。

### F3.2 当前问题

`context.ts` 手写了 `LocaleService`、`SlotsService`、`SidebarRightService`、`SidebarRightTabsService`、`RemoteService`、`Logger`、`Translate`、`SlotRegistrationOptions` 等，和官方类型重复，且此前已经出现过契约漂移（`RemoteResult` 信封、`ISessions` 品牌类型）。

### F3.3 方案

1. 在 `types.config.json` 增加需要引用的官方 client 包（同版本 `0.2.3-alpha.4`）：
   - `@deepseek-ai/dsh-api-remotes`（`remote` 服务 + Remote 命名空间）
   - `@deepseek-ai/dsh-client-locale`
   - `@deepseek-ai/dsh-client-ui-slots`
   - `@deepseek-ai/dsh-client-ui-sidebar-right`
   - `@deepseek-ai/dsh-client-ui-commands`
   - `@deepseek-ai/dsh-client-shortcuts`
   - `@deepseek-ai/dsh-client-ui-conversation`（M2 输入/选择面）
   - `@deepseek-ai/dsh-client-ui-chat`（M2 text-interaction slot）
   - `@deepseek-ai/cordis`（`Context` / `Disposer`）
2. `scripts/gen-types.mjs` 把 facade 生成到 `types/index.d.ts`（原来是 `types/contracts.d.ts`），导出 `Context` 及所需服务类型；模块 augmentation 通过配置文件的 `export type *` 加载；vendor 的官方 `.d.ts` 里 `./x.ts` 相对引用改写为无扩展名，确保 `Context` 的 re-export 链可解析。
3. `context.ts` 改为：
   ```ts
   import type { Context } from '../../types'
   export type ClientContext = Context
   /** Disposer returned by an effect registration. */
   export type Disposer = () => void
   ```
   删除全部手写的 `*Service` / `*Options` / `Translate` / `Logger`；`Disposer` 是唯一保留的本地别名。
4. 测试里的 fake context 统一 `as unknown as ClientContext`；不再维护与官方类型同步的 fake 形状。
5. 若「完整 Context」类型迁移风险过高（服务 augmentation 未生效、测试成本过大），降级为：保留一个仅组合官方服务类型的 `ClientContext`，同样删除所有重复的 `*Service` 形状；验收按降级方案放宽。

### F3.4 验收标准

- `src/client/context.ts` 中不存在手写的服务接口（`*Service`）或重复类型别名；
- `pnpm run typecheck` / `test` / `build` 通过；
- 删除 `types/` 后 `pnpm run typecheck` 能自动生成并通过；
- 官方包版本升级后，类型漂移由生成器/编译期暴露。

## F4 选中文字 Ask sidechat

### F4.1 用户故事

作为用户，我在主会话里选中一段文字时，希望除了「Quote text」外还能一键「Ask sidechat」，
把这段文字带到一个新的侧边对话里继续追问，而不是在源会话里发出去。

### F4.2 行为定义

- 选中主会话文字后，浮层是一个 pill：「Quote text | Ask in side chat」，中间竖线分割；
- Quote text 保持官方 message-quotes 的行为，排在前面；
- 在 side chat 内选中文字时不显示 Ask，只保留 Quote；
- Ask in side chat：
  1. 如果右侧栏当前 active tab 是 sidechat，直接把选中文字写入该侧聊输入框，不新建；
  2. 否则从源主会话 fork 一个 side chat、打开 tab，再写入引用；
  3. 都不自动发送；
- 源会话是 blank、subagent、side，或没有可读取的选择文本时，不打开浮层；
- fork/写入失败只记录 warning，不影响源会话和其他功能。

### F4.3 实现方案

1. 注册 `sidechat.ask` text interaction，用于 message-quotes 不在时的 fallback；
2. 在 `conversation.chat.text-interaction` 的 `quote` key 注册 priority `-1` 的组件，
   覆盖官方 quote 按钮，同时渲染两个按钮；另注册 `sidechat.ask` key 作为 fallback；
3. Quote 按钮使用标准 props 的 `inputActions.insertQuote(text)`；
4. Ask 按钮点击时读取 `ctx.sidebarRight.active()`：active tab kind 为 `sidechat` 时解析
   contentId 复用该 child；否则 `openNewSideChat` 新建；
5. 两种路径都等 `ctx.sessions.binding(childId)` 出现后调用
   `ctx.conversation.input.for(binding.ctx).insertQuote(text)`，并在 composer 进入 `plain`
   前重试，避免首次尝试落在加载态。

### F4.4 边界

- message-quotes 未启用：我们的 `sidechat.ask` interaction 仍能打开 fallback 槽；
- fork 被官方拒绝：不打开侧聊，记录 warning；
- 子 Session 未在等待窗口内 retain：记录 warning，不阻塞源会话；
- 新侧聊内容仍在加载：重试写入引用，最多等待 3s。

## F5 设置页面

### F5.1 用户故事

作为用户，我希望在 Settings 里控制侧聊扩展：是否显示 Ask、Ask 是否复用当前侧聊，以及重置序号记录。

### F5.2 行为定义

- 在 General → Interaction 分组注册「侧聊扩展」设置项；
- `askInSideChat`：关闭后选中文字浮层只保留 Quote text；
- `reuseActiveSideChat`：关闭后每次 Ask 都新建侧聊，忽略 active sidechat；
- 两个开关使用与 General 交互设置一致的 switch 布局（文字在左、开关在右）；
- 设置写入 Host profile 配置，页面刷新/DSH 重启后保持；
- Host 设置不可用时页面显示不可用提示，不伪造保存成功。

### F5.3 实现方案

1. Host `src/index.ts` 导出 schemastery `Config`：`askInSideChat`、`reuseActiveSideChat`、`ordinals`，全部 `.volatile()`；
2. Host 调用 `settings.configure({ auto: false })`，避免自动表单暴露内部 ordinals；
3. Client 注册 `settings.general.group.interaction.item`，通过 `ctx.remote.settings.describe()` 找到本插件 namespace，`mutate` 写字段；
4. Client 设置 store 作为 Ask 行为、设置页 UI 和序号账本的共享状态。

## F6 失败反馈

### F6.1 行为定义

- 创建侧聊失败（Remote 拒绝、无 started turn、官方插件异常）显示底部 toast；
- Ask 的 fork 或引用写入失败显示 toast；
- toast 自动消失，不阻塞操作；错误详情仍写 client logger。

### F6.2 实现

- 增加进程内 notice store；
- 注册 `shell.overlay` list 槽渲染 toast；
- `startSideChat`/`askSideChat` 的 catch 和插入失败分支调用 `notice.show()`。

## F7 序号账本 Host 持久化

### F7.1 行为定义

- 打开的 side chat tab 仍按 child id 记录序号；
- 关闭 tab 后释放序号；
- 账本不再只存在于 Client 内存，而是写入 Host profile 的插件 Config；
- 页面刷新后重新加载账本，再创建时补最小空号（例如 1、2、3、4 关掉 2，刷新后新建仍是 2）。

### F7.2 实现

1. Host Config 增加 `ordinals: Record<sourceId, Record<childId, number>>`；
2. Client 启动时 hydrate settings store，编号读写都经过 store；
3. 每次 reconcile/assign 后写入 `ordinals` 字段；
4. 设置页 reset 清空 `ordinals`。


## F8 官方插件缺失时安装引导

### F8.1 行为定义

- 官方 side chat 插件缺失时，我们的 Start 页卡片仍然存在，但状态变为安装引导；
- 卡片显示「需要先安装官方 Side chat 插件」和「安装官方插件」动作，不显示快捷键；
- 用户点击后才调用 plugin-manager Remote：
  - 未安装：优先使用 catalog 的 `installTarget.spec`，`expected` 锁定与 DSH 匹配的官方版本；
  - 已安装未启用：`setBundleEnabled(name, true)`；
  - 已安装且已启用但官方 Remote 未出现：触发 bundle 重组并等待激活；4.5s 后仍未出现则显示重启提示并恢复重试；
- 安装/启用成功/失败通过 toast 反馈；失败时保留重试；
- 绝不在插件启动时静默安装。

### F8.2 实现

1. Client shell 先于 `remote.sidechat` 注册 Start 卡片、Settings 项与 toast；
2. 通过 `ctx.inject(['remote.sidechat','remote.session'])` 检测官方插件；1.5s 未出现标为 missing，后续出现自动标 available；
3. `installOfficialSideChat` 只由用户点击调用，通过 `ctx.get('remote.pluginManager')` 读取 `listBundles()`：未安装 → 用 catalog 版本拼出**带版本的 registry spec** 安装；已安装未启用 → enable；已安装已启用 → 重组并等待激活；检查 `ChangeResult.application`，failed/overridden 不标记成功；
4. 安装后等待官方 Remote 出现，卡片恢复普通入口；`apply` 监听 `plugin-manager/changed`，并在事件后同步 + 250ms/1.5s 复检官方 Remote；拿不到该事件时用 5s 轮询兜底，安装/卸载时自动 show/hide；
5. 缺失时首次进入页面弹出一次顶部 Toast，带「安装官方插件」操作；不阻塞页面；
6. 插件页 `plugins.bundle.config` 渲染官方插件状态面板：catalog 对应版本、已安装版本、启用/激活状态，并提供安装/更新/启用/重新激活操作；
7. Ask/复用偏好只保留在 Settings → General → Interaction，插件页不重复渲染这些行为开关。


---

## 3. 依赖与风险

| 风险 | 影响 | 缓解 |
|---|---|---|
| `sessionTitle.rename` pin 标题导致不自动命名 | F1 失效 | Host 半边 `refresh()` 显式 unpin；首条消息触发一次 |
| Host 半边需要监听所有会话事件 | 误伤主会话/官方侧聊标题 | 只匹配 `origin==='side'` + 默认标题 pattern + user source |
| 自动刷新重复触发 | LLM 调用浪费/标题抖动 | 每 session 内存 Set，只触发一次 |
| 命令/快捷键注册冲突 | 插件启动失败 | 注册包 try/catch，冲突记录并跳过 |
| 快捷键在输入框误拦截 | 用户输入丢失 | 只处理精确 `primary+Semicolon`，不 preventDefault 非目标事件；acceptance 覆盖 |
| 完整 Context 类型迁移风险 | 编译/测试成本 | 保留降级方案（组合官方服务类型） |
| 生成器增加多个包 | 生成时间/闭包变大 | 记录在 versions.json；CI 缓存 `.cache` |

## 4. 实现顺序与任务拆解

| 任务 | 内容 | 依赖 |
|---|---|---|
| T1 | 本需求文档 + 验收文档 | — |
| T2 | `types.config.json` 加包；生成器 facade 导出 `Context`/服务类型 | — |
| T3 | F3：`context.ts` 迁移 + 测试 fake 改 cast | T2 |
| T4 | F1 客户端：默认标题编号 + rename；抽 `createSideChat` | T3 |
| T5 | F1 Host：首条消息后 `sessionTitle.refresh` + 防重复 | T2 |
| T6 | F2：快捷键注册 + 卡片提示 + locales | T3 |
| T7 | 单测（客户端编号/命令/快捷键/Host refresh）+ 手工验收 | T4–T6 |
| T8 | README/文档更新、构建与发布检查 | T7 |

## 5. Definition of Done

- F1/F2/F3 全部通过 `docs/acceptance.md` 的 P0 正向用例和 S1/S2 反向用例；
- `typecheck` / `test` / `build` / `check:types` 通过；
- 新行为有单测或明确的手工验收记录；
- `context.ts` 不再包含手写官方服务形状；
- 工作区干净，提交按 `feat:` / `refactor:` / `docs:` 原子拆分。

## 6. 已确认事项

1. 默认标题固定英文 `Side chat`（不按 locale 本地化）。
2. 编号按「同一父会话」独立。
3. 不新增命令菜单项；`/side` 已由官方插件注册。
4. 快捷键默认使用 `primary` 修饰键 + `;`，六个平台 profile 都绑定。
5. F3 采用完整官方 `Context` 迁移；`context.ts` 只保留 `ClientContext = Context` 与本地 `Disposer` 别名。
